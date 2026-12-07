import { NextResponse, type NextRequest } from "next/server";
import { logAuth, SESSION_COOKIE, sha256 } from "@/lib/yea/auth";
import { q } from "@/lib/yea/db";

/** Ends the caller's own session. */
export async function POST(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (token) {
    await logAuth(req, { method: "sign_out", result: "ok" });
    await q("delete from sessions where id = $1", [sha256(token)]);
  }
  const res = new NextResponse(null, { status: 303, headers: { Location: "/admin/login" } });
  res.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
