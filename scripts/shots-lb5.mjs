// LB-5 screenshots. Usage: node scripts/shots-lb5.mjs [base] [out dir] [paths,comma]
// Scrolls each page so the lazy frames (Airtable, maps, videos) load, then takes a full-page shot at phone and desktop width.
import { chromium } from 'playwright';
import fs from 'node:fs';
const BASE = (process.argv[2] || 'https://loveburn.vercel.app').replace(/\/$/, '');
const OUT = process.argv[3] || 'docs/screenshots/lb5';
const paths = (process.argv[4] || '/,/tickets,/camps,/art,/schedule,/volunteer,/news,/media,/map,/about').split(',');
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
for (const [tag, vp] of [['mobile', { width: 390, height: 844 }], ['desktop', { width: 1440, height: 900 }]]) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(BASE + p, { waitUntil: 'load' });
    await page.evaluate(() => document.querySelectorAll('details').forEach(d => (d.open = true)));
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
    await page.waitForTimeout(3500);
    const frames = await page.evaluate(() => [...document.querySelectorAll('.embed-box')].map(e => !!e.querySelector('iframe')));
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    await page.evaluate(() => scrollTo(0, 0));
    const f = `${OUT}/${p === '/' ? 'home' : p.slice(1).replace(/\//g, '-')}-${tag}.jpg`;
    await page.screenshot({ path: f, fullPage: true, type: 'jpeg', quality: 60 });
    console.log(tag, p, 'frames loaded', frames.filter(Boolean).length + '/' + frames.length, wide ? 'SIDE SCROLL' : '');
  }
  await ctx.close();
}
await b.close();
