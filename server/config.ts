import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const apiOnly = process.argv.includes("--api-only");

function numberFromEnv(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const serverConfig = {
  apiOnly,
  dataDir: path.join(root, "server/data"),
  distDir: path.join(root, "frontend/dist"),
  imageDir: path.join(root, "frontend/public/images/products"),
  overridePath: path.join(root, "server/data/product-overrides.json"),
  port: apiOnly
    ? numberFromEnv(process.env.API_PORT, 3001)
    : numberFromEnv(process.env.PORT, 3000),
  admin: {
    password: process.env.ADMIN_PASSWORD || "Admin123",
    token: process.env.ADMIN_API_TOKEN || "dev-bbags-admin-token",
    username: process.env.ADMIN_USERNAME || "Admin",
  },
};
