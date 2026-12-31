import { getCollection, type CollectionEntry } from 'astro:content';
import externalArticlesData from '@/data/external-articles.json';

export const WRITING_PAGE_SIZE = 10;
export const EXTERNAL_POST_LIMIT = 10;

export interface ExternalArticle {
  title: string;
  description: string;
  url: string;
  pubDate: string;
  platform: string;
  tags: string[];
}

export async function getPublishedArticles(): Promise<CollectionEntry<'articles'>[]> {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  return articles.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export function getLatestExternalArticles(): {
  items: ExternalArticle[];
  totalCount: number;
} {
  const sorted = [...(externalArticlesData as ExternalArticle[])].sort(
    (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
  );
  return {
    items: sorted.slice(0, EXTERNAL_POST_LIMIT),
    totalCount: sorted.length,
  };
}
