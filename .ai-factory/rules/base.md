# Project Base Rules

> Auto-detected conventions from codebase analysis. Edit as needed.

## Naming Conventions

- Files: TypeScript modules use kebab-case for API/helper files such as `publicCatalogApi.ts`, `catalog-store.ts`, and `product-normalizer.ts`; React app modules use PascalCase filenames such as `ShopApp.tsx` and `AdminApp.tsx`.
- Variables and functions: use `camelCase`.
- Types and React components: use `PascalCase`.
- Constants: use descriptive `camelCase` or exported object names; avoid unexplained abbreviations in new code.

## Module Structure

- The deployable app lives in `frontend/`.
- Next.js entry points live in `frontend/src/app`.
- Storefront and admin application roots live in `frontend/src/apps`.
- Shared design primitives live in `frontend/src/design-system`.
- Public shop API clients live in `frontend/src/api/publicCatalogApi.ts`.
- Protected admin API clients live in `frontend/src/api/adminCatalogApi.ts`.
- Server-only catalog, auth, Prisma, and normalization code live in `frontend/src/server`.
- Shop translations live in `frontend/src/i18n/shop/*.json`.
- Prisma schema lives in `frontend/prisma/schema.prisma`.

## Error Handling

- API route handlers should return `NextResponse.json({ error: "..." }, { status })` for expected failures.
- Client API calls should flow through `apiFetch` and throw `ApiRequestError` for non-OK responses.
- Parse or normalization failures should fail closed with safe defaults where the existing code does this, such as invalid tag JSON producing `[]`.
- Preserve timing-safe admin authentication and authorization checks.

## Logging

- The app currently has minimal runtime logging.
- Script and setup commands may use concise `console.log` output for operational status.
- Add logs only when they help diagnose startup, data migration, payment, checkout, or admin save flows.
- Do not log credentials, bearer tokens, payment secrets, personal customer details, or raw payment payloads.

## Testing And Verification

- There are no test files or test runner scripts yet.
- For frontend or server changes, run from `frontend/` when practical:
  - `npm run typecheck`
  - `npm run lint`
  - `npm run build`
- When adding tests, prefer focused tests around server modules, API clients, and high-risk checkout/admin behavior before broad snapshot coverage.

## Frontend And Design System

- Before UI, styling, layout, accessibility, component, or frontend interaction work, read `design-system/b.bags/MASTER.md`.
- Prefer `frontend/src/design-system` primitives and existing tokens.
- Keep `frontend/src/design-system/tokens.ts` aligned with `design-system/b.bags/MASTER.md`.
- Keep global design-system CSS in `frontend/src/styles.css`.
- Do not introduce new palettes, fonts, radii, shadows, or focus styles without updating the master design-system document.
- Forms require visible labels, readable contrast, and keyboard-visible focus states.

## API Boundaries

- Public shop reads use `frontend/src/api/publicCatalogApi.ts`.
- Protected admin operations use `frontend/src/api/adminCatalogApi.ts`.
- Keep route handlers thin; put catalog persistence and normalization in `frontend/src/server`.
- Do not import server-only modules from client components.
