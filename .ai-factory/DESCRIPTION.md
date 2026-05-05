# B.bags Project Description

## Overview

B.bags is a luxury handmade e-commerce application for the B.bags atelier. The repository contains a standalone Next.js storefront, an admin catalog editor, and catalog API routes in one deployable frontend application.

The storefront is editorial and product-led. The admin area is operational and compact. Product data is stored locally in SQLite through Prisma, with product images served from disk by Next.js route handlers.

## Core Features

- Public storefront at `/` with product catalog browsing, product detail views, cart drawer, demo checkout flow, contact form, and localized shop copy.
- Admin panel at `/admin` for protected product management.
- Public catalog reads through `GET /api/catalog`.
- Protected admin operations through `/api/admin/*` routes using bearer-token authorization.
- Product images served from `frontend/public/images/products` or `PRODUCT_IMAGE_DIR`.
- Multilingual shop copy in English, German, Croatian, and Serbian under `frontend/src/i18n/shop`.

## Tech Stack

- **Programming language:** TypeScript
- **Runtime:** Node.js
- **Framework:** Next.js 16 App Router
- **UI:** React 19
- **Database:** SQLite for local product data
- **ORM:** Prisma 7 with generated client output under `frontend/src/generated/prisma`
- **Styling:** Global CSS plus design-system tokens and primitives
- **Containerization:** Multi-stage Dockerfile in `devops/Dockerfile`
- **Verification:** `npm run typecheck`, `npm run lint`, `npm run build` from `frontend/`

## Architecture Notes

This is a modular monolith: the storefront, admin UI, API route handlers, and server catalog modules deploy together as one Next.js app, but their responsibilities are separated by folder and API boundary.

Use `frontend/src/api/publicCatalogApi.ts` for public shop reads and `frontend/src/api/adminCatalogApi.ts` for protected admin operations. Server-only catalog persistence belongs under `frontend/src/server`. Next route handlers under `frontend/src/app/api` should stay thin and delegate business/data work to server modules.

## Architecture

Detailed architecture guidelines live in `.ai-factory/ARCHITECTURE.md`.

**Pattern:** Modular Monolith

## Design System

Before any UI, styling, layout, accessibility, component, or frontend interaction change, read `design-system/b.bags/MASTER.md`. If a page override exists under `design-system/b.bags/pages/`, use it together with the master file and let the page override win only for its specific deviations.

Prefer primitives from `frontend/src/design-system`. Keep `frontend/src/design-system/tokens.ts` aligned with the master design-system document and keep global design-system CSS in `frontend/src/styles.css`.

## Non-Functional Requirements

- **Security:** Keep admin credentials in environment variables before exposing admin routes. Preserve timing-safe comparison for admin credential and token checks.
- **Error handling:** API routes should return structured JSON errors with appropriate HTTP status codes. Client API failures should use `ApiRequestError`.
- **Logging:** Keep normal runtime output quiet. Script/startup logs should be explicit and useful. Add structured logs only where they help diagnose operational flows.
- **Accessibility:** Forms require visible labels and focus-visible states. Do not remove focus outlines without an equivalent ring.
- **Localization:** Store shop copy in `frontend/src/i18n/shop/*.json`; do not hard-code customer-facing shop strings in implementation files when localized copy is expected.
- **Verification:** For frontend or server changes, run `npm run typecheck`, `npm run lint`, and `npm run build` from `frontend/` when practical.

## Current Constraints

- Checkout and contact submission are demo implementations and need backend services before real commerce use.
- Product edits persist to `frontend/.data/bbags.db` locally; use managed database storage for production product management.
- There are no automated tests in the repository yet; typecheck, lint, and build are the current automated quality gates.
