import { agentState } from "@/lib/yea/agent";
import { requireCan } from "@/lib/yea/can";
import { q } from "@/lib/yea/db";
import { AGENT_FIRST_JOB } from "@/lib/yea/modules";

export const metadata = { title: "Agents" };

export default async function Agents() {
  await requireCan("agents", "view");
  const grants = await q<{ module: string; verb: string; gated: boolean }>("select module, verb, gated from role_grants where role = 'agent' order by module, verb");
  const agent = agentState();
  const mods = [...new Set(grants.map((g) => g.module))];
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Agents</h1>
          <p className="adm-sub">One agent, in the chat panel on every admin page.</p>
        </div>
        <span className={`adm-pill ${agent.on ? "s-live" : "s-needs_review"}`}>{agent.on ? "On" : "Switched off"}</span>
      </div>
      {!agent.on && (
        <section className="adm-card">
          <h2>Why it is off</h2>
          <p style={{ margin: 0 }}>{agent.reason}</p>
        </section>
      )}
      <section className="adm-card">
        <h2>Its first job</h2>
        <p style={{ margin: 0 }}>{AGENT_FIRST_JOB}</p>
      </section>
      <section className="adm-card flush">
        <div style={{ padding: "0.75rem 0.75rem 0.25rem" }}>
          <h2>What it may do</h2>
          <p className="adm-sub">It never approves and never configures. Anything marked waits for a person.</p>
        </div>
        <table className="adm-table">
          <thead>
            <tr>
              <th>Module</th>
              <th>On its own</th>
              <th>Waits for a person</th>
            </tr>
          </thead>
          <tbody>
            {mods.map((m) => (
              <tr key={m}>
                <td>
                  <strong>{m}</strong>
                </td>
                <td>{grants.filter((g) => g.module === m && !g.gated).map((g) => g.verb).join(", ")}</td>
                <td>{grants.filter((g) => g.module === m && g.gated).map((g) => g.verb).join(", ") || <span className="adm-muted">Nothing</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
