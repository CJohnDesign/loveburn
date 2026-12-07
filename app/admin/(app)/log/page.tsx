import { anchor } from "@/lib/yea/anchor";
import { requireCan } from "@/lib/yea/can";
import { q } from "@/lib/yea/db";
import { when } from "@/lib/yea/format";

export const metadata = { title: "Log" };

type Row = { id: number; actor_kind: string; actor_label: string; subject_kind: string; subject_id: string | null; op: string; fields: string[]; at: string };

export default async function Log() {
  await requireCan("log", "view");
  const rows = await q<Row>("select id, actor_kind, actor_label, subject_kind, subject_id, op, fields, at from change_log order by id desc limit 200");
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Log</h1>
          <p className="adm-sub">Every write, by anyone. The database writes these rows itself, and the app cannot edit or delete them.</p>
        </div>
      </div>
      <section className="adm-card flush">
        <div className="adm-scroll" tabIndex={0}>
          <table className="adm-table">
            <thead>
              <tr>
                <th>Change</th>
                <th>When</th>
                <th>Who</th>
                <th>What</th>
                <th>Record</th>
                <th>Fields</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} {...anchor("change", r.id, `Change ${r.id}`)}>
                  <td>{r.id}</td>
                  <td>{when(r.at)}</td>
                  <td>
                    {r.actor_label} <span className="adm-muted">({r.actor_kind})</span>
                  </td>
                  <td>{r.op}</td>
                  <td>
                    {r.subject_kind} {r.subject_id}
                  </td>
                  <td className="adm-muted">{r.op === "update" ? r.fields.join(", ") : `${r.fields.length} fields`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
