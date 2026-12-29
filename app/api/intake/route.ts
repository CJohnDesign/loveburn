import { createHash } from "node:crypto";
import { type NextRequest } from "next/server";
import { one, TENANT } from "@/lib/yea/db";
import { LIVE } from "@/lib/live";
import { CONSENT_NEWS, findKind, KIND_LABELS, topicDepartment, validate } from "@/lib/intake";

/** Most submissions one network can make in ten minutes. Loose enough for a camp on one wifi. */
const MAX_RECENT = 12;

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

/**
 * A public form submission. One statement writes the person, the intake run, the request or application and any
 * consent, so a failure leaves nothing half-saved. Nothing is emailed and nothing leaves this database.
 */
export async function POST(req: NextRequest) {
  // The intake forms are the phase 2 demo. On the real site they are off until the org turns them on.
  if (LIVE) return json({ ok: false, message: "Not found." }, 404);
  const body = (await req.json().catch(() => null)) as { kind?: string; values?: Record<string, unknown>; website?: string; path?: string } | null;
  const kind = findKind(String(body?.kind ?? ""));
  if (!body || !kind) return json({ ok: false, message: "Unknown form." }, 400);
  // The hidden field is only ever filled by a script. Answer as if it worked.
  if (body.website) return json({ ok: true, ref: "" });

  const { values, errors, ok } = validate(kind, body.values ?? {});
  if (!ok) return json({ ok: false, errors, message: "Check the marked fields." }, 422);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const ipHash = createHash("sha256").update(`${TENANT}:${ip}`).digest("hex");
  const recent = await one<{ n: number }>("select count(*)::int as n from intake_runs where ip_hash = $1 and created_at > now() - interval '10 minutes'", [ipHash]);
  if ((recent?.n ?? 0) >= MAX_RECENT) return json({ ok: false, message: "Too many tries from this network. Try again in a few minutes." }, 429);

  const email = String(values.email);
  const name = String(values.name ?? "") || email.split("@")[0];
  const wantsNews = kind.slug === "newsletter" || values.newsletter === true;
  const tags = [...kind.tags, ...(wantsNews ? ["newsletter"] : []), ...(values.first_burn === "Yes" ? ["first_timer"] : [])];
  const department = kind.slug === "contact" ? topicDepartment(String(values.topic)) : kind.department;
  const title =
    kind.key === "theme_camp" ? String(values.camp_name) : kind.key === "art_grant" ? String(values.project) : kind.key === "question" ? `${values.topic}: question from ${name}` : `${KIND_LABELS[kind.key]} from ${name}`;
  const text = String(values.message ?? values.about ?? values.offering ?? values.description ?? "") || null;
  const source = { path: String(body.path ?? "").slice(0, 200), referrer: (req.headers.get("referer") ?? "").slice(0, 300) };

  const row = await one<{ run_id: number }>(
    `with t as (select id from tenants where slug = $1),
     p as (
       insert into people (tenant_id, name, email, phone, tags, consent)
       select t.id, $2, $3, $4, $5::text[], case when $6 then jsonb_build_object('email', true) else '{}'::jsonb end from t
       on conflict (tenant_id, lower(email)) where email is not null and deleted_at is null
       do update set tags = (select array(select distinct unnest(people.tags || excluded.tags))),
                     consent = people.consent || excluded.consent,
                     phone = coalesce(excluded.phone, people.phone),
                     updated_at = now()
       returning id, tenant_id
     ),
     r as (
       insert into intake_runs (tenant_id, kind, person_id, answers, source, ip_hash, finished_at)
       select p.tenant_id, $7, p.id, $8::jsonb, $9::jsonb, $10, now() from p returning id, tenant_id, person_id
     ),
     l as (
       insert into leads (tenant_id, kind, person_id, intake_run_id, subject, body, department)
       select r.tenant_id, $7, r.person_id, r.id, $11, $12, $13 from r where $14 = 'lead' returning id
     ),
     a as (
       insert into applications (tenant_id, kind, person_id, intake_run_id, title, summary, ask_cents, department)
       select r.tenant_id, $7, r.person_id, r.id, $11, $12, $15::int, $13 from r where $14 = 'application' returning id
     ),
     c as (
       insert into consents (tenant_id, person_id, run_id, channel, text, granted)
       select r.tenant_id, r.person_id, r.id, 'email', $16, true from r where $6 returning id
     )
     select r.id as run_id from r`,
    [
      TENANT,
      name.slice(0, 120),
      email,
      values.phone ? String(values.phone) : null,
      tags,
      wantsNews,
      kind.key,
      JSON.stringify(values),
      JSON.stringify(source),
      ipHash,
      title.slice(0, 200),
      text,
      department,
      kind.lands,
      kind.key === "art_grant" ? Number(values.amount) * 100 : null,
      kind.slug === "newsletter" ? "Signed up on the newsletter form." : CONSENT_NEWS,
    ],
  );
  if (!row) return json({ ok: false, message: "That did not save. Try again in a moment." }, 500);
  return json({ ok: true, ref: `LB-${row.run_id}` });
}
