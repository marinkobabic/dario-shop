B.bags frontend
================

Standalone TypeScript React storefront and admin application for B.bags, with a small TypeScript Node API for catalog data.

## Run locally

```sh
./start.sh
```

The script installs frontend dependencies when `node_modules` is missing, starts the API server, and starts the Vite dev server on a single frontend port. Use `PORT=3000 ./start.sh` if you want a different frontend port.

Open:

- Storefront: `http://localhost:5173/`
- Admin: `http://localhost:5173/admin` or `http://localhost:5173/#/admin`

Default local admin credentials are `Admin` / `Admin123`. Override them with
`ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_API_TOKEN` before exposing the API.

The public shop reads `GET /api/catalog`. Admin product management uses protected
routes under `/api/admin/*`.

## Production preview

```sh
./start.sh --prod
```

This builds the app and serves the production bundle plus API locally from the TypeScript Node server.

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

The deployable frontend lives in `frontend/`. The storefront can be deployed as static files; admin product editing needs the API server.

```sh
cd frontend
npm install
npm run build
```

Deploy `frontend/dist` to a static host for the storefront. Configure the host to serve `index.html` for unknown routes if you want `/admin` to work directly; `/#/admin` works without rewrite rules. For product editing in admin, deploy the Node API as well or run `./start.sh --prod` on a Node host.

If the API is hosted on a different origin than the frontend, build the frontend
with `VITE_API_BASE_URL=https://your-api.example.com`.

## Notes

Shop translations live in `frontend/src/i18n/shop/*.json`. Checkout and contact
submission are still demo implementations and need backend services before real
commerce use.
