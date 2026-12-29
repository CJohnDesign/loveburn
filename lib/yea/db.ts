import "server-only";
import { createHash } from "node:crypto";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { cookies } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import { SESSION_COOKIE } from "./cookies";

let client: NeonQueryFunction<false, false> | null = null;

/** The database over Neon's HTTP driver, as the app login (never the owner). Created on first use so builds don't need the env. */
function db() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    client = neon(url);
  }
  return client;
}

export const TENANT = process.env.TENANT_SLUG || "loveburn";
const hash = (s: string | undefined | null) => (s ? createHash("sha256").update(s).digest("hex") : "");

/** Who this request is, as a hash the database checks for itself. The change_log trigger turns it into a name. */
async function sessionHash() {
  try {
    return hash((await cookies()).get(SESSION_COOKIE)?.value);
  } catch (e) {
    unstable_rethrow(e);
    return "";
  }
}

const SET_CONTEXT = "select set_config('app.tenant_slug', $1, true), set_config('app.session', $2, true)";

/** Run a parameterized query. Every query carries this request's tenant and identity, in one transaction. */
export async function q<T>(text: string, params: unknown[] = []): Promise<T[]> {
  const session = await sessionHash();
  const [, rows] = await db().transaction((tx) => [tx.query(SET_CONTEXT, [TENANT, session]), tx.query(text, params)]);
  return rows as T[];
}

export async function one<T>(text: string, params: unknown[] = []): Promise<T | null> {
  return (await q<T>(text, params))[0] ?? null;
}
