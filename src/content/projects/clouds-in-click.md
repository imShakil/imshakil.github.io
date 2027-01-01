---
title: "Clouds In Click"
seoTitle: "Clouds In Click: Multi-Cloud VMs with Terraform"
tagline: "Cloud servers in under 3 minutes"
description: "Cloud servers on AWS and Google Cloud in under 3 minutes, started from GitHub Actions, built with Terraform, and ready as Azure DevOps runners. Removed when time is up."
category: "Cloud Infrastructure"
technologies: ["Terraform", "AWS", "GCP", "GitHub Actions", "Azure DevOps", "Cloudflare DNS", "Linux", "IaC"]
banner: "/projects/cloudsinclick-banner.svg"
problem: "Provisioning isolated development and build environments across multiple cloud providers was manual, took hours per request, and frequently caused budget overruns from forgotten idle VMs."
approach: "Codified cloud infrastructure using modular Terraform, automated Azure DevOps self-hosted agent registration, and integrated scheduled lifecycle policies."
outcomes: "Reduced environment provisioning time from 2 hours to under 3 minutes while cutting idle compute expenditure through automated teardowns."
featured: true
order: 2
year: "2025"
status: "active"
---

## Overview

Clouds In Click provides a declarative, one-click infrastructure provisioning pipeline for multi-cloud compute environments. It coordinates cloud instance creation across AWS EC2 and Google Cloud Engine while automatically configuring self-hosted CI/CD runners and DNS mappings.

## Problem Statement

Engineering teams frequently require ephemeral or dedicated virtual machines with specific toolchains pre-installed. Manual creation of these instances suffers from:
- Slow turnaround times (often hours of manual provisioning).
- Inconsistent tooling and configuration drift between environments.
- Forgotten instances left running in cloud consoles, driving unnecessary infrastructure expenditure.

## Architecture

![Architecture Workflow](/projects/cloudsinclick/vm-provisioning-workflow.png)

The workflow consists of:
- **One-Click Trigger**: A GitHub Actions workflow takes the cloud provider, size, region and duration, then runs Terraform to create the EC2 or Compute Engine VM.
- **Modular Terraform State**: Remote state stored in S3 with DynamoDB locking, isolating environments safely.
- **Automated Runner Bootstrap**: User-data scripts automatically register the compute node as an active Azure DevOps runner upon boot.
- **DNS Automation**: Automated Cloudflare provider binding creates an immediate, predictable DNS A-record pointing to the instance IP.
- **Resource Lifecycle Controls**: Automated tags and scheduled termination policies enforce lifecycle boundaries.

## Key Outcomes

- Provisioning cycle dropped to single-digit minutes with zero manual intervention required after trigger.
- Predictable multi-cloud environments for repeatable test executions.

