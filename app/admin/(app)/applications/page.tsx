import Link from "next/link";
import { Demo, Pill } from "@/components/admin-bits";
import { anchor } from "@/lib/yea/anchor";
import { requireCan } from "@/lib/yea/can";
import { q } from "@/lib/yea/db";
import { label, money, when } from "@/lib/yea/format";
import { APP_STAGES, KIND_LABELS } from "@/lib/intake";

export const metadata = { title: "Applications" };

type Row = { id: number; kind: string; stage: string; title: string; department: string | null; ask_cents: number | null; created_at: string; person: string | null; is_demo: boolean };

export default async function Applications({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  await requireCan("pipeline", "view");
  const { kind = "all" } = await searchParams;
  const rows = await q<Row>(
    `select a.id, a.kind, a.stage, a.title, a.department, a.ask_cents, a.created_at, a.is_demo, p.name as person
       from applications a left join people p on p.id = a.person_id
      where a.deleted_at is null and ($1 = 'all' or a.kind = $1) order by a.created_at desc limit 300`,
    [kind],
  );
  const tabs = [{ key: "all", label: "All" }, { key: "theme_camp", label: "Theme camps" }, { key: "art_grant", label: "Art grants" }];
  const open = APP_STAGES.filter((s) => !["declined", "withdrawn"].includes(s.key));
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Applications</h1>
          <p className="adm-sub">Theme camp registrations and art grant proposals, by stage.</p>
        </div>
      </div>
      <div className="adm-tabs">
        {tabs.map((t) => (
          <Link key={t.key} href={`?kind=${t.key}`} aria-current={kind === t.key ? "true" : undefined}>
            {t.label}
          </Link>
        ))}
      </div>
      <div className="adm-board" aria-label="Pipeline board">
        {open.map((s) => {
          const cards = rows.filter((r) => r.stage === s.key);
          return (
            <div className="adm-col" key={s.key}>
              <h2>
                {s.label} <span className="adm-muted">{cards.length}</span>
              </h2>
              {cards.map((r) => (
                <Link key={r.id} href={`/admin/applications/${r.id}`} className="adm-kcard" {...anchor("application", r.id, r.title, `${r.kind}, ${r.stage}`)}>
                  <b>{r.title}</b>
                  <span>
                    {KIND_LABELS[r.kind] ?? r.kind}
                    {r.ask_cents != null ? `, ${money(r.ask_cents)}` : ""}
                  </span>
                </Link>
              ))}
            </div>
          );
        })}
      </div>
      <section className="adm-card flush">
        {rows.length === 0 ? (
          <p className="adm-empty">No applications yet. They come in from /start/theme-camp and /start/art-grant.</p>
        ) : (
          <div className="adm-scroll" tabIndex={0}>
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Application</th>
                  <th>From</th>
                  <th>Kind</th>
                  <th>Ask</th>
                  <th>Stage</th>
                  <th>Received</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} {...anchor("application", r.id, r.title, `${r.kind}, ${r.stage}`)}>
                    <td>
                      <Link className="row" href={`/admin/applications/${r.id}`}>
                        {r.title}
                      </Link>
                    </td>
                    <td>{r.person}</td>
                    <td>{KIND_LABELS[r.kind] ?? r.kind}</td>
                    <td>{money(r.ask_cents)}</td>
                    <td>
                      <Pill stage={r.stage}>{label(APP_STAGES, r.stage)}</Pill>
                    </td>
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
