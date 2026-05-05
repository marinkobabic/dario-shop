import { NextResponse } from "next/server";
import { authenticateAdmin, createAdminSession } from "../../../../server/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function POST(request: Request) {
  try {
    const credentials = (await request.json()) as unknown;
    if (!credentials || typeof credentials !== "object" || !authenticateAdmin(credentials)) {
      return unauthorized();
    }
    return NextResponse.json(createAdminSession());
  } catch {
    return NextResponse.json({ error: "Invalid login request" }, { status: 400 });
  }
}
