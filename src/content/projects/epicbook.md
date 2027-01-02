---
title: "EpicBook"
seoTitle: "EpicBook: Docker Compose and Traefik Deployment"
tagline: "A Node.js bookstore in Docker Compose"
description: "A Node.js bookstore and its MySQL database, packaged with Docker Compose and served through Traefik. One command starts all of it."
category: "DevOps"
technologies: ["Docker", "Docker Compose", "Traefik", "Node.js", "MySQL"]
problem: "Running the app straight on a server meant installing Node.js and MySQL by hand and starting them in the right order."
approach: "Put the app, the database and Traefik in separate containers, with health checks so the app waits for MySQL."
outcomes: "One Docker Compose command builds and starts everything. The app reaches the database over its own network, separate from web traffic."
githubUrl: "https://github.com/imShakil/epicbook-docker"
featured: false
order: 4
year: "2025"
status: "open-source"
---

## Overview

EpicBook is a small Node.js bookstore. I packaged it with Docker Compose so it runs the same way on a laptop or a cloud server.

## How It Works

- **Routing:** Traefik finds the app through its Docker labels, so there is no routing file to edit. It reads the Docker socket in read-only mode.
- **Startup order:** The app starts only after MySQL passes its health check.
- **Networks:** The app talks to MySQL on one network and to Traefik on another. Traefik can't reach the database.
- **Settings:** Database details come from a `.env` file. A script writes the app's config from them when the container starts.

## Before Using It in Production

The public version is a demo. It serves plain HTTP and leaves the Traefik dashboard and the MySQL port open, so add TLS and close both ports first.

## Try It

After creating the `.env` file described in the README:

```bash
docker compose up --build
```
