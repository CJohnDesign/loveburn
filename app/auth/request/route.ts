import { type NextRequest } from "next/server";
import { logAuth, newToken, seeOther, sha256 } from "@/lib/yea/auth";
import { one, q } from "@/lib/yea/db";

const LINK_MINUTES = 30;
/** Most links one user can ask for in any 15-minute window. */
const MAX_RECENT = 3;

/**
 * Magic link sign-in with no mail sender. The link is written to the server log and nowhere else: this concept
 * sends no email to anyone (docs/BRIEF.md). The answer is the same whether or not the address has access.
 */
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const email = String(form.get("email") ?? "").trim().slice(0, 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return seeOther("/admin/login?error=email");

  const user = await one<{ id: number; recent: number }>(
    `select u.id, (select count(*)::int from login_tokens lt where lt.user_id = u.id and lt.created_at > now() - interval '15 minutes') as recent
       from users u where lower(u.email) = lower($1)`,
    [email],
  );
  await logAuth(req, { userId: user?.id, email, method: "magic_link", result: !user ? "unknown_email" : user.recent < MAX_RECENT ? "sent" : "throttled" });
  if (user && user.recent < MAX_RECENT) {
    const token = newToken();
    await q(`insert into login_tokens (token_hash, user_id, expires_at) values ($1, $2, now() + make_interval(mins => $3))`, [sha256(token), user.id, LINK_MINUTES]);
    // The host is fixed in production, never taken from request headers, so a forged Host can't redirect a link.
    const origin = process.env.APP_ORIGIN?.replace(/\/$/, "") || (process.env.NODE_ENV === "production" ? "https://loveburn.vercel.app" : req.nextUrl.origin);
    console.log(`[sign-in link] user ${user.id}, good for ${LINK_MINUTES} minutes, works once: ${origin}/auth/link?t=${token}`);
  }
  return seeOther("/admin/login?sent=1");
}
