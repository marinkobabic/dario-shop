import { NextResponse } from "next/server";

const response = {
  error: "Use /api/catalog for public reads or /api/admin/products with admin authentication",
};

function gone() {
  return NextResponse.json(response, { status: 410 });
}

export const GET = gone;
export const POST = gone;
export const PUT = gone;
export const PATCH = gone;
export const DELETE = gone;
