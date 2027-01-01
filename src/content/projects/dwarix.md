---
title: "Dwarix"
seoTitle: "Dwarix: MCP Access Control for AI Agents"
tagline: "Identity and access for AI agents"
description: "An MCP-native gateway that checks who each AI agent is, decides which tools it can call, and supplies credentials so the agent never holds them."
category: "IAM & Security"
technologies: ["MCP", "AI Agents", "IAM", "Python", "TypeScript", "Zero-Trust"]
banner: "/projects/dwarix-banner.svg"
problem: "AI agents are often handed raw API keys and broad access to tools, with no reliable record of what they did."
approach: "Put one gateway between agents and their tools. It verifies the agent, checks its policy, and injects the credential for that single call."
outcomes: "Now in early access. Agents never see raw credentials, and every call, allowed or denied, is written to an audit log."
demoUrl: "https://imshakil.me/dwarix"
featured: true
order: 1
year: "2025"
status: "active"
---

## Overview

Dwarix is an identity and access gateway for AI agents. It sits between agents and the MCP servers that provide their tools, so every request passes through one gate.

## Problem Statement

Giving an agent a tool usually means giving it a key. That creates:
- API keys sitting in agent code and configuration.
- Agents that can do far more than their task needs.
- No clear answer to "which agent did this?" after something goes wrong.

## How It Works

1. **The agent makes a tool call**: The request goes to Dwarix with the agent's signed identity token, not directly to the tool.
2. **Dwarix verifies and decides**: It checks who is calling and whether its policy allows that tool. A billing agent can read invoices but can't delete repositories.
3. **The tool runs**: Dwarix fetches the right credential from the vault and adds it to the request. The agent never holds it.
4. **Everything is logged**: Each call is recorded with the agent, tool, arguments, and outcome.

## Status

Dwarix is in early access. You can read more or join the waitlist on the [project site](https://imshakil.me/dwarix).
