import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { one, q, TENANT } from "./db";
import { SESSION_COOKIE } from "./cookies";

export { SESSION_COOKIE };
export const SESSION_DAYS = 30;

export type User = { id: number; tenant_id: number; email: string; name: string | null; role: string; role_key: string | null; role_label: string | null; department: string | null; allow: Record<string, string[]> | null };

export const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");
export const newToken = () => randomBytes(32).toString("base64url");

/** The signed-in user for this request, or null. The cookie holds a token; the database holds its hash. */
export const getUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return one<User>(
    `select u.id, u.tenant_id, u.email, u.name, u.role, u.role_key, r.label as role_label, r.department, r.allow
       from sessions s join users u on u.id = s.user_id
       left join roles r on r.tenant_id = u.tenant_id and r.key = u.role_key
      where s.id = $1 and s.expires_at > now()`,
    [sha256(token)],
  );
});

/** Admin pages send a signed-out visitor to the sign-in page. */
export async function requireUser(): Promise<User> {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  return user;
}

export async function createSession(userId: number, userAgent: string | null): Promise<string> {
  const token = newToken();
  await q(`insert into sessions (id, user_id, expires_at, user_agent) values ($1, $2, now() + make_interval(days => $3), $4)`, [
    sha256(token),
    userId,
    SESSION_DAYS,
    userAgent?.slice(0, 300) ?? null,
  ]);
  await q("update users set last_seen_at = now() where id = $1", [userId]);
  return token;
}

export const displayName = (u: Pick<User, "name" | "email">) => u.name || u.email.split("@")[0] || u.email;

type AuthEvent = { userId?: number | null; email?: string | null; method: "magic_link" | "session" | "sign_out"; result: "sent" | "ok" | "failed" | "throttled" | "expired_link" | "unknown_email" };

/** Every sign-in attempt, kept for Log. A failure here must never block a sign-in. */
export async function logAuth(req: Request, e: AuthEvent) {
  await q(
    `insert into auth_log (tenant_id, user_id, email_hash, method, result, ip, user_agent)
     values ((select id from tenants where slug = $1), $2, $3, $4, $5, $6, $7)`,
    [TENANT, e.userId ?? null, e.email ? sha256(e.email.toLowerCase()) : null, e.method, e.result, req.headers.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 64) ?? null, req.headers.get("user-agent")?.slice(0, 300) ?? null],
  ).catch((err) => console.error("auth_log write failed", err));
}

/** A 303 to a path on this site. Relative, so it stays on whatever host the browser used. */
export function seeOther(path: string) {
  return new Response(null, { status: 303, headers: { Location: path } });
}
