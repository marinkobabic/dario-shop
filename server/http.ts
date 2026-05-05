import { createReadStream } from "node:fs";
import { existsSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import { serverConfig } from "./config";

const contentTypes: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

export function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, {
    "access-control-allow-headers": "authorization,content-type",
    "access-control-allow-methods": "GET,POST,PUT,OPTIONS,HEAD",
    "access-control-allow-origin": "*",
    "content-type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(body));
}

export function readBody(req: IncomingMessage): Promise<string> {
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

export function serveFile(res: ServerResponse, filePath: string, method = "GET") {
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "content-type": contentTypes[ext] || "application/octet-stream" });
  if (method === "HEAD") {
    res.end();
    return;
  }
  createReadStream(filePath).pipe(res);
}

export function serveStatic(req: IncomingMessage, res: ServerResponse, url: URL): boolean {
  if (serverConfig.apiOnly) return false;

  const requested = decodeURIComponent(url.pathname);
  const filePath = path.normalize(
    path.join(serverConfig.distDir, requested === "/" ? "index.html" : requested),
  );

  if (!filePath.startsWith(serverConfig.distDir)) {
    sendJson(res, 403, { error: "Forbidden" });
    return true;
  }

  if (existsSync(filePath) && !filePath.endsWith(path.sep)) {
    serveFile(res, filePath, req.method || "GET");
    return true;
  }

  const fallback = path.join(serverConfig.distDir, "index.html");
  if (existsSync(fallback)) {
    serveFile(res, fallback, req.method || "GET");
    return true;
  }

  return false;
}
