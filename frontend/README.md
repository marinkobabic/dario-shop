# B.bags Frontend

Standalone TypeScript React application for the B.bags storefront and admin panel.

## Routes

- Storefront: `/`
- Admin: `/admin` or `#/admin`

Default local admin credentials are `Admin / Admin123`. Configure
`ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_API_TOKEN` on the API server
before exposing admin routes.

## Development

```bash
npm install
npm run dev
```

For the full local stack with the catalog API, run `../start.sh` from the repo root.

Use `VITE_API_BASE_URL` when the API is served from a different origin:

```bash
VITE_API_BASE_URL=https://your-api.example.com npm run build
```

## Design System

Design tokens and reusable primitives are exported from `src/design-system`.
Global CSS variables, focus styles, reduced-motion rules, and design-system
classes live in `src/styles.css`.

## Production Build

```bash
npm run build
npm run preview
```

The production assets are emitted to `dist`. The repo root `../start.sh --prod`
builds these assets and serves them with the TypeScript Node API.

## Deployment Notes

The storefront can run as a static SPA on Netlify, Vercel, Cloudflare Pages,
GitHub Pages, or any static host. For direct `/admin` URLs, configure the host
to serve `index.html` for unknown routes. `#/admin` works without a rewrite.

Built-in product images live in `public/images/products` and are referenced by
`src/data/productImages.ts`, so they are served as static assets instead of being
embedded in the client bundle.

Shop translations live in `src/i18n/shop/*.json`. Public shop reads use
`src/api/publicCatalogApi.ts`; admin product management uses
`src/api/adminCatalogApi.ts` and protected API routes.

Product changes are persisted through the API in `../server`. For a real
production shop, use strong admin credentials, durable database storage,
external image storage, and a real checkout provider.
