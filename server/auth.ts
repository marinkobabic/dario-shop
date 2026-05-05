import { timingSafeEqual } from "node:crypto";
import type { IncomingMessage } from "node:http";
import { serverConfig } from "./config";

type Credentials = {
  password?: unknown;
  username?: unknown;
};

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function authenticateAdmin(credentials: Credentials) {
  return (
    typeof credentials.username === "string" &&
    typeof credentials.password === "string" &&
    safeEqual(credentials.username, serverConfig.admin.username) &&
    safeEqual(credentials.password, serverConfig.admin.password)
  );
}

export function createAdminSession() {
  return { token: serverConfig.admin.token };
}

export function isAdminAuthorized(req: IncomingMessage) {
  const authorization = req.headers.authorization || "";
  const [scheme, token] = authorization.split(" ");
  return scheme === "Bearer" && typeof token === "string" && safeEqual(token, serverConfig.admin.token);
}
