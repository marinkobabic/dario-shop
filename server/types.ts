import type { GeneratedProduct } from "./data/products.generated";

export type ProductInput = Partial<
  GeneratedProduct & {
    collection: string;
    featured: boolean;
    hours: number;
    img1: string;
    img2: string;
    name: string;
    variant: string;
  }
>;

export type ApiProduct = {
  collection: string;
  desc: string;
  featured: boolean;
  hex: string;
  hours: number;
  id: string;
  img1: string;
  img2: string;
  mat: string;
  name: string;
  price: number;
  tags: string[];
  variant: string;
};

export type CatalogResponse = {
  images: Record<string, string>;
  products: ApiProduct[];
};
