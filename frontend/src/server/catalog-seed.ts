import { PRODUCTS } from "./data/products.generated";
import { prisma } from "./prisma";
import { toProductRecord } from "./product-normalizer";

export async function seedProductsIfEmpty() {
  const existingProductCount = await prisma.product.count();
  if (existingProductCount > 0) {
    return {
      inserted: false,
      productCount: existingProductCount,
    };
  }

  const products = PRODUCTS.map((product, index) => toProductRecord(product, index)).filter((product) => product.id);
  await prisma.product.createMany({ data: products });

  return {
    inserted: true,
    productCount: products.length,
  };
}
