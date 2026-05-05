import path from "node:path";
import type { ApiProduct, ProductInput } from "./types";

export type ProductRecord = Omit<ApiProduct, "tags"> & {
  sortOrder?: number;
  tags: string;
};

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

function parseTags(tags: string): string[] {
  try {
    const parsed = JSON.parse(tags) as unknown;
    return Array.isArray(parsed) ? parsed.filter((tag): tag is string => typeof tag === "string") : [];
  } catch {
    return [];
  }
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
    tags: Array.isArray(product.tags) ? product.tags.filter((tag): tag is string => typeof tag === "string") : [],
    variant: product.variant || product.v || "",
  };
}

export function toProductRecord(product: ProductInput, sortOrder: number): ProductRecord {
  const apiProduct = toApiProduct(product);
  return {
    ...apiProduct,
    sortOrder,
    tags: JSON.stringify(apiProduct.tags),
  };
}

export function fromProductRecord(product: ProductRecord): ApiProduct {
  return {
    collection: product.collection,
    desc: product.desc,
    featured: product.featured,
    hex: product.hex,
    hours: product.hours,
    id: product.id,
    img1: product.img1,
    img2: product.img2,
    mat: product.mat,
    name: product.name,
    price: product.price,
    tags: parseTags(product.tags),
    variant: product.variant,
  };
}
