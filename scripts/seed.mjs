// Seeds the concept with clearly fake records. Every name starts with DEMO and every address ends in .example.
// No real person is in here. Safe to re-run: it skips what already exists.
//   node scripts/seed.mjs
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pool, tenant } from "./_db.mjs";

const t = await tenant();
const one = async (sql, params) => (await pool.query(sql, params)).rows[0];

const users = [
  ["demo.producer@loveburn.example", "DEMO Producer", "owner", "producer"],
  ["demo.art@loveburn.example", "DEMO Art Lead", "admin", "art_lead"],
  ["demo.placement@loveburn.example", "DEMO Placement Lead", "admin", "placement_lead"],
  ["demo.volunteers@loveburn.example", "DEMO Volunteer HQ Lead", "admin", "volunteer_lead"],
  ["demo.crew@loveburn.example", "DEMO Crew Member", "staff", "crew"],
  ["demo.viewer@loveburn.example", "DEMO Viewer", "staff", "viewer"],
  ["demo.burner@loveburn.example", "DEMO Burner", "customer", "burner"],
];
for (const [email, name, role, key] of users) {
  await pool.query(
    `insert into users (tenant_id, email, name, role, role_key, is_demo) values ($1, $2, $3, $4, $5, true)
     on conflict (tenant_id, lower(email)) do nothing`,
    [t.id, email, name, role, key],
  );
}

const sitemap = JSON.parse(readFileSync(join(import.meta.dirname, "..", "lib", "sitemap.json"), "utf8"));
for (const p of sitemap.pages) {
  await pool.query(`insert into site_pages (tenant_id, path, title, group_key) values ($1, $2, $3, $4) on conflict (tenant_id, path) do nothing`, [t.id, p.path, p.title, p.group]);
}
for (const k of ["volunteer", "theme-camp", "art-grant", "newsletter", "contact"]) {
  await pool.query(`insert into site_pages (tenant_id, path, title, group_key, note) values ($1, $2, $3, 'forms', 'Intake form, added in LB-3') on conflict (tenant_id, path) do nothing`, [t.id, `/start/${k}`, `Form: ${k.replace("-", " ")}`]);
}

const { rows: [{ n }] } = await pool.query("select count(*)::int as n from people where is_demo");
if (n > 0) {
  console.log(`Demo records already there (${n} people). Users and pages checked.`);
  await pool.end();
  process.exit(0);
}

const person = (name, slug, tags, consent = false) =>
  one(`insert into people (tenant_id, name, email, tags, consent, is_demo) values ($1, $2, $3, $4, $5, true) returning id`, [t.id, `DEMO ${name}`, `demo.${slug}@loveburn.example`, tags, consent ? { email: true } : {}]);
const run = (kind, personId, answers, daysAgo) =>
  one(`insert into intake_runs (tenant_id, kind, person_id, answers, source, is_demo, created_at, finished_at) values ($1, $2, $3, $4, '{"path":"seed"}', true, now() - make_interval(days => $5), now() - make_interval(days => $5)) returning id`, [t.id, kind, personId, answers, daysAgo]);

const leads = [
  ["Sunny Seed", "sunny", ["volunteer", "first_timer"], "volunteer_interest", "new", "Volunteer signup from DEMO Sunny Seed", "Volunteer Headquarters", { department: "Greeters", first_burn: "Yes", about: "DEMO text. Free Thursday and Friday." }, 1],
  ["Marlo Sample", "marlo", ["volunteer"], "volunteer_interest", "answered", "Volunteer signup from DEMO Marlo Sample", "Volunteer Headquarters", { department: "Rangers", first_burn: "No", about: "DEMO text. Has worked a gate shift before." }, 4],
  ["Pat Placeholder", "pat", [], "question", "new", "Tickets: question from DEMO Pat Placeholder", "Ticketing", { topic: "Tickets", message: "DEMO question. Can I change the name on a ticket?" }, 0],
  ["Robin Mock", "robin", [], "question", "waiting", "Art cars and vehicles: question from DEMO Robin Mock", "DMV", { topic: "Art cars and vehicles", message: "DEMO question. Where do I register an art car?" }, 3],
  ["Jo Fixture", "jo", ["volunteer"], "volunteer_interest", "done", "Volunteer signup from DEMO Jo Fixture", "Volunteer Headquarters", { department: "LNT", first_burn: "No" }, 9],
  ["Casey Dummy", "casey", [], "question", "new", "Theme camps and placement: question from DEMO Casey Dummy", "Placement & Gate", { topic: "Theme camps and placement", message: "DEMO question. How big can a camp footprint be?" }, 2],
];
for (const [name, slug, tags, kind, stage, subject, dept, answers, days] of leads) {
  const p = await person(name, slug, tags);
  const r = await run(kind, p.id, { name: `DEMO ${name}`, email: `demo.${slug}@loveburn.example`, ...answers }, days);
  await pool.query(
    `insert into leads (tenant_id, kind, stage, person_id, intake_run_id, subject, body, department, is_demo, created_at) values ($1, $2, $3, $4, $5, $6, $7, $8, true, now() - make_interval(days => $9))`,
    [t.id, kind, stage, p.id, r.id, subject, answers.message ?? answers.about ?? null, dept, days],
  );
}

const apps = [
  ["Avery Example", "avery", ["camp_organizer"], "theme_camp", "submitted", "DEMO Camp Placeholder", "Placement & Gate", null, { camp_name: "DEMO Camp Placeholder", headcount: 24, returning: "No", offering: "DEMO text. A shade lounge with morning tea." }, 1],
  ["Sky Sample", "sky", ["camp_organizer"], "theme_camp", "in_review", "DEMO Camp Lorem", "Placement & Gate", null, { camp_name: "DEMO Camp Lorem", headcount: 60, returning: "Yes", offering: "DEMO text. A dance floor and a pancake breakfast.", needs: "DEMO text. Sound camp, generator power." }, 5],
  ["Quinn Test", "quinn", ["camp_organizer"], "theme_camp", "placed", "DEMO Camp Fixture", "Placement & Gate", null, { camp_name: "DEMO Camp Fixture", headcount: 12, returning: "Yes", offering: "DEMO text. Bike repair." }, 14],
  ["River Mock", "river", ["artist"], "art_grant", "submitted", "DEMO Lantern Field", "Art (HeARTery)", 180000, { project: "DEMO Lantern Field", description: "DEMO text. Forty paper lanterns on poles that glow at night.", amount: 1800, fire: "No" }, 2],
  ["Indigo Dummy", "indigo", ["artist"], "art_grant", "offered", "DEMO Mirror Tent", "Art (HeARTery)", 320000, { project: "DEMO Mirror Tent", description: "DEMO text. A walk-in tent lined with mirror panels.", amount: 3200, fire: "No" }, 8],
  ["Ember Placeholder", "ember", ["artist"], "art_grant", "declined", "DEMO Flame Arch", "Art (HeARTery)", 900000, { project: "DEMO Flame Arch", description: "DEMO text. A steel arch with a propane flame effect.", amount: 9000, fire: "Yes" }, 12],
];
for (const [name, slug, tags, kind, stage, title, dept, ask, answers, days] of apps) {
  const p = await person(name, slug, tags);
  const r = await run(kind, p.id, { name: `DEMO ${name}`, email: `demo.${slug}@loveburn.example`, ...answers }, days);
  await pool.query(
    `insert into applications (tenant_id, kind, stage, title, person_id, intake_run_id, summary, ask_cents, department, is_demo, created_at) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, true, now() - make_interval(days => $10))`,
    [t.id, kind, stage, title, p.id, r.id, answers.offering ?? answers.description, ask, dept, days],
  );
}
for (const [name, slug] of [["News Reader", "news1"], ["List Member", "news2"]]) {
  const p = await person(name, slug, ["newsletter"], true);
  await run("newsletter", p.id, { email: `demo.${slug}@loveburn.example` }, 6);
}
// The burner who can sign in to My burn owns one demo person record.
await pool.query(`update people set user_id = (select id from users where email = 'demo.burner@loveburn.example') where email = 'demo.sunny@loveburn.example'`);
await pool.query(`update users set email = 'demo.sunny@loveburn.example', name = 'DEMO Sunny Seed' where email = 'demo.burner@loveburn.example'`);

console.log("Seeded: 7 users, site pages, 14 people, 6 requests, 6 applications. All marked DEMO.");
await pool.end();
