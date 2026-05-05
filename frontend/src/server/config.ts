import "dotenv/config";

import path from "node:path";

const dataDir = path.join(/*turbopackIgnore: true*/ process.cwd(), ".data");
const databasePath = path.join(/*turbopackIgnore: true*/ dataDir, "bbags.db");

function resolveProjectPath(value: string | undefined, fallback: string) {
  const target = value?.trim() || fallback;
  return path.isAbsolute(target)
    ? target
    : path.join(/*turbopackIgnore: true*/ process.cwd(), target);
}

export const serverConfig = {
  databasePath,
  databaseUrl: process.env.DATABASE_URL || `file:${databasePath}`,
  dataDir,
  imageDir: resolveProjectPath(process.env.PRODUCT_IMAGE_DIR, "public/images/products"),
  admin: {
    password: process.env.ADMIN_PASSWORD || "Admin123",
    token: process.env.ADMIN_API_TOKEN || "dev-bbags-admin-token",
    username: process.env.ADMIN_USERNAME || "Admin",
  },
};
