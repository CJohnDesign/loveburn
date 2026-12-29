// End to end, in a real browser: the public forms save, the admin is behind sign-in, the records show up,
// roles trim what a person can do, and the log names who changed what.
//   node scripts/e2e.mjs                         against the live preview
//   node scripts/e2e.mjs http://localhost:3000   against a local server
// Needs .env.local (owner login) to make sign-in links and to clean up. Everything it writes is ZZTEST and is
// removed at the end. It sends nothing to anyone.
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { chromium } from "playwright";

const BASE = (process.argv[2] || "https://loveburn.vercel.app").replace(/\/$/, "");
const run = Date.now().toString(36);
const email = `zztest-${run}@loveburn.example`;
const name = `ZZTEST ${run}`;
const here = import.meta.dirname;
const script = (file, ...args) => execFileSync("node", [join(here, file), ...args], { env: { ...process.env, APP_ORIGIN: BASE }, encoding: "utf8" }).trim();

let failed = 0;
const ok = (what, pass, detail = "") => {
  console.log(`${pass ? "PASS" : "FAIL"}  ${what}${!pass && detail ? `: ${detail}` : ""}`);
  if (!pass) failed++;
};

const browser = await chromium.launch();
const visitor = await browser.newContext();
const page = await visitor.newPage();

const forms = {
  volunteer: { name, email, department: "Greeters", first_burn: "Yes", about: "ZZTEST e2e", newsletter: true },
  "theme-camp": { name, email, camp_name: `ZZTEST Camp ${run}`, headcount: "12", offering: "ZZTEST e2e" },
  "art-grant": { name, email, project: `ZZTEST Piece ${run}`, description: "ZZTEST e2e", amount: "1500", fire: "No" },
  newsletter: { email, name },
  contact: { name, email, topic: "Tickets", message: `ZZTEST question ${run}` },
};

// 1. An empty form is refused and says why.
await page.goto(`${BASE}/start/contact`);
await page.click("form[data-intake] button[type=submit]");
await page.waitForSelector(".field-err");
ok("empty contact form is refused with field errors", (await page.locator(".field-err").count()) >= 4);

// 2. Each form saves.
for (const [slug, values] of Object.entries(forms)) {
  await page.goto(`${BASE}/start/${slug}`);
  for (const [k, v] of Object.entries(values)) {
    const el = page.locator(`form[data-intake] [name="${k}"]`);
    if (v === true) await el.check();
    else if ((await el.evaluate((n) => n.tagName)) === "SELECT") await el.selectOption(v);
    else await el.fill(v);
  }
  await page.click("form[data-intake] button[type=submit]");
  const done = await page.waitForSelector(`[data-intake-done="${slug}"]`, { timeout: 15000 }).catch(() => null);
  ok(`form ${slug} saves`, !!done && /Reference LB-\d+/.test(await done.innerText()));
}

// 3. The forms on the content pages are the same live forms.
await page.goto(`${BASE}/contact`);
ok("the /contact page carries the live form", (await page.locator('form[data-intake="contact"]').count()) === 1);

// 4. The admin is behind sign-in.
await page.goto(`${BASE}/admin`);
ok("signed out, /admin lands on sign-in", page.url().endsWith("/admin/login"));
await page.goto(`${BASE}/admin/requests`);
ok("signed out, /admin/requests lands on sign-in", page.url().endsWith("/admin/login"));
const chat = await page.request.post(`${BASE}/api/chat`, { data: { text: "hi" } });
ok("signed out, the chat route answers 401", chat.status() === 401);
const bad = await page.request.post(`${BASE}/auth/consume`, { form: { t: "not-a-real-token" }, maxRedirects: 0 });
ok("a made-up sign-in link is refused", bad.status() === 303 && (bad.headers().location ?? "").includes("error=expired"));

async function signIn(who) {
  const ctx = await browser.newContext();
  const p = await ctx.newPage();
  const link = script("admin-link.mjs", who);
  await p.goto(link);
  await Promise.all([p.waitForURL((u) => !u.pathname.startsWith("/auth/")), p.click('[data-test="consume"]')]);
  return { ctx, p, link };
}

// 5. A producer sees everything the forms sent.
const boss = await signIn("demo.producer@loveburn.example");
const a = boss.p;
ok("producer lands on /admin", new URL(a.url()).pathname === "/admin");
ok("left nav has every built module", (await a.locator(".adm-nav a").allInnerTexts()).join("|").replace(/\n\d+/g, "").includes("Home|Requests|Burners|Applications|Site|Leads and crew|Agents|Log"));
const again = await a.request.post(`${BASE}/auth/consume`, { form: { t: new URL(boss.link).searchParams.get("t") }, maxRedirects: 0 });
ok("a sign-in link works once", (again.headers().location ?? "").includes("error=expired"));

await a.goto(`${BASE}/admin/requests`);
const reqText = await a.locator(".adm-table").innerText();
ok("the question shows in Requests", reqText.includes(`Tickets: question from ${name}`));
ok("the volunteer signup shows in Requests", reqText.includes(`Volunteer signup from ${name}`));
await a.goto(`${BASE}/admin/applications`);
const appText = await a.locator(".adm-table").innerText();
ok("the theme camp shows in Applications", appText.includes(`ZZTEST Camp ${run}`));
ok("the art grant shows in Applications with its ask", appText.includes(`ZZTEST Piece ${run}`) && appText.includes("$1,500"));
await a.goto(`${BASE}/admin/people?q=${encodeURIComponent(email)}`);
const peopleText = await a.locator(".adm-table").innerText();
ok("one person record for five forms, tagged", (await a.locator(".adm-table tbody tr").count()) === 1 && ["Volunteer", "Camp organizer", "Artist", "Newsletter", "First timer"].every((t) => peopleText.includes(t)));

// 6. Work a request: move it, note it, and find both in the log under the producer's name.
await a.goto(`${BASE}/admin/requests`);
await a.click(`a.row:has-text("Tickets: question from ${name}")`);
await a.waitForURL(/\/admin\/requests\/\d+$/);
ok("the request shows the message they sent", (await a.locator(".adm-main").innerText()).includes(`ZZTEST question ${run}`));
await a.selectOption("#stage", "answered");
await a.click('button:has-text("Save stage")');
await a.waitForURL(/saved=1/);
ok("stage change saves and says so", (await a.locator(".adm-head .adm-pill").first().innerText()) === "Answered" && (await a.locator(".adm-saved").count()) === 1);
await a.fill("#note-body", `ZZTEST note ${run}`);
await a.click('button:has-text("Add note")');
await a.waitForSelector(`.adm-note-item:has-text("ZZTEST note ${run}")`);
ok("a note saves under the producer's name", (await a.locator(".adm-note-item").last().innerText()).includes("DEMO Producer"));
await a.goto(`${BASE}/admin/log`);
const logText = await a.locator(".adm-table").innerText();
ok("the log names the producer for the stage change", /DEMO Producer \(person\)\s+update\s+leads \d+\s+stage/.test(logText));
ok("the log shows the public form as anonymous", logText.includes("public form, no session (anonymous)"));

// 7. The chat panel is there and says why it is off.
await a.click(".chat-fab");
ok("chat panel opens and says it is switched off", (await a.locator(".chat-panel").innerText()).includes("switched off"));
await a.keyboard.press("Escape");
ok("Esc closes the chat", (await a.locator(".chat-panel").count()) === 0);

// 8. A viewer can read and cannot change. A department lead cannot approve outside their lane.
const viewer = await signIn("demo.viewer@loveburn.example");
const v = viewer.p;
ok("viewer's nav has no Team, Agents or Log", !/Leads and crew|Agents|Log/.test((await v.locator(".adm-nav").innerText())));
await v.goto(`${BASE}/admin/requests`);
await v.click("a.row >> nth=0");
await v.waitForURL(/\/admin\/requests\/\d+/);
ok("viewer sees a request with no stage form", (await v.locator("#stage").count()) === 0);
await v.goto(`${BASE}/admin/team`);
ok("viewer is turned away from Team", v.url().includes("/admin/no-access"));

const art = await signIn("demo.art@loveburn.example");
await art.p.goto(`${BASE}/admin/team`);
ok("art lead is turned away from Team", art.p.url().includes("/admin/no-access"));
await art.p.goto(`${BASE}/admin/applications`);
ok("art lead can open Applications", (await art.p.locator(".adm-board").count()) === 1);

// 9. A burner has no admin, only My burn, with their own records.
const burner = await signIn("demo.sunny@loveburn.example");
const b = burner.p;
ok("burner lands on /my", new URL(b.url()).pathname === "/my");
const mine = await b.locator(".adm-main").innerText();
ok("My burn shows their own signup and nobody else's", mine.includes("DEMO Sunny Seed") && !mine.includes("Marlo") && !mine.includes("ZZTEST"));
await b.goto(`${BASE}/admin/requests`);
ok("burner is sent away from the admin", new URL(b.url()).pathname === "/my");

// 10. Sign out ends the session.
await a.goto(`${BASE}/admin`);
await a.click(".adm-me summary");
await Promise.all([a.waitForURL(/\/admin\/login/), a.click('.adm-me-menu button:has-text("Sign out")')]);
await a.goto(`${BASE}/admin`);
ok("after sign out, /admin lands on sign-in", a.url().endsWith("/admin/login"));

// 11. Public pages still say they are a concept and are not indexed.
await page.goto(`${BASE}/start`);
ok("public pages are noindex", ((await page.locator('meta[name="robots"]').getAttribute("content")) ?? "").includes("noindex"));

await browser.close();
console.log(script("test-clean.mjs"));
console.log(failed ? `\n${failed} failed.` : "\nAll checks passed.");
process.exit(failed ? 1 : 0);
