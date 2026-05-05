# B.bags Frontend

Standalone Next.js application for the B.bags storefront, admin panel, and catalog API. Catalog products are stored in a local SQLite database through Prisma.

## Routes

- Storefront: `/`
- Admin: `/admin`

Default local admin credentials are `Admin / Admin123`. Configure
`ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_API_TOKEN` before exposing admin
routes.

## Development

```bash
npm install
npm run dev
```

For the full local stack with the catalog API, run `../start.sh` from the repo root.
The Next server owns both the UI and `/api/*` routes, so no separate API process
is needed. Startup runs `npm run db:prepare`, which syncs the SQLite schema and
seeds the built-in products only when the product table is empty.

Use `NEXT_PUBLIC_API_BASE_URL` when the API is served from a different origin:

```bash
NEXT_PUBLIC_API_BASE_URL=https://your-api.example.com npm run build
```

## Design System

Design tokens and reusable primitives are exported from `src/design-system`.
Global CSS variables, focus styles, reduced-motion rules, and design-system
classes live in `src/styles.css`.

## Production Build

```bash
npm run build
npm run start
```

The `postbuild` script copies public/static assets into the standalone output.
Set `PORT` and `HOSTNAME` when running `npm run start`, or use
`../start.sh --prod` from the repo root.

## Deployment Notes

Deploy this app to a Node-capable Next.js host when admin product editing is
needed, because the protected catalog API runs in Next route handlers.

Built-in product images live in `public/images/products` and are referenced by
`src/data/productImages.ts`, so they are served as static assets instead of being
embedded in the client bundle.

Set `PRODUCT_IMAGE_DIR` in `.env` to change the image directory. Relative paths
resolve from the `frontend/` directory:

```bash
PRODUCT_IMAGE_DIR="public/images/products"
```

Local product data lives in `.data/bbags.db`. Keep product images as files
locally, or move them to object storage for production uploads; only image
references belong in the database.

Shop translations live in `src/i18n/shop/*.json`. Public shop reads use
`src/api/publicCatalogApi.ts`; admin product management uses
`src/api/adminCatalogApi.ts` and protected API routes.

Local product changes are persisted in `.data/bbags.db`. For a real production
shop, use strong admin credentials, managed database storage,
external image storage, and a real checkout provider.
