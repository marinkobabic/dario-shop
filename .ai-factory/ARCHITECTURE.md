# Architecture: Modular Monolith

## Overview

B.bags should be maintained as a modular monolith. The storefront, admin UI, API routes, server catalog code, and local persistence deploy as one Next.js application, while folder boundaries keep concerns separated enough for safe iteration.

This pattern fits the current project because the domain is compact, the deployment target is a single Node-capable Next.js app, and most feature work crosses UI, route handlers, and catalog data in small slices.

## Decision Rationale

- **Project type:** Luxury handmade e-commerce storefront with catalog admin.
- **Tech stack:** TypeScript, React, Next.js App Router, Prisma, SQLite.
- **Key factor:** One deployable app with clear module boundaries is simpler and safer than services, while still leaving room for future payment, order, or storage integrations.

## Folder Structure

```text
frontend/
  src/
    app/                  Next.js pages, layouts, and route handlers
      api/                Public and protected HTTP endpoints
    apps/                 Storefront and admin application roots
    api/                  Browser/client API wrappers
    components/           Shared UI component groups
    design-system/        Tokens and reusable design primitives
    i18n/shop/            Localized storefront copy
    lib/                  Browser-safe helpers
    server/               Server-only auth, catalog, Prisma, normalization
    types/                Shared TypeScript domain types
  prisma/                 Prisma schema
  scripts/                Operational scripts for seed/build/start
design-system/b.bags/     Product design-system source of truth
devops/                   Docker deployment assets
```

## Dependency Rules

- Allowed: `frontend/src/app/api/*` imports `frontend/src/server/*`.
- Allowed: `frontend/src/apps/*` imports browser-safe clients from `frontend/src/api/*`, copy from `frontend/src/i18n/shop`, and UI primitives from `frontend/src/design-system`.
- Allowed: `frontend/src/api/*` imports browser-safe helpers and shared types.
- Forbidden: client components importing `frontend/src/server/*` or generated Prisma modules directly.
- Forbidden: admin API clients being used for public storefront reads.
- Forbidden: hard-coded customer-facing shop copy when localized copy belongs in `frontend/src/i18n/shop/*.json`.

## Layer And Module Communication

- Storefront/admin components call browser-safe API wrappers.
- Browser-safe API wrappers call route handlers through `apiFetch`.
- Route handlers validate request/auth boundaries and delegate data work to server modules.
- Server modules own Prisma access, filesystem image lookup, product normalization, and admin auth helpers.

## Key Principles

1. Keep route handlers thin and explicit.
2. Preserve the public/admin API split.
3. Treat the design-system master file as the UI source of truth.
4. Keep server-only data and auth code out of client components.
5. Make production integrations explicit, especially checkout, orders, image storage, and database storage.

## Code Examples

### Thin Route Handler

```ts
import { NextResponse } from "next/server";
import { catalog } from "../../../server/catalog-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await catalog());
}
```

### Browser API Wrapper

```ts
import type { Product } from "../types/product";
import { apiFetch } from "./httpClient";

type ProductsResponse = {
  products: Product[];
};

export function fetchAdminProducts(token: string): Promise<ProductsResponse> {
  return apiFetch<ProductsResponse>("/api/admin/products", { token });
}
```

### Server Module Boundary

```ts
import "server-only";

import { prisma } from "./prisma";
import { fromProductRecord } from "./product-normalizer";

export async function readProducts() {
  const products = await prisma.product.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  return products.map(fromProductRecord);
}
```

## Anti-Patterns

- Do not move catalog persistence logic into React components.
- Do not bypass `apiFetch` for application API calls without a specific reason.
- Do not mix public catalog reads with protected admin mutations.
- Do not introduce new UI colors, fonts, radii, shadows, or focus styles without updating `design-system/b.bags/MASTER.md`.
- Do not log secrets, admin bearer tokens, customer personal data, or raw payment payloads.
