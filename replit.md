# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### BUILDTECH INDIA CONTRACTOR Website (`artifacts/buildtech-india`)

- **Type**: React + Vite web app
- **Preview Path**: `/`
- **Pages**: Home, About, Services, Projects, Contact
- **Features**:
  - Click-to-call buttons (tel:9833717707 and tel:8652311123)
  - Floating WhatsApp button (wa.me/919833717707)
  - Contact form with DB storage
  - Project gallery with category filtering
  - Mobile-responsive design
  - Warm terracotta/brick color theme

### API Server (`artifacts/api-server`)

- **Type**: Express + TypeScript API
- **Routes**:
  - `GET /api/healthz` — health check
  - `POST /api/contact` — submit contact form (stores in DB)
  - `GET /api/contact` — list all contact submissions

## Database Schema

### `contact_submissions` table
- `id` — serial primary key
- `name` — text, required
- `phone` — text, required
- `email` — text, nullable
- `message` — text, required
- `service` — text, nullable
- `created_at` — timestamp, auto
