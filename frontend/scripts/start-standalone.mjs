import "dotenv/config";

import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

process.env.DATABASE_URL ||= `file:${path.join(root, ".data/bbags.db")}`;

await import("../.next/standalone/server.js");
