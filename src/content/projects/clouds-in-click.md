---
title: "Clouds In Click"
seoTitle: "Clouds In Click: Multi-Cloud VMs with Terraform"
tagline: "Cloud servers in under 3 minutes"
description: "Cloud servers on AWS and Google Cloud in under 3 minutes, started from GitHub Actions, built with Terraform, and ready as Azure DevOps runners. Removed when time is up."
category: "Cloud Infrastructure"
technologies: ["Terraform", "AWS", "GCP", "GitHub Actions", "Azure DevOps", "Cloudflare DNS", "Linux", "IaC"]
banner: "/projects/cloudsinclick-banner.svg"
problem: "Setting up a server by hand took about 2 hours, and servers nobody remembered to delete kept adding to the bill."
approach: "Describe the servers in Terraform, start them from a GitHub Actions form, and give each one an end time."
outcomes: "A new server is ready in under 3 minutes instead of 2 hours, and it is removed when its time is up."
featured: true
order: 2
year: "2025"
status: "active"
---

## Overview

Clouds In Click creates a server on AWS or Google Cloud from a GitHub Actions form. The server registers itself as an Azure DevOps runner and gets its own DNS name.

## The Problem

Teams often need a server for a few hours or days, with the right tools already installed. Doing that by hand caused three problems:
- Each request took hours.
- No two servers were set up quite the same.
- Forgotten servers kept running, and kept costing money.

## How It Works

![A GitHub Actions workflow runs Terraform to create a server, its DNS record and its Azure DevOps runner](/projects/cloudsinclick/vm-provisioning-workflow.png)

1. **Fill in the form.** Pick the cloud, size, region and how long you need the server, from 1 to 72 hours.
2. **Terraform creates it.** The state is kept in S3, with DynamoDB locking so two runs can't clash.
3. **The server sets itself up.** A startup script installs the tools and registers it as an Azure DevOps runner.
4. **Cloudflare gets a DNS record.** You connect by name instead of looking up an IP address.
5. **It is removed on time.** When the hours you picked are up, the server is deleted.

Each run also opens a pull request, so the team can see which servers are active.
