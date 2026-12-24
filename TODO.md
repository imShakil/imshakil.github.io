# Project TODO: mhosen.com

## Phase 1: Project Setup & Foundation
- [x] Initial repository inspection & reporting against AGENTS.md
- [x] Initialize Astro 5 + TypeScript + Tailwind CSS at repository root
- [x] Setup `astro.config.mjs`, `tsconfig.json`, `package.json`
- [x] Migrate and structure assets (`public/projects/`, `public/resume/`, `public/images/`, `favicon.svg`)
- [x] Implement editorial design system in `src/styles/global.css`

## Phase 2: Content Collections & Schemas
- [x] Configure `src/content/config.ts` for `projects`, `articles`, and `books` collections with Zod schemas
- [x] Port verified projects: Dwarix, Clouds In Click, sinduk (formerly pacli), EpicBook App
- [x] Create initial technical articles with frontmatter metadata & access levels
- [x] Create book collection entry (*The Practical Kubernetes Engineer*)

## Phase 3: Layouts & Components
- [x] `src/layouts/BaseLayout.astro`
- [x] `src/layouts/ArticleLayout.astro`
- [x] `src/components/Header.astro`
- [x] `src/components/Footer.astro`
- [x] `src/components/ProjectCard.astro`
- [x] `src/components/ArticleCard.astro`
- [x] `src/components/BookCard.astro`

## Phase 4: Pages & Publishing Platform
- [x] Home: `src/pages/index.astro`
- [x] About: `src/pages/about.astro`
- [x] Projects: `src/pages/projects/index.astro` & `src/pages/projects/[slug].astro`
- [x] Writing: `src/pages/writing/index.astro` & `src/pages/writing/[slug].astro`
- [x] Books: `src/pages/books/index.astro` & `src/pages/books/[slug].astro`
- [x] RSS & SEO: `src/pages/rss.xml.ts`, `robots.txt`, sitemap integration

## Phase 5: Verification & CI/CD
- [x] Update `.github/workflows/deploy.yml` for static Astro deployment
- [x] Run full build & type checking (`npm run build` & `astro check`)
- [x] Verify static output generation (13 pages + RSS + sitemap)
