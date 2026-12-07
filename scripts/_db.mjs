// Shared bits for the CLI scripts: a pooled Neon client as the OWNER login (migrations, seed, sign-in links).
// Reads OWNER_DATABASE_URL from the environment or .env.local. The deployed app never has this login.
import { Pool, neonConfig } from "@neondatabase/serverless";
import { createHash, randomBytes } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const envFile = join(import.meta.dirname, "..", ".env.local");
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split("\n")) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
  }
}
if (!process.env.OWNER_DATABASE_URL) {
  console.error("OWNER_DATABASE_URL is not set (put it in .env.local).");
  process.exit(1);
}
if (typeof WebSocket !== "undefined") neonConfig.webSocketConstructor = WebSocket;

export const pool = new Pool({ connectionString: process.env.OWNER_DATABASE_URL });
export const TENANT_SLUG = process.env.TENANT_SLUG || "loveburn";
export const APP_ORIGIN = (process.env.APP_ORIGIN || "https://loveburn.vercel.app").replace(/\/$/, "");

export async function tenant() {
  const { rows } = await pool.query("select id, slug, name from tenants where slug = $1", [TENANT_SLUG]);
  if (!rows[0]) throw new Error(`No tenant "${TENANT_SLUG}". Run pnpm migrate first.`);
  return rows[0];
}

export const sha256 = (s) => createHash("sha256").update(s).digest("hex");
export const newToken = () => randomBytes(32).toString("base64url");
