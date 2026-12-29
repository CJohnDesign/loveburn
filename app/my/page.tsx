import Link from "@/components/link";
import { redirect } from "next/navigation";
import { Pill } from "@/components/admin-bits";
import { displayName, requireUser } from "@/lib/yea/auth";
import { can } from "@/lib/yea/can";
import { q } from "@/lib/yea/db";
import { label, when } from "@/lib/yea/format";
import { APP_STAGES, KIND_LABELS, LEAD_STAGES } from "@/lib/intake";
import "../admin/admin.css";

export const metadata = { title: "My burn" };

type Item = { id: number; what: "lead" | "application"; kind: string; stage: string; title: string; created_at: string };

// The burner's side (yea/customer/portal, pages: home and account). They see only what they sent themselves.
export default async function MyBurn() {
  const user = await requireUser();
  if (!(await can(user, "portal", "view"))) redirect("/admin");
  const items = await q<Item>(
    `with mine as (select id from people where deleted_at is null and (user_id = $1 or lower(email) = lower($2)))
     select id, 'lead' as what, kind, stage, subject as title, created_at from leads where person_id in (select id from mine) and deleted_at is null
     union all
     select id, 'application', kind, stage, title, created_at from applications where person_id in (select id from mine) and deleted_at is null
     order by created_at desc`,
    [user.id, user.email],
  );
  return (
    <div className="adm" style={{ display: "block" }}>
      <main className="adm-main" id="main" style={{ maxWidth: "48rem", margin: "0 auto" }}>
        <p className="adm-banner">Redesign concept. Demo data only. Nothing is sent to anyone.</p>
        <div className="adm-head">
          <div>
            <h1>My burn</h1>
            <p className="adm-sub">What you have sent Love Burn, and where each one stands.</p>
          </div>
          <Link className="adm-btn" href="/start">
            Send something new
          </Link>
        </div>
        <section className="adm-card flush">
          {items.length === 0 ? (
            <p className="adm-empty">You have not sent anything yet.</p>
          ) : (
            <table className="adm-table">
              <thead>
                <tr>
                  <th>What</th>
                  <th>Kind</th>
                  <th>Where it stands</th>
                  <th>Sent</th>
                </tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={`${i.what}${i.id}`}>
                    <td>
                      <strong>{i.title}</strong>
                    </td>
                    <td>{KIND_LABELS[i.kind] ?? i.kind}</td>
                    <td>
                      <Pill stage={i.stage}>{label(i.what === "lead" ? LEAD_STAGES : APP_STAGES, i.stage)}</Pill>
                    </td>
                    <td>{when(i.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
        <section className="adm-card">
          <h2>Account</h2>
          <dl className="adm-dl">
            <dt>Name</dt>
            <dd>{displayName(user)}</dd>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </dl>
          <details style={{ marginTop: "0.75rem" }}>
            <summary className="adm-muted" style={{ cursor: "pointer" }}>
              More
            </summary>
            <form method="post" action="/auth/logout" style={{ marginTop: "0.5rem" }}>
              <button className="adm-btn" type="submit">
                Sign out
              </button>
            </form>
          </details>
        </section>
      </main>
    </div>
  );
}
