import { createServer } from "node:http";
import { authenticateAdmin, createAdminSession, isAdminAuthorized } from "./auth";
import { catalog, imagePath, readProducts, writeProducts } from "./catalog-store";
import { serverConfig } from "./config";
import { readBody, sendJson, serveFile, serveStatic } from "./http";
import type { ProductInput } from "./types";

function unauthorized(res: Parameters<typeof sendJson>[0]) {
  sendJson(res, 401, { error: "Unauthorized" });
}

async function parseJsonBody(req: Parameters<typeof readBody>[0]) {
  const rawBody = await readBody(req);
  return rawBody ? JSON.parse(rawBody) : null;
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

  if (url.pathname === "/api/products") {
    sendJson(res, 410, { error: "Use /api/catalog for public reads or /api/admin/products with admin authentication" });
    return;
  }

  if (url.pathname === "/api/admin/login" && req.method === "POST") {
    try {
      const credentials = await parseJsonBody(req);
      if (!credentials || !authenticateAdmin(credentials)) {
        unauthorized(res);
        return;
      }
      sendJson(res, 200, createAdminSession());
    } catch {
      sendJson(res, 400, { error: "Invalid login request" });
    }
    return;
  }

  if (url.pathname === "/api/admin/products" && req.method === "GET") {
    if (!isAdminAuthorized(req)) {
      unauthorized(res);
      return;
    }
    sendJson(res, 200, { products: readProducts() });
    return;
  }

  if (url.pathname === "/api/admin/products" && req.method === "PUT") {
    if (!isAdminAuthorized(req)) {
      unauthorized(res);
      return;
    }
    try {
      const body = (await parseJsonBody(req)) as { products?: ProductInput[] } | ProductInput[] | null;
      const products = Array.isArray(body) ? body : body?.products;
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

  if (url.pathname.startsWith("/api/images/") && (req.method === "GET" || req.method === "HEAD")) {
    const filePath = imagePath(url.pathname.slice("/api/images/".length));
    if (!filePath) {
      sendJson(res, 404, { error: "Image not found" });
      return;
    }
    serveFile(res, filePath, req.method);
    return;
  }

  if (serveStatic(req, res, url)) return;
  sendJson(res, 404, { error: "Not found" });
});

server.listen(serverConfig.port, "0.0.0.0", () => {
  const mode = serverConfig.apiOnly ? "API" : "App";
  console.log(`${mode} server listening on http://localhost:${serverConfig.port}`);
});
