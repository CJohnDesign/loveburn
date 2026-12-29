import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { requireUser, type User } from "./auth";
import { q, TENANT } from "./db";
import { findGrant, inScope, type Grant, type Rec, type Verb } from "./grants";

export type { Verb } from "./grants";

const loadGrants = cache(() => q<Grant>("select role, module, verb, scope, gated from role_grants"));
const loadModules = cache(async () => (await q<{ enabled_modules: string[] }>("select enabled_modules from tenants where slug = $1", [TENANT]))[0]?.enabled_modules ?? []);

type Who = Pick<User, "id" | "role" | "allow">;

/**
 * The one permission check. The nav, the page guards, every server action and every agent tool go through here.
 * The user's type is the ceiling (role_grants). A named department role only trims it (roles.allow), never adds.
 */
export async function can(user: Who, module: string, verb: Verb, record?: Rec): Promise<boolean> {
  const [grants, enabled] = await Promise.all([loadGrants(), loadModules()]);
  if (!enabled.includes(module)) return false;
  const grant = findGrant(grants, user.role, module, verb);
  if (!grant || !inScope(grant, user.id, record)) return false;
  if (user.allow && !(user.allow[module] ?? []).includes(verb)) return false;
  return true;
}

/** The signed-in user, if they may do this. Otherwise a plain no-access page. */
export async function requireCan(module: string, verb: Verb): Promise<User> {
  const user = await requireUser();
  if (!(await can(user, module, verb))) redirect(`/admin/no-access?module=${encodeURIComponent(module)}`);
  return user;
}

/** Module keys this user can see, for the nav. */
export async function visibleModules(user: Who, keys: string[]): Promise<string[]> {
  const allowed = await Promise.all(keys.map((k) => can(user, k, "view")));
  return keys.filter((_, i) => allowed[i]);
}
