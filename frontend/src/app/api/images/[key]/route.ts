import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { imagePath } from "../../../../server/catalog-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ImageRouteContext = {
  params: Promise<{ key: string }>;
};

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function headersFor(filePath: string, size: number) {
  return {
    "cache-control": "public, max-age=31536000, immutable",
    "content-length": String(size),
    "content-type": CONTENT_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream",
  };
}

async function findImage(context: ImageRouteContext) {
  const { key } = await context.params;
  const filePath = imagePath(key);
  if (!filePath) return null;
  return filePath;
}

export async function GET(_request: Request, context: ImageRouteContext) {
  const filePath = await findImage(context);
  if (!filePath) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  const [metadata, file] = await Promise.all([
    stat(/*turbopackIgnore: true*/ filePath),
    readFile(/*turbopackIgnore: true*/ filePath),
  ]);
  const body = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer;
  return new Response(body, {
    headers: headersFor(filePath, metadata.size),
  });
}

export async function HEAD(_request: Request, context: ImageRouteContext) {
  const filePath = await findImage(context);
  if (!filePath) {
    return new Response(null, { status: 404 });
  }

  const metadata = await stat(/*turbopackIgnore: true*/ filePath);
  return new Response(null, {
    headers: headersFor(filePath, metadata.size),
  });
}
