import Link from "next/link";
import { Pill } from "@/components/admin-bits";
import { anchor } from "@/lib/yea/anchor";
import { can, requireCan } from "@/lib/yea/can";
import { one, q } from "@/lib/yea/db";
import { when } from "@/lib/yea/format";
import { event } from "@/lib/facts";
import { KIND_LABELS } from "@/lib/intake";

export const metadata = { title: "Home" };

type Run = { id: number; kind: string; created_at: string; name: string | null; lead_id: number | null; app_id: number | null; is_demo: boolean };

export default async function Home() {
  const user = await requireCan("home", "view");
  const [n, runs, seeLeads, seeApps] = await Promise.all([
    one<{ open: number; review: number; people: number; week: number }>(
      `select (select count(*)::int from leads where stage in ('new', 'waiting') and deleted_at is null) as open,
              (select count(*)::int from applications where stage in ('submitted', 'in_review') and deleted_at is null) as review,
              (select count(*)::int from people where deleted_at is null) as people,
              (select count(*)::int from intake_runs where created_at > now() - interval '7 days') as week`,
    ),
    q<Run>(
      `select r.id, r.kind, r.created_at, r.is_demo, p.name,
              (select l.id from leads l where l.intake_run_id = r.id limit 1) as lead_id,
              (select a.id from applications a where a.intake_run_id = r.id limit 1) as app_id
         from intake_runs r left join people p on p.id = r.person_id
        order by r.created_at desc limit 12`,
    ),
    can(user, "leads", "view"),
    can(user, "pipeline", "view"),
  ]);
  const days = Math.ceil((new Date(`${event.startISO}T00:00:00-05:00`).getTime() - Date.now()) / 864e5);
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Home</h1>
          <p className="adm-sub">
            {event.name} {event.year}, {event.datesShort}
          </p>
        </div>
      </div>
      <div className="adm-tiles">
        <div className="adm-tile">
          <b>{days > 0 ? days : 0}</b>
          <span>days to gate</span>
        </div>
        {seeLeads && (
          <Link className="adm-tile" href="/admin/requests?stage=open">
            <b>{n?.open ?? 0}</b>
            <span>open requests</span>
          </Link>
        )}
        {seeApps && (
          <Link className="adm-tile" href="/admin/applications">
            <b>{n?.review ?? 0}</b>
            <span>applications to review</span>
          </Link>
        )}
        <div className="adm-tile">
          <b>{n?.week ?? 0}</b>
          <span>form submissions, last 7 days</span>
        </div>
        <div className="adm-tile">
          <b>{n?.people ?? 0}</b>
          <span>people</span>
        </div>
      </div>
      <section className="adm-card flush">
        <div style={{ padding: "0.75rem 0.75rem 0.25rem" }}>
          <h2>Newest from the forms</h2>
        </div>
        {runs.length === 0 ? (
          <p className="adm-empty">Nothing has come in yet. Share the Get started link: /start</p>
        ) : (
          <div className="adm-scroll" tabIndex={0}>
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Form</th>
                  <th>From</th>
                  <th>When</th>
                  <th>Lands in</th>
                </tr>
              </thead>
              <tbody>
                {runs.map((r) => (
                  <tr key={r.id} {...anchor("intake_run", r.id, `${KIND_LABELS[r.kind] ?? r.kind} from ${r.name ?? "someone"}`)}>
                    <td>
                      <Pill stage="">{KIND_LABELS[r.kind] ?? r.kind}</Pill>
                    </td>
                    <td>{r.name}</td>
                    <td>{when(r.created_at)}</td>
                    <td>
                      {r.lead_id && seeLeads ? (
                        <Link className="row" href={`/admin/requests/${r.lead_id}`}>
                          Request {r.lead_id}
                        </Link>
                      ) : r.app_id && seeApps ? (
                        <Link className="row" href={`/admin/applications/${r.app_id}`}>
                          Application {r.app_id}
                        </Link>
                      ) : (
                        <span className="adm-muted">{r.lead_id ? "Requests" : r.app_id ? "Applications" : "Burners"}</span>
                      )}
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
