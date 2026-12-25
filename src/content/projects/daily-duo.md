---
title: "Daily Duo"
seoTitle: "Daily Duo: Flutter Couples App Built with AI"
tagline: "Private shared space for two people"
description: "A cross-platform Flutter app for couples with daily check-ins, quizzes, private notes, and mini-games, built through spec-driven AI engineering."
category: "AI Engineering"
technologies: ["Flutter", "Dart", "Riverpod", "Supabase", "Cloudflare Pages", "Prompt Engineering"]
image: "/projects/daily-duo-logo.png"
problem: "Building a multi-module mobile app with offline sync, real-time pairing, and localization takes months of boilerplate for one developer."
approach: "I wrote a full design spec and implementation plan first, then steered coding agents module by module with Riverpod, GoRouter, and Supabase."
outcomes: "Delivered a five-module iOS and Android app with English and Bangla support, offline Hive caching, and a live landing page at dailyduo.pages.dev."
githubUrl: "https://github.com/imShakil/apps-made-with-ai"
demoUrl: "https://dailyduo.pages.dev"
featured: false
order: 6
year: "2026"
status: "active"
---

## Overview

Daily Duo gives two connected partners a private space outside standard chat apps. The landing page is live at [dailyduo.pages.dev](https://dailyduo.pages.dev).

## Core Modules

- **DuoDay:** Daily mood check-ins, conversation prompts, and a shared timeline.
- **TwoTruths:** Relationship quizzes where partners guess each other's answers.
- **SecretNote:** Private notes and letters with read status.
- **TogetherPlay:** Two-player games including Tic-tac-toe, Would You Rather, and drawing challenges.
- **OurLittleWorld:** Shared bucket lists, milestones, and event countdowns.

## Stack & AI Workflow

- **Client & Backend:** Flutter, Riverpod, GoRouter, Hive for offline storage, Supabase Auth/Postgres, Firebase Crashlytics/Messaging, and `intl` localization for English and Bangla.
- **Spec-First Context:** I anchored the workspace with `DESIGN_SPEC.md` and `PLAN.md` before generating code, keeping agent output consistent across state management and routing.
- **Controlled Iteration:** Building one module at a time with `flutter test` and integration checks avoided common vibe-coding drift as the codebase grew.

## Links

- Landing Page: [dailyduo.pages.dev](https://dailyduo.pages.dev)
- Source Repository: [github.com/imShakil/apps-made-with-ai](https://github.com/imShakil/apps-made-with-ai)
