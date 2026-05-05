import "server-only";

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { serverConfig } from "./config";
import { PRODUCTS } from "./data/products.generated";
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

function imageUrl(ref?: unknown): string {
  if (!ref || typeof ref !== "string") return "";
  if (
    ref.startsWith("data:") ||
    ref.startsWith("http://") ||
    ref.startsWith("https://") ||
    ref.startsWith("/api/")
  ) {
    return ref;
  }
  if (ref.startsWith("/images/products/")) {
    const name = path.basename(ref, path.extname(ref));
    return `/api/images/${encodeURIComponent(name)}`;
  }
  return `/api/images/${encodeURIComponent(path.basename(ref, path.extname(ref)))}`;
}

export function toApiProduct(product: ProductInput): ApiProduct {
  return {
    collection: product.collection || product.col || "Everyday",
    desc: product.desc || "",
    featured: Boolean(product.featured ?? product.feat),
    hex: product.hex || "#C9A882",
    hours: Number(product.hours ?? product.h ?? 0),
    id: String(product.id || ""),
    img1: product.img1 || imageUrl(product.imgs?.[0]),
    img2: product.img2 || imageUrl(product.imgs?.[1]),
    mat: product.mat || "",
    name: product.name || product.n || "",
    price: Number(product.price || 0),
    tags: Array.isArray(product.tags) ? product.tags : [],
    variant: product.variant || product.v || "",
  };
}

export function readProducts(): ApiProduct[] {
  if (!existsSync(serverConfig.overridePath)) return PRODUCTS.map(toApiProduct);
  try {
    const parsed = JSON.parse(readFileSync(serverConfig.overridePath, "utf8")) as unknown;
    return Array.isArray(parsed)
      ? parsed.map(toApiProduct).filter((product) => product.id)
      : PRODUCTS.map(toApiProduct);
  } catch {
    return PRODUCTS.map(toApiProduct);
  }
}

export async function writeProducts(products: ProductInput[]) {
  await mkdir(serverConfig.dataDir, { recursive: true });
  writeFileSync(
    serverConfig.overridePath,
    `${JSON.stringify(products.map(toApiProduct).filter((product) => product.id), null, 2)}\n`,
  );
}

export function catalog(): CatalogResponse {
  const images: Record<string, string> = {};
  for (const key of imageKeys()) {
    images[key] = `/api/images/${encodeURIComponent(key)}`;
  }
  return {
    images,
    products: readProducts(),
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
