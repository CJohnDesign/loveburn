// Screenshots of the pages LB-2c changed. Usage: node scripts/shots-lb2c.mjs [base url]
import { chromium } from 'playwright'; import fs from 'node:fs';
const BASE = process.argv[2] || 'https://loveburn.vercel.app'; const OUT = 'docs/screenshots/lb2c'; fs.mkdirSync(OUT, { recursive: true });
const PAGES = ['history', 'map', 'mutant-vehicles', 'art', 'tickets', 'about', 'volunteer/handbook', 'camps/organize', 'art-grants', 'workshops', 'media', 'leave-no-trace', 'donate', 'vehicles', 'contact', 'camps', 'volunteer', 'getting-there', 'sound'];
const b = await chromium.launch();
for (const [tag, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1 }); const page = await ctx.newPage();
  const errs = []; page.on('console', m => m.type() === 'error' && errs.push(m.text())); page.on('response', r => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
  for (const p of PAGES) {
    await page.goto(`${BASE}/${p}`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); document.querySelectorAll('img').forEach(i => i.loading = 'eager'); });
    await page.waitForTimeout(500);
    const broken = await page.evaluate(() => [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.currentSrc));
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    await page.screenshot({ path: `${OUT}/${p.replace('/', '-')}-${tag}.jpg`, fullPage: true, quality: 60, type: 'jpeg' });
    console.log(tag, p, broken.length ? 'BROKEN ' + broken.join(',') : 'images ok', wide ? 'SIDE SCROLL' : '');
  }
  if (errs.length) console.log(tag, 'errors', [...new Set(errs)].slice(0, 10));
  await ctx.close();
}
await b.close();
