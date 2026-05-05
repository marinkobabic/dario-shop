import { NextResponse } from "next/server";
import { isAdminAuthorized } from "../../../../server/auth";
import { readProducts, writeProducts } from "../../../../server/catalog-store";
import type { ProductInput } from "../../../../server/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function GET(request: Request) {
  if (!isAdminAuthorized(request.headers)) {
    return unauthorized();
  }
  return NextResponse.json({ products: await readProducts() });
}

export async function PUT(request: Request) {
  if (!isAdminAuthorized(request.headers)) {
    return unauthorized();
  }

  try {
    const body = (await request.json()) as { products?: ProductInput[] } | ProductInput[] | null;
    const products = Array.isArray(body) ? body : body?.products;
    if (!Array.isArray(products)) {
      return NextResponse.json({ error: "Expected a products array" }, { status: 400 });
    }
    await writeProducts(products);
    return NextResponse.json({ products: await readProducts() });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Invalid request",
      },
      { status: 400 },
    );
  }
}
