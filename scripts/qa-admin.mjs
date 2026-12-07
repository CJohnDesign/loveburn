// LB-4 admin walk: signs in with a one-time link, opens every admin screen at desktop and phone width,
// checks errors, side scroll and axe, and saves a screenshot of each.
//   node scripts/qa-admin.mjs "$(node scripts/admin-link.mjs)"
import { chromium } from 'playwright';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const link = process.argv[2]; const base = new URL(link).origin;
const OUT = 'docs/screenshots/lb4'; fs.mkdirSync(OUT, { recursive: true });
const npx = path.join(os.homedir(), '.npm/_npx');
const axeFile = fs.readdirSync(npx).map(d => path.join(npx, d, 'node_modules/axe-core/axe.min.js')).find(f => fs.existsSync(f));
const axeSrc = fs.readFileSync(axeFile, 'utf8');
const SCREENS = ['/admin', '/admin/requests', '/admin/applications', '/admin/people', '/admin/pages', '/admin/team', '/admin/log', '/admin/agents', '/my'];
const b = await chromium.launch(); let cookies;
for (const [tag, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport: vp }); const p = await ctx.newPage();
  if (!cookies) { await p.goto(link); await Promise.all([p.waitForURL(/\/admin$/), p.click('[data-test="consume"]')]); cookies = (await ctx.storageState()).cookies; } else await ctx.addCookies(cookies);
  let errs = []; p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 160))); p.on('response', r => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
  for (const s of SCREENS) {
    errs = []; const res = await p.goto(base + s, { waitUntil: 'networkidle' });
    const side = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await p.evaluate(axeSrc);
    const axe = await p.evaluate(async () => (await window.axe.run(document, { resultTypes: ['violations'] })).violations.map(v => `${v.id}(${v.nodes.length}) ${v.nodes[0].html.slice(0, 110)}`));
    await p.screenshot({ path: `${OUT}/admin${s.replace('/admin', '').replace(/\//g, '-') || '-home'}-${tag}.jpg`.replace('admin-my', 'my'), type: 'jpeg', quality: 70, fullPage: true });
    console.log(tag, s, res.status(), new URL(p.url()).pathname, side > 1 ? 'SIDE SCROLL ' + side : '', errs.length ? 'ERRS ' + [...new Set(errs)].join(' ; ') : '', axe.length ? 'AXE ' + axe.join(' | ') : 'ok');
  }
  await ctx.close();
}
await b.close();
