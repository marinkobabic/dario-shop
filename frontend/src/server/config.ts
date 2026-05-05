import "server-only";

import path from "node:path";

export const serverConfig = {
  dataDir: path.join(/*turbopackIgnore: true*/ process.cwd(), ".data"),
  imageDir: path.join(/*turbopackIgnore: true*/ process.cwd(), "public/images/products"),
  overridePath: path.join(/*turbopackIgnore: true*/ process.cwd(), ".data/product-overrides.json"),
  admin: {
    password: process.env.ADMIN_PASSWORD || "Admin123",
    token: process.env.ADMIN_API_TOKEN || "dev-bbags-admin-token",
    username: process.env.ADMIN_USERNAME || "Admin",
  },
};
