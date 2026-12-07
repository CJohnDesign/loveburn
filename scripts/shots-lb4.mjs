// LB-4 before and after sheets: the current theloveburn.com page on the left, the concept on the right.
// Usage: node scripts/shots-lb4.mjs [base url]
// Left side comes from docs/research/screenshots/current (taken in LB-R1). Right side is shot fresh.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';

const BASE = (process.argv[2] || 'https://loveburn.vercel.app').replace(/\/$/, '');
const CUR = 'docs/research/screenshots/current';
const OUT = 'docs/screenshots/lb4';
fs.mkdirSync(`${OUT}/compare`, { recursive: true });
const sm = JSON.parse(fs.readFileSync('lib/sitemap.json', 'utf8'));
const cur = fs.readdirSync(CUR);
const EXTRA = { '/privacy': 'privacy-policy', '/new-here': 'contact', '/faq': 'contact' };
const W = 800, H = 1333, BAR = 56, GAP = 24;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const label = (text, w, bg, fg) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${BAR}"><rect width="100%" height="100%" fill="${bg}"/><text x="20" y="36" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700" fill="${fg}">${esc(text)}</text></svg>`);

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const rows = [];
for (const p of sm.pages) {
  const slug = p.path === '/' ? 'home' : p.path.slice(1).replace(/\//g, '-');
  await page.goto(BASE + p.path, { waitUntil: 'networkidle' });
  await page.evaluate(async () => { for (let y = 0; y < Math.min(document.body.scrollHeight, 3200); y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } scrollTo(0, 0); });
  await page.waitForTimeout(400);
  const fullH = await page.evaluate(() => document.documentElement.scrollHeight);
  const shot = await page.screenshot({ type: 'png', fullPage: true, clip: { x: 0, y: 0, width: 1440, height: Math.min(2400, fullH) } });
  const after = await sharp(shot).resize({ width: W }).extend({ bottom: 0, background: '#070504' }).toBuffer();
  const afterFit = await sharp({ create: { width: W, height: H, channels: 3, background: '#070504' } }).composite([{ input: after, top: 0, left: 0 }]).png().toBuffer();
  const from = (p.from || []).map(x => x.replace(/^\//, '').split(' ')[0] || 'home');
  const name = [...from, EXTRA[p.path]].filter(Boolean).map(x => cur.find(c => c.toLowerCase() === `${x.toLowerCase()}-desktop.jpg`)).find(Boolean);
  const is404 = /404 today/.test((p.from || [])[0] || '');
  let before, beforeLabel;
  if (name) {
    const meta = await sharp(`${CUR}/${name}`).metadata();
    const crop = await sharp(`${CUR}/${name}`).extract({ left: 0, top: 0, width: meta.width, height: Math.min(meta.height, Math.round(meta.width * H / W)) }).resize({ width: W }).toBuffer();
    before = await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } }).composite([{ input: crop, top: 0, left: 0 }]).png().toBuffer();
    beforeLabel = `Now: theloveburn.com/${name.replace('-desktop.jpg', '').replace(/^home$/, '')}`;
  } else {
    before = await sharp({ create: { width: W, height: H, channels: 3, background: '#e9e6e0' } }).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><text x="${W / 2}" y="300" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="700" fill="#555">${!from.length ? 'No page like this on the current site' : is404 ? 'This address is a 404 on their site today' : 'Their page was not captured in research'}</text></svg>`), top: 0, left: 0 }]).png().toBuffer();
    beforeLabel = !from.length ? 'Now: nothing' : is404 ? `Now: theloveburn.com/${from[0]} is a 404` : `Now: theloveburn.com/${from[0]} (not captured)`;
  }
  await sharp({ create: { width: W * 2 + GAP, height: H + BAR, channels: 3, background: '#222222' } })
    .composite([
      { input: label(beforeLabel, W, '#ffffff', '#111111'), top: 0, left: 0 },
      { input: label(`Concept: ${p.path}`, W, '#070504', '#EFA625'), top: 0, left: W + GAP },
      { input: before, top: BAR, left: 0 },
      { input: afterFit, top: BAR, left: W + GAP },
    ]).jpeg({ quality: 72 }).toFile(`${OUT}/compare/${slug}.jpg`);
  rows.push({ path: p.path, slug, before: name || null });
  console.log(p.path, name || '(new)');
}
await b.close();
fs.writeFileSync(`${OUT}/compare/index.json`, JSON.stringify(rows, null, 1));
