---
title: "pacli - Local-First Secrets Management CLI"
description: "Open-source CLI and published PyPI package for managing credentials, SSH keys, and tokens with client-side encryption and zero cloud dependencies."
category: "Developer Tools"
technologies: ["Python", "Cryptography", "PyPI", "CLI", "Security", "GitHub Actions"]
banner: "/projects/pacli-banner.svg"
problem: "Developers frequently expose sensitive credentials, SSH keys, and API tokens in shell histories, plain-text dotfiles, or unencrypted local files."
approach: "Engineered a local-first Python CLI using AES encryption, master password validation, secure memory handling, and automated security auditing in CI."
outcomes: "Published active package on PyPI (pacli-tool) with continuous Bandit vulnerability scanning and automated multi-platform release pipelines."
githubUrl: "https://github.com/imshakil/pacli"
demoUrl: "https://pypi.org/project/pacli-tool/"
featured: true
order: 3
year: "2025"
status: "open-source"
---

## Overview

pacli is a lightweight, local-first secrets manager designed for developers who need encrypted credential storage on their local machines without relying on external cloud vaults or third-party proprietary backends.

## Problem Statement

During everyday development, engineers juggle numerous API keys, database credentials, and SSH keys. Common failure modes include:
- Storing secrets in plain `.env` files committed inadvertently to Git.
- Leaving secrets in bash history files (`.bash_history`, `.zsh_history`).
- Complexity overhead of enterprise vaults for local workstation tasks.

## Key Technical Features

- **Client-Side AES Encryption**: Secrets are encrypted at rest using AES-256 with key derivation handled via PBKDF2.
- **Categorized Management**: Distinct options for tokens, passwords, and SSH connection profiles with private key references.
- **Automated Security Pipeline**: Maintained in GitHub Actions with Bandit static analysis security testing on every pull request.
- **Zero Cloud Dependence**: Operates completely offline with zero telemetry or network calls required for secret operations.

## Installation

```bash
pip install pacli-tool
pacli --help
```

