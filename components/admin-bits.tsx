import { Submit } from "@/components/admin-ui";
import { addNote } from "@/app/admin/actions";
import { when } from "@/lib/yea/format";

export function Pill({ stage, children }: { stage: string; children: React.ReactNode }) {
  return <span className={`adm-pill s-${stage}`}>{children}</span>;
}

export const Demo = ({ on }: { on: boolean }) => (on ? <span className="adm-pill demo">Demo</span> : <span className="adm-pill">From a form</span>);

export function Saved({ on }: { on: boolean }) {
  return on ? (
    <span className="adm-saved" role="status">
      Saved
    </span>
  ) : null;
}

export function Answers({ answers }: { answers: Record<string, unknown> | null }) {
  const rows = Object.entries(answers ?? {}).filter(([, v]) => v !== "" && v != null);
  if (!rows.length) return <p className="adm-muted">No form answers. This record was added by hand or by the seed.</p>;
  return (
    <dl className="adm-dl">
      {rows.map(([k, v]) => (
        <div key={k} style={{ display: "contents" }}>
          <dt>{k.replace(/_/g, " ")}</dt>
          <dd>{typeof v === "boolean" ? (v ? "Yes" : "No") : String(v)}</dd>
        </div>
      ))}
    </dl>
  );
}

export type Note = { id: number; body: string; created_at: string; author: string | null };

export function Notes({ kind, id, notes, canEdit }: { kind: "lead" | "application" | "person"; id: number; notes: Note[]; canEdit: boolean }) {
  return (
    <section className="adm-card">
      <h2>Notes</h2>
      {notes.length === 0 && <p className="adm-muted">No notes yet.</p>}
      {notes.map((n) => (
        <div key={n.id} className="adm-note-item">
          <div style={{ whiteSpace: "pre-wrap" }}>{n.body}</div>
          <div className="adm-muted">
            {n.author ?? "Someone"}, {when(n.created_at)}
          </div>
        </div>
      ))}
      {canEdit && (
        <form action={addNote} className="adm-form" style={{ marginTop: "0.75rem" }}>
          <input type="hidden" name="kind" value={kind} />
          <input type="hidden" name="id" value={id} />
          <label htmlFor="note-body">Add a note</label>
          <textarea id="note-body" name="body" rows={3} required />
          <div>
            <Submit>Add note</Submit>
          </div>
        </form>
      )}
    </section>
  );
}
