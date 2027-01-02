import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Tells search engines when each article last changed
const articleDir = new URL('./src/content/articles/', import.meta.url);
const lastmod = Object.fromEntries(
  readdirSync(articleDir).map((file) => {
    const text = readFileSync(new URL(file, articleDir), 'utf8');
    const date = text.match(/^updatedDate: *(\S+)/m) ?? text.match(/^pubDate: *(\S+)/m);
    return [`https://imshakil.me/writing/${file.replace(/\.md$/, '')}/`, date?.[1]];
  }),
);

// https://astro.build/config
export default defineConfig({
  site: 'https://imshakil.me',
  // Addresses from the old Next.js site
  redirects: {
    '/activities': '/writing/',
    '/contact': '/#help',
    '/projects/dawrix---intelligent-iam--security-gateway': '/projects/dwarix/',
    '/projects/clouds-in-click---multi-cloud-vm-provisioning': '/projects/clouds-in-click/',
    '/projects/pacli---local-first-secrets-management-cli': '/projects/sinduk/',
    '/projects/epicbook-app---zero-downtime-docker--traefik': '/projects/epicbook/',
    '/projects/logpulse---centralized-log-monitoring-tool': '/projects/',
    '/projects/agama-hello---oauth-20-authentication-module': '/projects/',
    '/projects/dekhoprime': '/projects/',
    // The CV's old file name
    '/resume/Mobarak_Hosen_Resume.pdf': '/resume/Resume_of_Mobarak_Hosen.pdf',
  },
  integrations: [sitemap({ serialize: (item) => (lastmod[item.url] ? { ...item, lastmod: lastmod[item.url] } : item) })],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: false,
    },
  },
});

