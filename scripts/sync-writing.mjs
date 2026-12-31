import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = resolve(__dirname, '../src/data/external-articles.json');

const MEDIUM_FEED_URL = 'https://medium.com/feed/@imshakil';
const DEVTO_USERNAME = process.env.DEVTO_USERNAME || 'imshakil';

function decodeEntities(text = '') {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripQuery(url) {
  try {
    const u = new URL(url.trim());
    u.search = '';
    return u.toString();
  } catch {
    return url.trim();
  }
}

async function fetchMediumPosts() {
  const res = await fetch(MEDIUM_FEED_URL, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; mhosen-portfolio-sync/1.0)' },
  });
  if (!res.ok) throw new Error(`Medium RSS returned HTTP ${res.status}`);

  const xml = await res.text();
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
  const posts = [];

  for (const [, block] of items) {
    const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '';
    const rawLink = block.match(/<link>([\s\S]*?)<\/link>/)?.[1] ?? '';
    const rawDate = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] ?? '';
    const rawSnippet =
      block.match(/class="medium-feed-snippet">([\s\S]*?)<\/p>/)?.[1] ??
      block.match(/<description>([\s\S]*?)<\/description>/)?.[1]?.replace(/<[^>]+>/g, ' ') ??
      '';
    const categories = [...block.matchAll(/<category>([\s\S]*?)<\/category>/g)]
      .map((m) => decodeEntities(m[1]))
      .filter(Boolean);

    const title = decodeEntities(rawTitle);
    const url = stripQuery(decodeEntities(rawLink));
    const parsedDate = new Date(rawDate);
    if (!title || !url || Number.isNaN(parsedDate.getTime())) continue;

    posts.push({
      title,
      description: decodeEntities(rawSnippet),
      url,
      pubDate: parsedDate.toISOString(),
      platform: 'Medium',
      tags: categories.slice(0, 5),
    });
  }

  return posts;
}

async function fetchDevtoPosts(username) {
  if (!username) return [];
  const res = await fetch(`https://dev.to/api/articles?username=${encodeURIComponent(username)}&per_page=30`);
  if (!res.ok) throw new Error(`dev.to API returned HTTP ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data)) return [];

  return data
    .filter((item) => item?.title && item?.url && item?.published_at)
    .map((item) => ({
      title: String(item.title).trim(),
      description: String(item.description || '').trim(),
      url: stripQuery(String(item.url)),
      pubDate: new Date(item.published_at).toISOString(),
      platform: 'dev.to',
      tags: Array.isArray(item.tag_list) ? item.tag_list.slice(0, 5) : [],
    }));
}

async function main() {
  let existing = [];
  try {
    const raw = await readFile(DATA_PATH, 'utf8');
    existing = JSON.parse(raw);
  } catch {
    existing = [];
  }

  const byUrl = new Map();
  for (const item of existing) {
    if (item?.url) byUrl.set(stripQuery(item.url), item);
  }

  const [mediumResult, devtoResult] = await Promise.allSettled([
    fetchMediumPosts(),
    fetchDevtoPosts(DEVTO_USERNAME),
  ]);

  let added = 0;
  for (const result of [mediumResult, devtoResult]) {
    if (result.status === 'rejected') {
      console.warn('Sync warning:', result.reason?.message || result.reason);
      continue;
    }
    for (const post of result.value) {
      if (!byUrl.has(post.url)) {
        byUrl.set(post.url, post);
        added++;
      }
    }
  }

  const merged = Array.from(byUrl.values()).sort(
    (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
  );

  await mkdir(dirname(DATA_PATH), { recursive: true });
  await writeFile(DATA_PATH, `${JSON.stringify(merged, null, 2)}\n`, 'utf8');
  console.log(`Synced writing links: ${merged.length} total (${added} new).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
