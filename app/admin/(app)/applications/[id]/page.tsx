import Link from "next/link";
import { notFound } from "next/navigation";
import { Answers, Demo, Notes, Pill, Saved, type Note } from "@/components/admin-bits";
import { Submit } from "@/components/admin-ui";
import { assignApplicationToMe, setApplicationStage } from "@/app/admin/actions";
import { anchor } from "@/lib/yea/anchor";
import { can, requireCan } from "@/lib/yea/can";
import { one, q } from "@/lib/yea/db";
import { label, money, when } from "@/lib/yea/format";
import { APP_STAGES, KIND_LABELS } from "@/lib/intake";

export const metadata = { title: "Application" };

type App = { id: number; kind: string; stage: string; title: string; summary: string | null; department: string | null; ask_cents: number | null; created_at: string; is_demo: boolean; person_id: number | null; person: string | null; email: string | null; assignee: string | null; answers: Record<string, unknown> | null };

const DECISIONS = ["offered", "accepted", "placed", "declined"];

export default async function Application({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const user = await requireCan("pipeline", "view");
  const [{ id }, { saved }] = await Promise.all([params, searchParams]);
  const app = await one<App>(
    `select a.id, a.kind, a.stage, a.title, a.summary, a.department, a.ask_cents, a.created_at, a.is_demo, a.person_id, p.name as person, p.email,
            coalesce(u.name, u.email) as assignee, r.answers
       from applications a left join people p on p.id = a.person_id left join users u on u.id = a.assignee_id left join intake_runs r on r.id = a.intake_run_id
      where a.id = $1 and a.deleted_at is null`,
    [Number(id) || 0],
  );
  if (!app) notFound();
  const [notes, edit, approve, seePeople] = await Promise.all([
    q<Note>(`select n.id, n.body, n.created_at, coalesce(u.name, u.email) as author from notes n left join users u on u.id = n.created_by where n.subject_kind = 'application' and n.subject_id = $1 order by n.created_at`, [app.id]),
    can(user, "pipeline", "edit"),
    can(user, "pipeline", "approve"),
    can(user, "people", "view"),
  ]);
  const stages = APP_STAGES.filter((s) => approve || !DECISIONS.includes(s.key) || s.key === app.stage);
  return (
    <>
      <span hidden data-chat-page={`Application ${app.id}: ${app.title}`} />
      <div className="adm-head">
        <div>
          <p className="adm-sub">
            <Link href="/admin/applications">Applications</Link> / {app.id}
          </p>
          <h1 {...anchor("application", app.id, app.title)}>{app.title}</h1>
        </div>
        <div className="adm-row">
          <Saved on={!!saved} />
          <Pill stage={app.stage}>{label(APP_STAGES, app.stage)}</Pill>
          <Demo on={app.is_demo} />
        </div>
      </div>
      <div className="adm-grid">
        <div>
          <section className="adm-card">
            <h2>What they sent</h2>
            {app.summary && <p style={{ whiteSpace: "pre-wrap", marginTop: 0 }}>{app.summary}</p>}
            <Answers answers={app.answers} />
          </section>
          <Notes kind="application" id={app.id} notes={notes} canEdit={edit} />
        </div>
        <aside>
          <section className="adm-card">
            <h2>Details</h2>
            <dl className="adm-dl">
              <dt>From</dt>
              <dd>{app.person_id && seePeople ? <Link href={`/admin/people/${app.person_id}`}>{app.person}</Link> : app.person}</dd>
              <dt>Email</dt>
              <dd>{app.email}</dd>
              <dt>Kind</dt>
              <dd>{KIND_LABELS[app.kind] ?? app.kind}</dd>
              {app.ask_cents != null && (
                <>
                  <dt>Ask</dt>
                  <dd>{money(app.ask_cents)}</dd>
                </>
              )}
              <dt>Department</dt>
              <dd>{app.department ?? "None"}</dd>
              <dt>Assigned</dt>
              <dd>{app.assignee ?? "Nobody"}</dd>
              <dt>Received</dt>
              <dd>{when(app.created_at)}</dd>
            </dl>
          </section>
          {edit ? (
            <section className="adm-card">
              <h2>Move it</h2>
              <form action={setApplicationStage} className="adm-form">
                <input type="hidden" name="id" value={app.id} />
                <label htmlFor="stage">Stage</label>
                <select id="stage" name="stage" defaultValue={app.stage}>
                  {stages.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <div className="adm-row">
                  <Submit>Save stage</Submit>
                </div>
              </form>
              <form action={assignApplicationToMe} style={{ marginTop: "0.5rem" }}>
                <input type="hidden" name="id" value={app.id} />
                <Submit primary={false}>Assign to me</Submit>
              </form>
              {!approve && <p className="adm-muted" style={{ marginBottom: 0 }}>Offering, accepting, placing and declining need a role that can approve.</p>}
            </section>
          ) : (
            <p className="adm-muted">Your role can read applications but not change them.</p>
          )}
        </aside>
      </div>
    </>
  );
}
