import Link from "next/link";
import { Demo, Pill } from "@/components/admin-bits";
import { anchor } from "@/lib/yea/anchor";
import { requireCan } from "@/lib/yea/can";
import { q } from "@/lib/yea/db";
import { label, when } from "@/lib/yea/format";
import { KIND_LABELS, LEAD_STAGES } from "@/lib/intake";

export const metadata = { title: "Requests" };

type Row = { id: number; kind: string; stage: string; subject: string; department: string | null; created_at: string; person: string | null; assignee: string | null; is_demo: boolean };

export default async function Requests({ searchParams }: { searchParams: Promise<{ stage?: string; mine?: string }> }) {
  const user = await requireCan("leads", "view");
  const { stage = "open", mine } = await searchParams;
  const stages = stage === "open" ? ["new", "waiting"] : stage === "all" ? LEAD_STAGES.map((s) => s.key) : [stage];
  const rows = await q<Row>(
    `select l.id, l.kind, l.stage, l.subject, l.department, l.created_at, l.is_demo, p.name as person, coalesce(u.name, u.email) as assignee
       from leads l left join people p on p.id = l.person_id left join users u on u.id = l.assignee_id
      where l.deleted_at is null and l.stage = any($1::text[]) and ($2::text is null or l.department = $2)
      order by l.created_at desc limit 200`,
    [stages, mine && user.department ? user.department : null],
  );
  const tabs = [{ key: "open", label: "Open" }, ...LEAD_STAGES, { key: "all", label: "All" }];
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Requests</h1>
          <p className="adm-sub">Questions and volunteer signups from the public forms.</p>
        </div>
        {user.department && (
          <Link className="adm-btn" href={mine ? `?stage=${stage}` : `?stage=${stage}&mine=1`}>
            {mine ? "Show every department" : `Only ${user.department}`}
          </Link>
        )}
      </div>
      <div className="adm-tabs">
        {tabs.map((t) => (
          <Link key={t.key} href={`?stage=${t.key}${mine ? "&mine=1" : ""}`} aria-current={stage === t.key ? "true" : undefined}>
            {t.label}
          </Link>
        ))}
      </div>
      <section className="adm-card flush">
        {rows.length === 0 ? (
          <p className="adm-empty">Nothing here. New form submissions show up under Open.</p>
        ) : (
          <div className="adm-scroll" tabIndex={0}>
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Request</th>
                  <th>From</th>
                  <th>Kind</th>
                  <th>Department</th>
                  <th>Stage</th>
                  <th>Assigned</th>
                  <th>Received</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} {...anchor("lead", r.id, r.subject, `${r.kind}, ${r.stage}, ${r.department ?? ""}`)}>
                    <td>
                      <Link className="row" href={`/admin/requests/${r.id}`}>
                        {r.subject}
                      </Link>
                    </td>
                    <td>{r.person}</td>
                    <td>{KIND_LABELS[r.kind] ?? r.kind}</td>
                    <td>{r.department}</td>
                    <td>
                      <Pill stage={r.stage}>{label(LEAD_STAGES, r.stage)}</Pill>
                    </td>
                    <td>{r.assignee ?? <span className="adm-muted">Nobody</span>}</td>
                    <td>{when(r.created_at)}</td>
                    <td>
                      <Demo on={r.is_demo} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
