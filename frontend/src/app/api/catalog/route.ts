import { NextResponse } from "next/server";
import { catalog } from "../../../server/catalog-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await catalog());
}
