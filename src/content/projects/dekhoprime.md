---
title: "DekhoPrime"
seoTitle: "DekhoPrime: Multi-Platform Streaming Built with AI"
tagline: "Streaming across web, mobile, and Android TV"
description: "A live streaming platform spanning a React/Vite web app and native Android mobile and TV clients, built with structured AI workflows."
category: "AI Engineering"
technologies: ["React 19", "Java 17", "Cloudflare Workers", "Firebase", "GitHub Actions", "Python"]
image: "/projects/dekhoprime-logo.webp"
problem: "Shipping consistent playback and UI features across a React web app and native Android mobile and TV clients slows down solo development."
approach: "I scoped each repository with AGENTS.md rules and steered coding agents through build and lint gates across TypeScript and Java."
outcomes: "Shipped and maintained live clients at dekhoprime.live, covering HLS/DASH playback, D-pad TV navigation, and Cloudflare Worker API proxies."
githubUrl: "https://github.com/imShakil/tvlink"
demoUrl: "https://dekhoprime.live"
featured: false
order: 5
year: "2026"
status: "active"
---

## Overview

DekhoPrime is a live streaming and media discovery platform at [dekhoprime.live](https://dekhoprime.live). I built it as a multi-platform engineering exercise to test how well structured AI workflows hold up across three different stacks.

## Architecture

- **Web App:** React 19, Vite, and Tailwind CSS SPA/PWA using `hls.js` and Shaka Player for adaptive streaming, plus Firebase Auth and Firestore.
- **Native Android (Mobile & TV):** Java 17 clients built with Media3 ExoPlayer (HLS, MPEG-DASH, ClearKey DRM), Retrofit, Glide, and AndroidX Leanback for D-pad TV navigation.
- **Edge & Caching:** Cloudflare Workers (`dekhoprime-api` and `dekhoprime-proxy`) with Cloudflare KV caching and scheduled Worker cron jobs for API routing, stream proxying, and feed refreshes.
- **Data & Notifications:** Firebase Firestore, Firebase Analytics, and a Telegram bot for user data, event tracking, and automated updates.
- **Public Data & Feeds:** Aggregates metadata and live sports schedules from the TMDB API, TheSportsDB, Cricbuzz, ESPN, and external embed sources.
- **Automation & Scraping:** GitHub Actions workflows (`deploy.yml`, `release.yml`, `cleanup-pairing-codes.yml`) paired with Python and BeautifulSoup scrapers to index and update media feeds.

## AI Engineering Practice

- **Context Engineering:** Each repository carries scoped `AGENTS.md` and rule files documenting SDK constraints, threading rules (`AppExecutors`), and code style so agents stay within boundaries.
- **Agent Harnesses:** Instead of one-shot prompting, I split work into scoped tasks with build and lint checks (`eslint`, `tsc`, Gradle) as verification gates.
- **Cross-Stack Delivery:** Structured prompts and shared architecture docs kept data models and playback behavior aligned between TypeScript and Java.

## Links

- Web App: [dekhoprime.live](https://dekhoprime.live)
- Watch Party: [party.dekhoprime.live](https://party.dekhoprime.live)
- Public Source: [github.com/imShakil/tvlink](https://github.com/imShakil/tvlink)
