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
