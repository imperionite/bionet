---
title: "E-Commerce Platform"
excerpt: "Built scalable checkout system with real-time inventory sync, reducing cart abandonment by 34%. Next.js API routes + PostgreSQL + Stripe integration."
type: "Full-Stack"
featured: true
tech:
  - "Next.js 14"
  - "PostgreSQL"
  - "Stripe"
  - "TailwindCSS"
links:
  caseStudy: "http://localhost:4321/case-studies/ecommerce-checkout"
  demo: "https://ecommerce-demo.arnel.dev"
  code: "https://github.com/arnel/ecommerce"
---

## Overview

Comprehensive technical documentation for the E-Commerce Platform. This includes architecture decisions, API specifications, deployment instructions, and maintenance guides.

## Key Features

- Real-time inventory synchronization across multiple warehouses
- PCI-compliant payment processing with Stripe
- Progressive Web App (PWA) capabilities
- Automated testing suite with 92% coverage

## Architecture

Frontend (Next.js 14)
↓ GraphQL/REST APIs
Backend (Next.js API Routes)
↓ Prisma ORM
PostgreSQL (Supabase)
↓ Stripe Webhooks


## Quick Start

1. **Clone & Install**: `git clone https://github.com/arnel/ecommerce.git && npm install`
2. **Environment**: `cp .env.example .env.local`
3. **Database**: `npx prisma migrate dev`
4. **Run**: `npm run dev`
