import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const shopPath = path.join(root, "frontend/src/apps/ShopApp.tsx");
const catalogPath = path.join(root, "frontend/src/server/data/products.generated.ts");

function sliceBlock(source: string, startMarker: string, endMarker: string) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  if (start < 0 || end < 0) {
    throw new Error(`Unable to locate ${startMarker}`);
  }
  return {
    block: source.slice(start, end),
    start,
    end,
  };
}

async function main() {
  const source = await readFile(shopPath, "utf8");
  const productBlock = sliceBlock(source, "var PRODUCTS=", "function useW(){");

  await mkdir(path.dirname(catalogPath), { recursive: true });
  await writeFile(
    catalogPath,
    `// Generated from frontend/src/apps/ShopApp.tsx.\n` +
      `// Run frontend/node_modules/.bin/tsx scripts/extract-catalog.ts if the embedded catalog changes.\n\n` +
      `export type GeneratedProduct = {\n` +
      `  id: string;\n` +
      `  n: string;\n` +
      `  v: string;\n` +
      `  col: string;\n` +
      `  price: number;\n` +
      `  imgs: string[];\n` +
      `  hex: string;\n` +
      `  h: number;\n` +
      `  tags: string[];\n` +
      `  feat?: boolean;\n` +
      `  desc: string;\n` +
      `  mat: string;\n` +
      `};\n\n` +
      productBlock.block.replace(/^var PRODUCTS=/, "export const PRODUCTS: GeneratedProduct[] = ") +
      `\n`,
  );

  if (process.argv.includes("--strip-frontend")) {
    const next =
      source.slice(0, productBlock.start) +
      "var PRODUCTS=[];\n\n" +
      source.slice(productBlock.end);

    await writeFile(shopPath, next);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
