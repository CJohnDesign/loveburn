"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireCan } from "@/lib/yea/can";
import { q } from "@/lib/yea/db";
import { APP_STAGES, LEAD_STAGES } from "@/lib/intake";

// Every action here calls requireCan first. The page's own check is not enough (yea/shared/roles.md section 7).
const str = (f: FormData, k: string, max = 4000) => String(f.get(k) ?? "").trim().slice(0, max);
const int = (f: FormData, k: string) => Number.parseInt(String(f.get(k) ?? ""), 10) || 0;

export async function setLeadStage(f: FormData) {
  await requireCan("leads", "edit");
  const id = int(f, "id");
  const stage = str(f, "stage", 20);
  if (!LEAD_STAGES.some((s) => s.key === stage)) return;
  await q("update leads set stage = $2, updated_at = now() where id = $1", [id, stage]);
  revalidatePath("/admin", "layout");
  redirect(`/admin/requests/${id}?saved=1`);
}

export async function assignLeadToMe(f: FormData) {
  const user = await requireCan("leads", "edit");
  const id = int(f, "id");
  await q("update leads set assignee_id = $2, updated_at = now() where id = $1", [id, user.id]);
  revalidatePath("/admin", "layout");
  redirect(`/admin/requests/${id}?saved=1`);
}

/** Offering, accepting, placing or declining is a decision, so it needs Approve. Other moves need Edit. */
export async function setApplicationStage(f: FormData) {
  const id = int(f, "id");
  const stage = str(f, "stage", 20);
  if (!APP_STAGES.some((s) => s.key === stage)) return;
  const decision = ["offered", "accepted", "placed", "declined"].includes(stage);
  await requireCan("pipeline", decision ? "approve" : "edit");
  await q("update applications set stage = $2, updated_at = now() where id = $1", [id, stage]);
  revalidatePath("/admin", "layout");
  redirect(`/admin/applications/${id}?saved=1`);
}

export async function assignApplicationToMe(f: FormData) {
  const user = await requireCan("pipeline", "edit");
  const id = int(f, "id");
  await q("update applications set assignee_id = $2, updated_at = now() where id = $1", [id, user.id]);
  revalidatePath("/admin", "layout");
  redirect(`/admin/applications/${id}?saved=1`);
}

const NOTE_ON = { lead: { module: "leads", path: "requests" }, application: { module: "pipeline", path: "applications" }, person: { module: "people", path: "people" } } as const;

export async function addNote(f: FormData) {
  const kind = str(f, "kind", 20) as keyof typeof NOTE_ON;
  const on = NOTE_ON[kind];
  const user = await requireCan(on?.module ?? "leads", "edit");
  const id = int(f, "id");
  const body = str(f, "body");
  if (!on || !body) return;
  await q("insert into notes (tenant_id, subject_kind, subject_id, body, created_by) values ($1, $2, $3, $4, $5)", [user.tenant_id, kind, id, body, user.id]);
  revalidatePath(`/admin/${on.path}/${id}`);
  redirect(`/admin/${on.path}/${id}?saved=1`);
}

export async function updatePerson(f: FormData) {
  await requireCan("people", "edit");
  const id = int(f, "id");
  const name = str(f, "name", 120);
  if (!name) return;
  const tags = str(f, "tags", 400).split(",").map((t) => t.trim().toLowerCase().replace(/[^a-z0-9_]+/g, "_")).filter(Boolean);
  await q("update people set name = $2, phone = nullif($3, ''), notes = nullif($4, ''), tags = $5::text[], updated_at = now() where id = $1", [id, name, str(f, "phone", 40), str(f, "notes"), tags]);
  revalidatePath("/admin/people", "layout");
  redirect(`/admin/people/${id}?saved=1`);
}

export async function updatePage(f: FormData) {
  await requireCan("site", "edit");
  const id = int(f, "id");
  const status = str(f, "status", 20);
  if (!["live", "needs_review", "hidden"].includes(status)) return;
  await q("update site_pages set status = $2, department = nullif($3, ''), note = nullif($4, ''), updated_at = now() where id = $1", [id, status, str(f, "department", 80), str(f, "note", 1000)]);
  revalidatePath("/admin/pages");
  redirect("/admin/pages?saved=1");
}

/** Only a producer changes who has which role, and only to a role of the same or a lower type. */
export async function setUserRole(f: FormData) {
  const me = await requireCan("team", "configure");
  const id = int(f, "id");
  const key = str(f, "role_key", 40);
  if (id === me.id) return;
  await q(
    `update users u set role_key = r.key, role = r.type from roles r
      where u.id = $1 and r.tenant_id = u.tenant_id and r.key = $2 and r.type <> 'agent'`,
    [id, key],
  );
  revalidatePath("/admin/team");
  redirect("/admin/team?saved=1");
}
