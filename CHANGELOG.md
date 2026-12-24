# Changelog

All notable changes to the `mhosen.com` engineering portfolio and publication platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0-astro] - 2026-03-24

### Added
- **Astro 5 Architecture**: Configured static-first platform using Astro 5, TypeScript, and Tailwind CSS.
- **Project Lighthouse-Inspired Editorial Aesthetic**: Implemented minimalist typography, warm off-white background, subtle borders, and generous whitespace.
- **Astro Content Collections**:
  - `projects`: Added verified entries for Dwarix, Clouds In Click, sinduk (formerly pacli), and EpicBook App.
  - `articles`: Published in-depth technical guides on Kubernetes architecture, container networking, and enterprise SAML 2.0 / OIDC federation.
  - `books`: Created the multi-chapter curriculum for *The Practical Kubernetes Engineer*.
- **Core Editorial Pages & Layouts**:
  - `BaseLayout.astro`: Semantic HTML, Open Graph, Twitter cards, Person/WebSite structured data.
  - `ArticleLayout.astro`: Focused reading container (720px), Table of Contents, reading times, chapter navigation, and one-click code copy button.
  - `Header.astro` & `Footer.astro`: Accessible, lightweight navigation and understated social/contact links.
  - `ProjectCard.astro`, `ArticleCard.astro`, `BookCard.astro`: Minimalist editorial presentation cards.
  - Pages: `/` (Home), `/about/`, `/projects/`, `/projects/[slug]/`, `/writing/`, `/writing/[slug]/`, `/books/`, `/books/[slug]/`.
- **Publishing & Discovery Infrastructure**:
  - `/rss.xml`: Automated RSS 2.0 feed with category and author tags.
  - `sitemap-index.xml`: Search engine sitemap via `@astrojs/sitemap`.
  - `public/robots.txt`: Search crawler indexing configuration.
  - Preserved verified assets: `Mobarak_Hosen_Resume.pdf`, project architecture diagrams, and banners.
- **CI/CD Pipeline**:
  - Updated `.github/workflows/deploy.yml` for Astro static export and GitHub Pages deployment.

### Changed
- Cleaned up footer by removing redundant `Static-first • Zero telemetry` tagline for a more understated layout.

### Removed
- Removed generic placeholder agency testimonials, sales packages, and artificial booking funnels in favor of verified engineering experience.
