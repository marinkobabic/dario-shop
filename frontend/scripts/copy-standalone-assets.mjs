import { existsSync } from "node:fs";
import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const standaloneDir = path.join(root, ".next/standalone");
const standaloneNextDir = path.join(standaloneDir, ".next");

async function copyIfExists(source, destination) {
  if (!existsSync(source)) return;

  await rm(destination, { force: true, recursive: true });
  await mkdir(path.dirname(destination), { recursive: true });
  await cp(source, destination, { recursive: true });
}

await copyIfExists(path.join(root, "public"), path.join(standaloneDir, "public"));
await copyIfExists(path.join(root, ".next/static"), path.join(standaloneNextDir, "static"));
