import { Saved } from "@/components/admin-bits";
import { Submit } from "@/components/admin-ui";
import { setUserRole } from "@/app/admin/actions";
import { anchor } from "@/lib/yea/anchor";
import { can, requireCan } from "@/lib/yea/can";
import { q } from "@/lib/yea/db";
import { day } from "@/lib/yea/format";
import { ROLE_LABELS } from "@/lib/yea/modules";

export const metadata = { title: "Leads and crew" };

type U = { id: number; email: string; name: string | null; role: string; role_key: string | null; is_demo: boolean; last_seen_at: string | null };
type R = { key: string; type: string; label: string; department: string | null; allow: Record<string, string[]> | null };

export default async function Team({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const me = await requireCan("team", "view");
  const { saved } = await searchParams;
  const [users, roles, configure] = await Promise.all([
    q<U>("select id, email, name, role, role_key, is_demo, last_seen_at from users where role not in ('customer', 'contractor') order by role, name"),
    q<R>("select key, type, label, department, allow from roles order by id"),
    can(me, "team", "configure"),
  ]);
  const staffRoles = roles.filter((r) => !["customer", "contractor", "agent"].includes(r.type));
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Leads and crew</h1>
          <p className="adm-sub">Who can sign in to the admin, and as what.</p>
        </div>
        <Saved on={!!saved} />
      </div>
      <section className="adm-card flush">
        <div className="adm-scroll" tabIndex={0}>
          <table className="adm-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Type</th>
                <th>Role</th>
                <th>Last seen</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} {...anchor("user", u.id, u.name ?? u.email)}>
                  <td>
                    <strong>{u.name ?? u.email}</strong> {u.is_demo && <span className="adm-pill demo">Demo</span>}
                  </td>
                  <td>{u.email}</td>
                  <td>{ROLE_LABELS[u.role] ?? u.role}</td>
                  <td>
                    {configure && u.id !== me.id ? (
                      <form action={setUserRole} className="adm-row">
                        <input type="hidden" name="id" value={u.id} />
                        <label htmlFor={`role-${u.id}`} hidden>
                          Role for {u.name ?? u.email}
                        </label>
                        <select id={`role-${u.id}`} name="role_key" aria-label={`Role for ${u.name ?? u.email}`} defaultValue={u.role_key ?? ""} style={{ width: "12rem" }}>
                          {staffRoles.map((r) => (
                            <option key={r.key} value={r.key}>
                              {r.label}
                            </option>
                          ))}
                        </select>
                        <Submit primary={false}>Save</Submit>
                      </form>
                    ) : (
                      (roles.find((r) => r.key === u.role_key)?.label ?? "None")
                    )}
                  </td>
                  <td>{u.last_seen_at ? day(u.last_seen_at) : <span className="adm-muted">Never</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="adm-card flush">
        <div style={{ padding: "0.75rem 0.75rem 0.25rem" }}>
          <h2>Roles</h2>
          <p className="adm-sub">Six fixed types set the ceiling. A department role only trims it. Departments are from the volunteer handbook.</p>
        </div>
        <div className="adm-scroll" tabIndex={0}>
          <table className="adm-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Type</th>
                <th>Department</th>
                <th>Can do</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r.key} {...anchor("role", r.key, r.label)}>
                  <td>
                    <strong>{r.label}</strong>
                  </td>
                  <td>{ROLE_LABELS[r.type] ?? r.type}</td>
                  <td>{r.department}</td>
                  <td>
                    {r.allow
                      ? Object.entries(r.allow)
                          .map(([m, v]) => `${m}: ${v.join(", ")}`)
                          .join(" | ")
                      : `Everything the ${ROLE_LABELS[r.type] ?? r.type} type allows`}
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
