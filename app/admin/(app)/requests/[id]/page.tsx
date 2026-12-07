import Link from "next/link";
import { notFound } from "next/navigation";
import { Answers, Demo, Notes, Pill, Saved, type Note } from "@/components/admin-bits";
import { Submit } from "@/components/admin-ui";
import { assignLeadToMe, setLeadStage } from "@/app/admin/actions";
import { anchor } from "@/lib/yea/anchor";
import { can, requireCan } from "@/lib/yea/can";
import { one, q } from "@/lib/yea/db";
import { label, when } from "@/lib/yea/format";
import { KIND_LABELS, LEAD_STAGES } from "@/lib/intake";

export const metadata = { title: "Request" };

type Lead = { id: number; kind: string; stage: string; subject: string; body: string | null; department: string | null; created_at: string; is_demo: boolean; person_id: number | null; person: string | null; email: string | null; assignee: string | null; answers: Record<string, unknown> | null; source: { path?: string } | null };

export default async function Request({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const user = await requireCan("leads", "view");
  const [{ id }, { saved }] = await Promise.all([params, searchParams]);
  const lead = await one<Lead>(
    `select l.id, l.kind, l.stage, l.subject, l.body, l.department, l.created_at, l.is_demo, l.person_id, p.name as person, p.email,
            coalesce(u.name, u.email) as assignee, r.answers, r.source
       from leads l left join people p on p.id = l.person_id left join users u on u.id = l.assignee_id left join intake_runs r on r.id = l.intake_run_id
      where l.id = $1 and l.deleted_at is null`,
    [Number(id) || 0],
  );
  if (!lead) notFound();
  const [notes, edit, seePeople] = await Promise.all([
    q<Note>(`select n.id, n.body, n.created_at, coalesce(u.name, u.email) as author from notes n left join users u on u.id = n.created_by where n.subject_kind = 'lead' and n.subject_id = $1 order by n.created_at`, [lead.id]),
    can(user, "leads", "edit"),
    can(user, "people", "view"),
  ]);
  return (
    <>
      <span hidden data-chat-page={`Request ${lead.id}: ${lead.subject}`} />
      <div className="adm-head">
        <div>
          <p className="adm-sub">
            <Link href="/admin/requests">Requests</Link> / {lead.id}
          </p>
          <h1 {...anchor("lead", lead.id, lead.subject)}>{lead.subject}</h1>
        </div>
        <div className="adm-row">
          <Saved on={!!saved} />
          <Pill stage={lead.stage}>{label(LEAD_STAGES, lead.stage)}</Pill>
          <Demo on={lead.is_demo} />
        </div>
      </div>
      <div className="adm-grid">
        <div>
          <section className="adm-card">
            <h2>What they sent</h2>
            {lead.body && <p style={{ whiteSpace: "pre-wrap", marginTop: 0 }} {...anchor("field", `lead:${lead.id}.body`, "Message")}>{lead.body}</p>}
            <Answers answers={lead.answers} />
          </section>
          <Notes kind="lead" id={lead.id} notes={notes} canEdit={edit} />
        </div>
        <aside>
          <section className="adm-card">
            <h2>Details</h2>
            <dl className="adm-dl">
              <dt>From</dt>
              <dd>{lead.person_id && seePeople ? <Link href={`/admin/people/${lead.person_id}`}>{lead.person}</Link> : lead.person}</dd>
              <dt>Email</dt>
              <dd>{lead.email}</dd>
              <dt>Kind</dt>
              <dd>{KIND_LABELS[lead.kind] ?? lead.kind}</dd>
              <dt>Department</dt>
              <dd>{lead.department ?? "None"}</dd>
              <dt>Assigned</dt>
              <dd>{lead.assignee ?? "Nobody"}</dd>
              <dt>Received</dt>
              <dd>{when(lead.created_at)}</dd>
              <dt>Form page</dt>
              <dd>{lead.source?.path || "None"}</dd>
            </dl>
          </section>
          {edit ? (
            <section className="adm-card">
              <h2>Move it</h2>
              <form action={setLeadStage} className="adm-form">
                <input type="hidden" name="id" value={lead.id} />
                <label htmlFor="stage">Stage</label>
                <select id="stage" name="stage" defaultValue={lead.stage}>
                  {LEAD_STAGES.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <div className="adm-row">
                  <Submit>Save stage</Submit>
                </div>
              </form>
              <form action={assignLeadToMe} style={{ marginTop: "0.5rem" }}>
                <input type="hidden" name="id" value={lead.id} />
                <Submit primary={false}>Assign to me</Submit>
              </form>
              <p className="adm-muted" style={{ marginBottom: 0 }}>
                There is no reply button. This concept sends no email.
              </p>
            </section>
          ) : (
            <p className="adm-muted">Your role can read requests but not change them.</p>
          )}
        </aside>
      </div>
    </>
  );
}
