import "server-only";

import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { prisma } from "./prisma";
import { serverConfig } from "./config";
import { fromProductRecord, toProductRecord } from "./product-normalizer";
import type { ApiProduct, CatalogResponse, ProductInput } from "./types";

function imageKeys(): string[] {
  if (!existsSync(/*turbopackIgnore: true*/ serverConfig.imageDir)) return [];
  return Array.from(
    new Set(
      readdirSync(/*turbopackIgnore: true*/ serverConfig.imageDir)
        .filter((file) => /\.(jpe?g|png|webp|svg)$/i.test(file))
        .map((file) => path.basename(file, path.extname(file))),
    ),
  ).sort();
}

export async function readProducts(): Promise<ApiProduct[]> {
  const products = await prisma.product.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  return products.map(fromProductRecord);
}

export async function writeProducts(products: ProductInput[]) {
  const records = products.map((product, index) => toProductRecord(product, index)).filter((product) => product.id);
  await prisma.$transaction([prisma.product.deleteMany(), prisma.product.createMany({ data: records })]);
}

export async function catalog(): Promise<CatalogResponse> {
  const images: Record<string, string> = {};
  for (const key of imageKeys()) {
    images[key] = `/api/images/${encodeURIComponent(key)}`;
  }
  return {
    images,
    products: await readProducts(),
  };
}

export function imagePath(key: string): string | null {
  let decodedKey: string;
  try {
    decodedKey = decodeURIComponent(key);
  } catch {
    return null;
  }

  const safeKey = path.basename(decodedKey, path.extname(decodedKey));
  for (const ext of [".jpg", ".jpeg", ".png", ".webp", ".svg"]) {
    const candidate = path.join(/*turbopackIgnore: true*/ serverConfig.imageDir, `${safeKey}${ext}`);
    if (existsSync(/*turbopackIgnore: true*/ candidate)) return candidate;
  }
  return null;
}
