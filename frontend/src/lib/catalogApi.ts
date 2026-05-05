import { setImageCatalog } from "./imageSrc";
import type { Product } from "../types/product";

type CatalogResponse = {
  images?: Record<string, string>;
  products?: Product[];
};

type ProductsResponse = {
  products: Product[];
};

export async function fetchCatalog(): Promise<CatalogResponse> {
  const response = await fetch("/api/catalog");
  if (!response.ok) {
    throw new Error(`Catalog request failed: ${response.status}`);
  }
  const catalog = await response.json();
  setImageCatalog(catalog.images || {});
  return catalog;
}

export async function fetchProducts(): Promise<ProductsResponse> {
  const response = await fetch("/api/products");
  if (!response.ok) {
    throw new Error(`Products request failed: ${response.status}`);
  }
  return response.json();
}

export async function saveProducts(products: Product[]): Promise<ProductsResponse> {
  const response = await fetch("/api/products", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ products }),
  });
  if (!response.ok) {
    throw new Error(`Products save failed: ${response.status}`);
  }
  return response.json();
}
