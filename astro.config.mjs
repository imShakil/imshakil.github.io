import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://mhosen.com',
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
  },
  integrations: [sitemap()],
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

