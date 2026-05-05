import type { Product } from "../types/product";
import { apiFetch } from "./httpClient";

export type AdminCredentials = {
  password: string;
  username: string;
};

export type AdminSession = {
  token: string;
};

type ProductsResponse = {
  products: Product[];
};

export function loginAdmin(credentials: AdminCredentials): Promise<AdminSession> {
  return apiFetch<AdminSession>("/api/admin/login", {
    method: "POST",
    body: credentials,
  });
}

export function fetchAdminProducts(token: string): Promise<ProductsResponse> {
  return apiFetch<ProductsResponse>("/api/admin/products", { token });
}

export function saveAdminProducts(token: string, products: Product[]): Promise<ProductsResponse> {
  return apiFetch<ProductsResponse>("/api/admin/products", {
    method: "PUT",
    token,
    body: { products },
  });
}
