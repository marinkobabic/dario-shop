import { seedProductsIfEmpty } from "../src/server/catalog-seed";
import { prisma } from "../src/server/prisma";

try {
  const result = await seedProductsIfEmpty();
  const verb = result.inserted ? "Seeded" : "Skipped seeding";
  console.log(`${verb} catalog products (${result.productCount} products in database).`);
} finally {
  await prisma.$disconnect();
}
