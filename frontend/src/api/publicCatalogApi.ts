import { setImageCatalog } from "../lib/imageSrc";
import type { Product } from "../types/product";
import { apiFetch } from "./httpClient";

export type CatalogResponse = {
  images: Record<string, string>;
  products: Product[];
};

export async function fetchCatalog(): Promise<CatalogResponse> {
  const catalog = await apiFetch<Partial<CatalogResponse>>("/api/catalog");
  const images = catalog.images || {};
  setImageCatalog(images);
  return {
    images,
    products: catalog.products || [],
  };
}
