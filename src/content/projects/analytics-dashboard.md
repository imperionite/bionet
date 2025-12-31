---
title: "Analytics Dashboard"
excerpt: "Real-time analytics dashboard with D3.js charts and WebSocket updates. Optimized for 10k+ data points with 60fps rendering."
type: "Data Visualization"
featured: true
tech:
  - "React + TypeScript"
  - "D3.js"
  - "Node.js + Socket.io"
  - "Chart.js"
links:
  caseStudy: "http://localhost:4321/case-studies/analytics-60fps"
  demo: "https://dashboard.arnel.dev"
  code: "https://github.com/arnel/dashboard"
---

## Overview

Real-time analytics dashboard built for monitoring application performance across multiple metrics with sub-second updates.

## Key Features

- Live WebSocket data streaming
- Interactive D3.js visualizations
- 60fps rendering for 10k+ data points
- Customizable dashboard layouts
- Export to PDF/CSV

## Architecture

React Frontend (TypeScript)
↓ WebSocket (Socket.io)
Node.js Backend
↓ Real-time aggregation
TimescaleDB (PostgreSQL)

## Quick Start

1. **Clone**: `git clone https://github.com/arnel/dashboard.git`
2. **Install**: `npm install`
3. **Database**: `docker-compose up -d`
4. **Run**: `npm run dev`
