---
title: "Daily Duo"
seoTitle: "Daily Duo: Flutter Couples App Built with AI"
tagline: "Private shared space for two people"
description: "An iOS and Android app for couples, with daily check-ins, quizzes, private notes and small games. I planned it, and AI agents wrote much of the code."
category: "AI Engineering"
technologies: ["Flutter", "Dart", "Riverpod", "Supabase", "Cloudflare Pages", "Prompt Engineering"]
image: "/projects/daily-duo-logo.png"
problem: "An app with pairing, offline use and two languages is a lot of work for one developer."
approach: "I wrote the design and the plan first, then had AI coding agents build one part at a time."
outcomes: "An app with five sections, in English and Bangla, that keeps data on the phone for when you're offline."
demoUrl: "https://dailyduo.pages.dev"
featured: false
order: 6
year: "2026"
status: "active"
---

## Overview

Daily Duo is an app for two people. You connect with your partner and get a private space outside your usual chat apps.

## What's in It

- **DuoDay:** Check in with your mood, answer a question and look back at a shared timeline.
- **TwoTruths:** Guess each other's answers in a quiz.
- **SecretNote:** Write private notes and letters, and see when they've been read.
- **TogetherPlay:** Play Tic-tac-toe, Would You Rather and drawing games.
- **OurLittleWorld:** Keep a bucket list, milestones and countdowns together.

## How I Built It with AI

Before any code, I wrote two files: `DESIGN_SPEC.md` for what the app should do and `PLAN.md` for the order to build it in. The coding agents worked from those, so new screens followed the same structure as the old ones.

I built one section at a time and ran `flutter test` and integration checks before starting the next. That kept mistakes small enough to find.

The app is written in Flutter with Riverpod and GoRouter. Supabase handles accounts and data, Hive stores data on the phone, and Firebase handles notifications and crash reports.
