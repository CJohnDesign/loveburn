import Link from "next/link";
import { notFound } from "next/navigation";
import { Demo, Notes, Pill, Saved, type Note } from "@/components/admin-bits";
import { Submit } from "@/components/admin-ui";
import { updatePerson } from "@/app/admin/actions";
import { anchor } from "@/lib/yea/anchor";
import { can, requireCan } from "@/lib/yea/can";
import { one, q } from "@/lib/yea/db";
import { day, human, label, when } from "@/lib/yea/format";
import { APP_STAGES, KIND_LABELS, LEAD_STAGES } from "@/lib/intake";

export const metadata = { title: "Burner" };

type Person = { id: number; name: string; email: string | null; phone: string | null; tags: string[]; consent: { email?: boolean }; notes: string | null; created_at: string; is_demo: boolean };
type Item = { id: number; what: "lead" | "application"; kind: string; stage: string; title: string; created_at: string };

export default async function PersonPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; edit?: string }> }) {
  const user = await requireCan("people", "view");
  const [{ id }, { saved, edit }] = await Promise.all([params, searchParams]);
  const p = await one<Person>("select id, name, email, phone, tags, consent, notes, created_at, is_demo from people where id = $1 and deleted_at is null", [Number(id) || 0]);
  if (!p) notFound();
  const [items, notes, canEdit] = await Promise.all([
    q<Item>(
      `select id, 'lead' as what, kind, stage, subject as title, created_at from leads where person_id = $1 and deleted_at is null
       union all
       select id, 'application', kind, stage, title, created_at from applications where person_id = $1 and deleted_at is null
       order by created_at desc`,
      [p.id],
    ),
    q<Note>(`select n.id, n.body, n.created_at, coalesce(u.name, u.email) as author from notes n left join users u on u.id = n.created_by where n.subject_kind = 'person' and n.subject_id = $1 order by n.created_at`, [p.id]),
    can(user, "people", "edit"),
  ]);
  const editing = canEdit && edit === "1";
  return (
    <>
      <span hidden data-chat-page={`Person ${p.id}: ${p.name}`} />
      <div className="adm-head">
        <div>
          <p className="adm-sub">
            <Link href="/admin/people">Burners</Link> / {p.id}
          </p>
          <h1 {...anchor("person", p.id, p.name)}>{p.name}</h1>
        </div>
        <div className="adm-row">
          <Saved on={!!saved} />
          <Demo on={p.is_demo} />
          {canEdit && !editing && (
            <Link className="adm-btn" href="?edit=1">
              Edit
            </Link>
          )}
        </div>
      </div>
      <div className="adm-grid">
        <div>
          <section className="adm-card flush">
            <div style={{ padding: "0.75rem 0.75rem 0.25rem" }}>
              <h2>Requests and applications</h2>
            </div>
            {items.length === 0 ? (
              <p className="adm-empty">Nothing yet beyond the newsletter.</p>
            ) : (
              <table className="adm-table">
                <tbody>
                  {items.map((i) => (
                    <tr key={`${i.what}${i.id}`} {...anchor(i.what, i.id, i.title)}>
                      <td>
                        <Link className="row" href={`/admin/${i.what === "lead" ? "requests" : "applications"}/${i.id}`}>
                          {i.title}
                        </Link>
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
          <Notes kind="person" id={p.id} notes={notes} canEdit={canEdit} />
        </div>
        <aside>
          <section className="adm-card">
            <h2>Details</h2>
            {editing ? (
              <form action={updatePerson} className="adm-form">
                <input type="hidden" name="id" value={p.id} />
                <label htmlFor="name">Name</label>
                <input id="name" name="name" defaultValue={p.name} required />
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" defaultValue={p.phone ?? ""} />
                <label htmlFor="tags">Tags, comma separated</label>
                <input id="tags" name="tags" defaultValue={p.tags.join(", ")} />
                <label htmlFor="notes">About</label>
                <textarea id="notes" name="notes" rows={3} defaultValue={p.notes ?? ""} />
                <div className="adm-row">
                  <Submit>Save</Submit>
                  <Link className="adm-btn" href="?">
                    Cancel
                  </Link>
                </div>
              </form>
            ) : (
              <dl className="adm-dl">
                <dt>Email</dt>
                <dd {...anchor("field", `person:${p.id}.email`, "Email")}>{p.email ?? "None"}</dd>
                <dt>Phone</dt>
                <dd>{p.phone ?? "None"}</dd>
                <dt>Tags</dt>
                <dd>{p.tags.map(human).join(", ") || "None"}</dd>
                <dt>Newsletter</dt>
                <dd>{p.consent?.email ? "Said yes" : "Has not said yes"}</dd>
                <dt>About</dt>
                <dd>{p.notes ?? "Nothing written"}</dd>
                <dt>First seen</dt>
                <dd>{day(p.created_at)}</dd>
              </dl>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}
