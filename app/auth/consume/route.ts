import { NextResponse, type NextRequest } from "next/server";
import { createSession, logAuth, seeOther, SESSION_COOKIE, SESSION_DAYS, sha256 } from "@/lib/yea/auth";
import { one } from "@/lib/yea/db";

/** Spends a one-time link. Marked used in the same statement that checks it, so a link can only win once. */
export async function POST(req: NextRequest) {
  const t = String((await req.formData()).get("t") ?? "");
  const row = t
    ? await one<{ user_id: number; role: string }>(
        `update login_tokens lt set used_at = now() from users u
          where lt.token_hash = $1 and lt.used_at is null and lt.expires_at > now() and u.id = lt.user_id
          returning lt.user_id, u.role`,
        [sha256(t)],
      )
    : null;
  if (!row) {
    await logAuth(req, { method: "magic_link", result: "expired_link" });
    return seeOther("/admin/login?error=expired");
  }
  const token = await createSession(row.user_id, req.headers.get("user-agent"));
  await logAuth(req, { userId: row.user_id, method: "magic_link", result: "ok" });
  const home = row.role === "customer" || row.role === "contractor" ? "/my" : "/admin";
  const res = new NextResponse(null, { status: 303, headers: { Location: home } });
  res.cookies.set(SESSION_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: SESSION_DAYS * 24 * 60 * 60 });
  return res;
}
