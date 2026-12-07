import Link from "next/link";
import { Demo } from "@/components/admin-bits";
import { anchor } from "@/lib/yea/anchor";
import { requireCan } from "@/lib/yea/can";
import { q } from "@/lib/yea/db";
import { day, human } from "@/lib/yea/format";

export const metadata = { title: "Burners" };

type Row = { id: number; name: string; email: string | null; tags: string[]; created_at: string; is_demo: boolean; runs: number };

export default async function People({ searchParams }: { searchParams: Promise<{ tag?: string; q?: string }> }) {
  await requireCan("people", "view");
  const { tag = "", q: search = "" } = await searchParams;
  const rows = await q<Row>(
    `select p.id, p.name, p.email, p.tags, p.created_at, p.is_demo, (select count(*)::int from intake_runs r where r.person_id = p.id) as runs
       from people p
      where p.deleted_at is null and ($1 = '' or $1 = any(p.tags)) and ($2 = '' or p.name ilike '%' || $2 || '%' or p.email ilike '%' || $2 || '%')
      order by p.created_at desc limit 300`,
    [tag, search.slice(0, 80)],
  );
  const tags = ["volunteer", "camp_organizer", "artist", "newsletter", "first_timer", "lead"];
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Burners</h1>
          <p className="adm-sub">Everyone who has sent a form, one record per email address.</p>
        </div>
        <form className="adm-row" role="search">
          {tag && <input type="hidden" name="tag" value={tag} />}
          <label htmlFor="pq" hidden>
            Search people
          </label>
          <input id="pq" name="q" defaultValue={search} placeholder="Name or email" style={{ width: "14rem" }} />
          <button className="adm-btn" type="submit">
            Search
          </button>
        </form>
      </div>
      <div className="adm-tabs">
        <Link href="?" aria-current={!tag ? "true" : undefined}>
          All
        </Link>
        {tags.map((t) => (
          <Link key={t} href={`?tag=${t}`} aria-current={tag === t ? "true" : undefined}>
            {human(t)}
          </Link>
        ))}
      </div>
      <section className="adm-card flush">
        {rows.length === 0 ? (
          <p className="adm-empty">Nobody matches.</p>
        ) : (
          <div className="adm-scroll" tabIndex={0}>
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Tags</th>
                  <th>Forms sent</th>
                  <th>First seen</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} {...anchor("person", r.id, r.name, r.tags.join(", "))}>
                    <td>
                      <Link className="row" href={`/admin/people/${r.id}`}>
                        {r.name}
                      </Link>
                    </td>
                    <td>{r.email}</td>
                    <td>
                      <div className="adm-row" style={{ gap: "0.25rem" }}>
                        {r.tags.map((t) => (
                          <span key={t} className="adm-pill">
                            {human(t)}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>{r.runs}</td>
                    <td>{day(r.created_at)}</td>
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
