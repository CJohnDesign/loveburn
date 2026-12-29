import { redirect } from "next/navigation";
import { getUser } from "@/lib/yea/auth";
import "../admin.css";

export const metadata = { title: "Sign in" };

const ERRORS: Record<string, string> = {
  email: "That does not look like an email address.",
  expired: "That link was already used or has expired. Ask for a new one.",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ sent?: string; error?: string }> }) {
  const [{ sent, error }, user] = await Promise.all([searchParams, getUser()]);
  if (user) redirect(user.role === "customer" || user.role === "contractor" ? "/my" : "/admin");
  return (
    <main className="adm-gate">
      <form className="adm-gate-card" method="post" action="/auth/request">
        <p className="adm-brand">Love Burn admin</p>
        <h1>Sign in</h1>
        {sent ? (
          <p role="status" className="adm-note">
            If that address has access, a sign-in link was made. This concept sends no email: the link is written to the server log only. See the README for how to get one.
          </p>
        ) : (
          <p>Enter your email and we make you a one-time link. No passwords.</p>
        )}
        {error && ERRORS[error] && (
          <p role="alert" className="adm-err">
            {ERRORS[error]}
          </p>
        )}
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
        <button className="adm-btn adm-btn-primary" type="submit">
          Make my link
        </button>
        <p className="adm-fine">Redesign concept, not the official site. Demo data only.</p>
      </form>
    </main>
  );
}
