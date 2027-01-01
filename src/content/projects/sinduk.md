---
title: "sinduk"
seoTitle: "sinduk: Open-Source Secrets Manager CLI for Teams"
tagline: "Encrypted secrets for you and your team"
description: "An open-source secrets manager for developers and teams. Passwords, API tokens and SSH logins are encrypted on your own computer before they’re shared."
category: "Developer Tools"
technologies: ["Python", "Cryptography", "CLI", "PyPI", "Docker", "GitHub Actions"]
problem: "Credentials end up in shell histories, plain-text dotfiles and chat messages, and sharing them with a team usually means trusting someone else's server."
approach: "Encrypt everything on the user's own computer. Shared vaults get their own key, wrapped for each member, and every change is signed so a server can't tamper unnoticed."
outcomes: "Published on PyPI, with a command line tool, a local web UI, team vaults with roles, and a GitHub Action for CI."
githubUrl: "https://github.com/imshakil/sinduk"
demoUrl: "https://imshakil.me/sinduk/"
featured: true
order: 3
year: "2025"
status: "open-source"
---

## Overview

sinduk (সিন্দুক, the Bengali word for a treasure chest) keeps passwords, API tokens and SSH logins encrypted on your own computer. It began as **pacli**, a personal command line tool, and grew into a secrets manager that teams can share.

## Problem Statement

Engineers handle API keys, database passwords and SSH keys every day. Common failure modes include:
- Secrets in plain `.env` files, committed to Git by accident.
- Secrets left behind in shell history.
- Team passwords passed around in chat, because a full enterprise vault feels like too much.

## What It Does

- **For yourself**: An encrypted store with a command line tool and a local web UI. No account and no server.
- **For a team**: Shared vaults with viewer, editor and admin roles. Secrets are encrypted before they leave your computer.
- **For CI and apps**: `sinduk run` hands secrets to a command as environment variables, without writing them to disk.

## How It Protects Secrets

1. **Your master password stays with you**: It never leaves your computer, and is stretched with Argon2id to encrypt your personal secrets.
2. **Each vault has its own key**: The key is wrapped separately for every member, so a relay, shared folder or bucket only holds encrypted data.
3. **Every change is signed**: Each client checks the signatures, so a server can't add a member or change a secret unnoticed.

The cryptographic design has not been independently reviewed yet, so keep a separate copy of anything you can't afford to lose.

## Installation

```bash
pipx install "sinduk[web]"
sinduk init
```
