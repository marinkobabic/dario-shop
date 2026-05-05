# B.bags Frontend

Standalone TypeScript React application for the B.bags storefront and admin panel.

## Routes

- Storefront: `/`
- Admin: `/admin` or `#/admin`

The admin currently uses the demo credentials shown in the original source:
`Admin / Admin123`.

## Development

```bash
npm install
npm run dev
```

For the full local stack with the catalog API, run `../start.sh` from the repo root.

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

Product changes are persisted through the API in `../server/index.ts`. For a
real production shop, replace the demo admin login with authenticated sessions,
a durable database, external image storage, and a real checkout provider.
