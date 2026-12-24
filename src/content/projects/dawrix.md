---
title: "Dawrix - Intelligent IAM & Security Gateway"
description: "Centralized identity and authorization broker enforcing strict security boundaries, dynamic OpenID tokens, and credential controls for distributed services."
category: "IAM & Security"
technologies: ["IAM", "OAuth 2.0", "OpenID Connect", "Security", "Zero-Trust", "Go"]
banner: "/projects/dawrix-banner.svg"
problem: "Microservices and autonomous services frequently suffer from fragmented credential distribution and lack centralized role-based authorization controls, expanding the attack surface."
approach: "Architected a zero-trust IAM gateway brokering OpenID tokens, enforcing fine-grained policies, and rotating secrets dynamically."
outcomes: "Centralized audit visibility, elimination of static credential leaks, and compliance-ready access logs across connected microservices."
githubUrl: "https://github.com/imshakil/dwarix"
demoUrl: "https://mhosen.com/dwarix"
featured: true
order: 1
year: "2025"
status: "active"
---

## Overview

Dawrix is an identity and authorization broker designed to address security challenges in distributed environments. It provides a hardened gateway layer that validates identity assertions, enforces fine-grained role-based policies, and injects transient credentials into downstream service calls.

## Problem Statement

In distributed architectures, services often handle authentication independently or rely on long-lived API keys embedded in configuration files or container environments. This practice creates:
- High vulnerability to credential exposure.
- Inconsistent authorization logic across services.
- Absence of centralized audit trails for compliance and threat analysis.

## Technical Approach & Architecture

1. **Token Brokerage**: Translates incoming identity tokens into short-lived, cryptographically verified tokens for downstream microservices.
2. **Policy Enforcement**: Decouples policy decisions from service code, allowing centralized updates without redeploying microservices.
3. **Audit & Telemetry**: Emits structured security events capturing caller identity, target resource, and authorization verdict.

## Key Outcomes

- Enforced unified zero-trust boundaries across service endpoints.
- Provided consistent logging compatible with standard observability and SIEM collectors.
- Streamlined credential rotation without service downtime.

