/** The permission check itself, with no database or framework in it, so it can be tested on its own. */

export const VERBS = ["view", "create", "edit", "approve", "send", "delete", "export", "configure"] as const;
export type Verb = (typeof VERBS)[number];

export type Grant = { role: string; module: string; verb: string; scope: "all" | "own"; gated: boolean };
export type Rec = { owner_id?: number | null; created_by?: number | null; user_id?: number | null };

/** The grant that lets this role use this verb on this module, or null. Exact rows win over the owner's wildcard. */
export function findGrant(grants: Grant[], role: string, module: string, verb: Verb): Grant | null {
  const mine = grants.filter((g) => g.role === role);
  return (
    mine.find((g) => g.module === module && g.verb === verb) ??
    mine.find((g) => (g.module === "*" || g.module === module) && (g.verb === "*" || g.verb === verb)) ??
    null
  );
}

/** "own" scope only passes on a record this user owns, created or belongs to. No record, no check to fail. */
export function inScope(grant: Grant, userId: number, record?: Rec): boolean {
  if (grant.scope === "all" || !record) return true;
  return record.owner_id === userId || record.created_by === userId || record.user_id === userId;
}

/** Agents never approve and never configure, whatever a grant row says. A gated verb waits for a person. */
export function agentAllowed(grants: Grant[], module: string, verb: Verb): boolean {
  if (verb === "approve" || verb === "configure") return false;
  const g = findGrant(grants, "agent", module, verb);
  return !!g && !g.gated;
}

/**
 * True when this role already holds every one of these, across all records, with nothing waiting on a person. An agent
 * on a fixed token reads the same rows for everyone, so only a role that could read them all anyway gets to ask it.
 */
export function roleCovers(grants: Grant[], role: string, needs: { module: string; verb: Verb }[]): boolean {
  return needs.every((n) => {
    const g = findGrant(grants, role, n.module, n.verb);
    return !!g && g.scope === "all" && !g.gated;
  });
}
