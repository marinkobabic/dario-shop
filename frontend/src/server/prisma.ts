import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";
import { serverConfig } from "./config";

const globalForPrisma = globalThis as typeof globalThis & {
  bbagsPrisma?: PrismaClient;
};

function createPrismaClient() {
  return new PrismaClient({
    adapter: new PrismaBetterSqlite3({ url: serverConfig.databaseUrl }),
  });
}

export const prisma = globalForPrisma.bbagsPrisma || createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.bbagsPrisma = prisma;
}
