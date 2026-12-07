// Screenshots of the admin and the forms from the live preview, into docs/screenshots/lb3/.
//   node scripts/shots-lb3.mjs "$(node scripts/admin-link.mjs)"
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";

const STATE = join(tmpdir(), "lb3-state.json");

const link = process.argv[2];
const base = new URL(link).origin;
const out = new URL("../docs/screenshots/lb3/", import.meta.url).pathname;
const browser = await chromium.launch();
for (const [tag, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: tag === "mobile" ? 2 : 1 });
  const p = await ctx.newPage();
  for (const [name, path] of [["start", "/start"], ["form-volunteer", "/start/volunteer"], ["login", "/admin/login"]]) {
    await p.goto(base + path);
    await p.screenshot({ path: `${out}${name}-${tag}.jpg`, quality: 80, fullPage: true });
  }
  if (tag === "desktop") {
    await p.goto(link);
    await Promise.all([p.waitForURL(/\/admin$/), p.click('[data-test="consume"]')]);
    await ctx.storageState({ path: STATE });
  } else {
    await ctx.addCookies(JSON.parse((await import("node:fs")).readFileSync(STATE, "utf8")).cookies);
  }
  for (const [name, path] of [["admin-home", "/admin"], ["admin-requests", "/admin/requests?stage=all"], ["admin-request", "/admin/requests/1"], ["admin-applications", "/admin/applications"], ["admin-people", "/admin/people"], ["admin-site", "/admin/pages"], ["admin-team", "/admin/team"], ["admin-agents", "/admin/agents"], ["admin-log", "/admin/log"]]) {
    await p.goto(base + path);
    await p.screenshot({ path: `${out}${name}-${tag}.jpg`, quality: 80, fullPage: tag === "mobile" ? false : true });
  }
  if (tag === "desktop") {
    await p.goto(base + "/admin/requests");
    await p.click(".chat-fab");
    await p.screenshot({ path: `${out}admin-chat-off-${tag}.jpg`, quality: 80 });
  }
  await ctx.close();
}
await browser.close();
(await import("node:fs")).rmSync(STATE, { force: true });
