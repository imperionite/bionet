---
title: "Task Automation CLI"
excerpt: "CLI tool that automates deployment pipelines across 5+ cloud providers. Used in production by 3 teams, saving 15 hours/week."
type: "DevTools"
featured: true
tech:
  - "Node.js + TypeScript"
  - "Commander.js"
  - "AWS SDK"
  - "Docker"
links:
  code: "https://github.com/arnel/task-cli"
  docs: "https://task-cli.arnel.dev/docs"
---

## Overview

Production-grade CLI for automating deployment pipelines across AWS, GCP, Azure, DigitalOcean, and Vercel.

## Key Features

- Multi-cloud deployment orchestration
- Zero-config for common frameworks
- Rollback capabilities
- Detailed progress reporting
- Plugin ecosystem

## Supported Providers

| Provider | Status | Features |
|----------|--------|----------|
| AWS | ✅ Production | ECS, Lambda, EC2 |
| GCP | ✅ Production | Cloud Run, GKE |
| Azure | ✅ Beta | App Service |
| DigitalOcean | ✅ Production | App Platform |
| Vercel | ✅ Production | Serverless |

## Installation

npm i -g @arnel/task-cli
task init my-project
task deploy