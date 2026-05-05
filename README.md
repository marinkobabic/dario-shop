B.bags Application
==================

Standalone Next.js application for the B.bags storefront, admin panel, and catalog API.

## Run locally

```sh
./start.sh
```

The script installs frontend dependencies when `node_modules` is missing and starts the Next.js dev server on one port. Use `PORT=3000 ./start.sh` if you want a different port.

Open:

- Storefront: `http://localhost:5173/`
- Admin: `http://localhost:5173/admin`

Default local admin credentials are `Admin` / `Admin123`. Override them with
`ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_API_TOKEN` before exposing the API.

The public shop reads `GET /api/catalog`. Admin product management uses protected
routes under `/api/admin/*`.

## Production preview

```sh
./start.sh --prod
```

This builds the app and runs the standalone Next.js server locally.

## Verify

```sh
cd frontend
npm run typecheck
npm run lint
npm run build
```

## Design System

Design rules live in `design-system/b.bags/MASTER.md`. The implemented frontend
tokens and primitives live in `frontend/src/design-system`, with global CSS
variables and component classes in `frontend/src/styles.css`.

## Deploy

The deployable application lives in `frontend/`.

```sh
cd frontend
npm install
npm run build
```

The build uses Next.js `output: "standalone"`, so a Node deployment can run the generated server from `frontend/.next/standalone/server.js`. The root `./start.sh --prod` command builds it, copies required public/static assets through the frontend `postbuild` script, and runs that server.

If the API is hosted on a different origin than the frontend, build with
`NEXT_PUBLIC_API_BASE_URL=https://your-api.example.com`.

## Notes

Shop translations live in `frontend/src/i18n/shop/*.json`. Checkout and contact
submission are still demo implementations and need backend services before real
commerce use. Local admin product edits are stored in `frontend/.data`; use a
durable database or object storage before deploying real product management.
