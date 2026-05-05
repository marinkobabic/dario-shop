# Repository Instructions

## Design System Requirement

Before making any UI, styling, layout, component, accessibility, or frontend
interaction change, read and follow:

- `design-system/b.bags/MASTER.md`

This file is the design-system source of truth for B.bags. Its rules apply to
storefront and admin UI work unless a more specific page override exists at:

- `design-system/b.bags/pages/[page-name].md`

If a page override exists, use it together with `MASTER.md`; the page override
wins only for the specific deviations it defines.

## Implementation Expectations

- Prefer existing frontend primitives from `frontend/src/design-system`.
- Keep tokens in `frontend/src/design-system/tokens.ts` aligned with
  `design-system/b.bags/MASTER.md`.
- Keep global design-system CSS in `frontend/src/styles.css`.
- Do not introduce new palettes, fonts, radii, shadows, or focus styles without
  updating the master design-system document.
- Preserve the current API separation:
  - public shop reads: `frontend/src/api/publicCatalogApi.ts`
  - protected admin operations: `frontend/src/api/adminCatalogApi.ts`
- Keep shop copy in `frontend/src/i18n/shop/*.json`.

## Verification

For frontend or server changes, run from `frontend/` when practical:

```sh
npm run typecheck
npm run lint
npm run build
```

## Project Overview

B.bags is a standalone Next.js application for a luxury handmade e-commerce
storefront, admin catalog editor, and catalog API. Product data is stored locally
in SQLite through Prisma, and product images are served from disk by Next.js API
routes.

## Tech Stack

- **Programming language:** TypeScript
- **Framework:** Next.js 16 App Router with React 19
- **Database:** SQLite
- **ORM:** Prisma 7
- **Styling:** B.bags design system, global CSS variables, and shared primitives
- **Deployment:** Node-capable Next.js standalone output; Dockerfile under
  `devops/`

## Project Structure

```text
frontend/                  Deployable Next.js app
  src/app/                 Pages, layouts, and API route handlers
  src/apps/                Storefront and admin app roots
  src/api/                 Browser-safe API clients
  src/components/          Shared shop/admin/common UI groups
  src/design-system/       Tokens and reusable primitives
  src/i18n/shop/           Localized storefront copy
  src/server/              Server-only catalog, auth, config, Prisma modules
  prisma/                  Prisma schema
  scripts/                 Seed, build, and standalone startup helpers
design-system/b.bags/      Design-system source of truth
devops/                    Docker deployment assets
.ai-factory/               AI Factory project context and workflow artifacts
```

## Key Entry Points

| File | Purpose |
| --- | --- |
| `frontend/src/app/page.tsx` | Storefront route entry point |
| `frontend/src/app/admin/page.tsx` | Admin route entry point |
| `frontend/src/apps/ShopApp.tsx` | Storefront application UI |
| `frontend/src/apps/AdminApp.tsx` | Admin catalog application UI |
| `frontend/src/app/api/catalog/route.ts` | Public catalog API |
| `frontend/src/app/api/admin/products/route.ts` | Protected admin product API |
| `frontend/src/server/catalog-store.ts` | Server-side catalog persistence and image lookup |
| `frontend/prisma/schema.prisma` | Product database schema |
| `frontend/src/design-system/tokens.ts` | Implemented design tokens |
| `design-system/b.bags/MASTER.md` | Design-system source of truth |

## Documentation

| Document | Path | Description |
| --- | --- | --- |
| Root README | `README.md` | Local run, verify, design-system, and deploy notes |
| Frontend README | `frontend/README.md` | Frontend-specific routes, development, and production notes |
| Design system | `design-system/b.bags/MASTER.md` | Storefront and admin UI rules |
| AI project description | `.ai-factory/DESCRIPTION.md` | Generated project context for AI Factory workflows |
| Architecture | `.ai-factory/ARCHITECTURE.md` | Modular monolith architecture guidelines |
| Base rules | `.ai-factory/rules/base.md` | Auto-detected coding and verification conventions |

## AI Context Files

| File | Purpose |
| --- | --- |
| `AGENTS.md` | Repository instructions and project map for agents |
| `.ai-factory/config.yaml` | AI Factory language, paths, workflow, and git settings |
| `.ai-factory/DESCRIPTION.md` | Project stack, constraints, and feature context |
| `.ai-factory/ARCHITECTURE.md` | Architecture pattern and module-boundary rules |
| `.ai-factory/rules/base.md` | Base implementation rules detected from the codebase |
| `.mcp.json` | Project MCP server configuration |

## Agent Rules

- Keep shell steps decomposed when that improves safety and readability. For
  example, run `git checkout main` and then `git pull origin main` as separate
  operations when changing branches.
- Use `rg` or `rg --files` first for searches.
- Do not revert user changes unless the user explicitly asks for that operation.
- For feature implementation plans, use `$aif-plan`; for execution, use
  `$aif-implement`; for verification, use `$aif-verify`.
