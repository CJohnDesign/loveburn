import Link from "next/link";
import { Pill, Saved } from "@/components/admin-bits";
import { Submit } from "@/components/admin-ui";
import { updatePage } from "@/app/admin/actions";
import { anchor } from "@/lib/yea/anchor";
import { can, requireCan } from "@/lib/yea/can";
import { q } from "@/lib/yea/db";
import { day, human } from "@/lib/yea/format";
import { DEPARTMENTS } from "@/lib/intake";

export const metadata = { title: "Site" };

type Row = { id: number; path: string; title: string; group_key: string; status: string; department: string | null; note: string | null; updated_at: string };

export default async function Pages({ searchParams }: { searchParams: Promise<{ edit?: string; saved?: string }> }) {
  const user = await requireCan("site", "view");
  const { edit, saved } = await searchParams;
  const [rows, canEdit] = await Promise.all([q<Row>("select id, path, title, group_key, status, department, note, updated_at from site_pages order by group_key, path"), can(user, "site", "edit")]);
  const editing = canEdit ? rows.find((r) => String(r.id) === edit) : undefined;
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Site</h1>
          <p className="adm-sub">Every public page: which department owns it, and whether its facts need another look. The words live in the repo, in content/pages.</p>
        </div>
        <Saved on={!!saved} />
      </div>
      {editing && (
        <section className="adm-card">
          <h2>
            Edit {editing.title} <span className="adm-muted">{editing.path}</span>
          </h2>
          <form action={updatePage} className="adm-form" style={{ maxWidth: "32rem" }}>
            <input type="hidden" name="id" value={editing.id} />
            <label htmlFor="status">Status</label>
            <select id="status" name="status" defaultValue={editing.status}>
              <option value="live">Live</option>
              <option value="needs_review">Needs review</option>
              <option value="hidden">Hidden</option>
            </select>
            <label htmlFor="department">Department that owns it</label>
            <select id="department" name="department" defaultValue={editing.department ?? ""}>
              <option value="">Nobody yet</option>
              {DEPARTMENTS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <label htmlFor="note">Note</label>
            <textarea id="note" name="note" rows={2} defaultValue={editing.note ?? ""} />
            <div className="adm-row">
              <Submit>Save</Submit>
              <Link className="adm-btn" href="/admin/pages">
                Cancel
              </Link>
            </div>
          </form>
        </section>
      )}
      <section className="adm-card flush">
        <div className="adm-scroll" tabIndex={0}>
          <table className="adm-table">
            <thead>
              <tr>
                <th>Page</th>
                <th>Path</th>
                <th>Section</th>
                <th>Status</th>
                <th>Department</th>
                <th>Note</th>
                <th>Changed</th>
                <td></td>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} {...anchor("site_page", r.id, r.title, `${r.path}, ${r.status}`)}>
                  <td>
                    <a className="row" href={r.path} target="_blank" rel="noopener">
                      {r.title}
                    </a>
                  </td>
                  <td className="adm-muted">{r.path}</td>
                  <td>{human(r.group_key)}</td>
                  <td>
                    <Pill stage={r.status}>{human(r.status)}</Pill>
                  </td>
                  <td>{r.department ?? <span className="adm-muted">Nobody yet</span>}</td>
                  <td>{r.note}</td>
                  <td>{day(r.updated_at)}</td>
                  <td>
                    {canEdit && (
                      <Link className="adm-btn" href={`?edit=${r.id}`}>
                        Edit
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
