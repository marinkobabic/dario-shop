import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { createReadStream, existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PRODUCTS, type GeneratedProduct } from "./data/products.generated";

type ProductInput = Partial<
  GeneratedProduct & {
    name: string;
    variant: string;
    collection: string;
    hours: number;
    featured: boolean;
    img1: string;
    img2: string;
  }
>;

type ApiProduct = {
  id: string;
  name: string;
  variant: string;
  collection: string;
  price: number;
  hours: number;
  hex: string;
  tags: string[];
  featured: boolean;
  desc: string;
  mat: string;
  img1: string;
  img2: string;
};

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imageDir = path.join(root, "frontend/public/images/products");
const distDir = path.join(root, "frontend/dist");
const dataDir = path.join(root, "server/data");
const overridePath = path.join(dataDir, "product-overrides.json");
const apiOnly = process.argv.includes("--api-only");
const port = Number(apiOnly ? process.env.API_PORT || 3001 : process.env.PORT || 3000);

const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET,PUT,OPTIONS",
    "access-control-allow-headers": "content-type",
  });
  res.end(JSON.stringify(body));
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 20 * 1024 * 1024) {
        reject(new Error("Request body too large"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function imageKeys(): string[] {
  if (!existsSync(imageDir)) return [];
  return Array.from(
    new Set(
      readdirSync(imageDir)
        .filter((file) => /\.(jpe?g|png|webp|svg)$/i.test(file))
        .map((file) => path.basename(file, path.extname(file))),
    ),
  ).sort();
}

function imageUrl(ref?: unknown): string {
  if (!ref) return "";
  if (typeof ref !== "string") return "";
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

function toApiProduct(product: ProductInput): ApiProduct {
  return {
    id: String(product.id || ""),
    name: product.name || product.n || "",
    variant: product.variant || product.v || "",
    collection: product.collection || product.col || "Everyday",
    price: Number(product.price || 0),
    hours: Number(product.hours ?? product.h ?? 0),
    hex: product.hex || "#C9A882",
    tags: Array.isArray(product.tags) ? product.tags : [],
    featured: Boolean(product.featured ?? product.feat),
    desc: product.desc || "",
    mat: product.mat || "",
    img1: product.img1 || imageUrl(product.imgs?.[0]),
    img2: product.img2 || imageUrl(product.imgs?.[1]),
  };
}

function defaultProducts(): ApiProduct[] {
  return PRODUCTS.map(toApiProduct);
}

function readProducts(): ApiProduct[] {
  if (!existsSync(overridePath)) return defaultProducts();
  try {
    const parsed = JSON.parse(readFileSync(overridePath, "utf8")) as unknown;
    return Array.isArray(parsed) ? parsed.map(toApiProduct).filter((p) => p.id) : defaultProducts();
  } catch {
    return defaultProducts();
  }
}

async function writeProducts(products: ProductInput[]) {
  await mkdir(dataDir, { recursive: true });
  writeFileSync(
    overridePath,
    `${JSON.stringify(products.map(toApiProduct).filter((p) => p.id), null, 2)}\n`,
  );
}

function catalog(): { products: ApiProduct[]; images: Record<string, string> } {
  const images: Record<string, string> = {};
  for (const key of imageKeys()) {
    images[key] = `/api/images/${encodeURIComponent(key)}`;
  }
  return {
    products: readProducts(),
    images,
  };
}

function imagePath(key: string): string | null {
  const safeKey = path.basename(decodeURIComponent(key), path.extname(key));
  for (const ext of [".jpg", ".jpeg", ".png", ".webp", ".svg"]) {
    const candidate = path.join(imageDir, `${safeKey}${ext}`);
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

function serveFile(res: ServerResponse, filePath: string) {
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "content-type": contentTypes[ext] || "application/octet-stream" });
  createReadStream(filePath).pipe(res);
}

function serveStatic(req: IncomingMessage, res: ServerResponse, url: URL): boolean {
  if (apiOnly) return false;
  const requested = decodeURIComponent(url.pathname);
  const filePath = path.normalize(path.join(distDir, requested === "/" ? "index.html" : requested));
  if (!filePath.startsWith(distDir)) {
    sendJson(res, 403, { error: "Forbidden" });
    return true;
  }
  if (existsSync(filePath) && !filePath.endsWith(path.sep)) {
    serveFile(res, filePath);
    return true;
  }
  const fallback = path.join(distDir, "index.html");
  if (existsSync(fallback)) {
    serveFile(res, fallback);
    return true;
  }
  return false;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (req.method === "OPTIONS") {
    sendJson(res, 204, {});
    return;
  }

  if (url.pathname === "/api/health") {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (url.pathname === "/api/catalog" && req.method === "GET") {
    sendJson(res, 200, catalog());
    return;
  }

  if (url.pathname === "/api/products" && req.method === "GET") {
    sendJson(res, 200, { products: readProducts() });
    return;
  }

  if (url.pathname === "/api/products" && req.method === "PUT") {
    try {
      const body = JSON.parse(await readBody(req)) as { products?: ProductInput[] } | ProductInput[];
      const products = Array.isArray(body) ? body : body.products;
      if (!Array.isArray(products)) {
        sendJson(res, 400, { error: "Expected a products array" });
        return;
      }
      await writeProducts(products);
      sendJson(res, 200, { products: readProducts() });
    } catch (error) {
      sendJson(res, 400, {
        error: error instanceof Error ? error.message : "Invalid request",
      });
    }
    return;
  }

  if (url.pathname.startsWith("/api/images/") && req.method === "GET") {
    const filePath = imagePath(url.pathname.slice("/api/images/".length));
    if (!filePath) {
      sendJson(res, 404, { error: "Image not found" });
      return;
    }
    serveFile(res, filePath);
    return;
  }

  if (serveStatic(req, res, url)) return;
  sendJson(res, 404, { error: "Not found" });
});

server.listen(port, "0.0.0.0", () => {
  const mode = apiOnly ? "API" : "App";
  console.log(`${mode} server listening on http://localhost:${port}`);
});
