// Pull every image the public Love Burn site shows into public/legacy/site/, with an index.
// Usage: node scripts/pull-legacy.mjs   (reads only public pages, sends nothing)
import { chromium } from 'playwright';
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const BASE = 'https://theloveburn.com';
const PAGES = ['/', '/ticketquestions','/theme','/artsubmissions','/artproposals','/artists','/themecamps','/themecamp2026','/themecampupdates','/heavyequipment','/dmv','/dmvguide','/dmvapplication','/workshops','/music','/volunteer','/volunteer-team','/survivalguide','/principles','/consent','/discountapp','/map','/fulldisclosure','/donation-998281','/contact','/links','/logos','/graphics','/newsletters','/newsletter-submissions','/videos','/privacy_policy'];
const ARG = process.argv.slice(2); if (ARG.length) { PAGES.length = 0; PAGES.push(...ARG); }
const OUT = 'public/legacy/site'; fs.mkdirSync(OUT, { recursive: true });
const found = new Map(); // url -> {pages:Set, alt, w, h}
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
async function visit(p) {
  const page = await ctx.newPage();
  try {
    await page.goto(BASE + p, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(ARG.length ? 6000 : 2500);
    for (let i = 0; i < 30; i++) { await page.mouse.wheel(0, 1400); await page.waitForTimeout(180); }
    await page.waitForTimeout(1200);
    const items = await page.evaluate(() => {
      const out = [];
      for (const im of document.images) {
        const c = [im.currentSrc, im.src, im.getAttribute('data-src')];
        (im.getAttribute('srcset') || '').split(',').forEach(s => c.push(s.trim().split(' ')[0]));
        c.filter(Boolean).forEach(u => out.push({ u, alt: im.alt || '', w: im.naturalWidth, h: im.naturalHeight }));
      }
      for (const el of document.querySelectorAll('*')) {
        const bg = getComputedStyle(el).backgroundImage;
        if (bg && bg.includes('url(')) for (const m of bg.matchAll(/url\(["']?([^"')]+)["']?\)/g)) out.push({ u: m[1], alt: '', w: 0, h: 0, bg: true });
      }
      for (const v of document.querySelectorAll('video[poster]')) out.push({ u: v.poster, alt: 'video poster', w: 0, h: 0 });
      return out;
    });
    for (const it of items) {
      if (!/^https?:/.test(it.u)) continue;
      const e = found.get(it.u) || { pages: new Set(), alt: it.alt, w: it.w, h: it.h, bg: !!it.bg };
      e.pages.add(p); if (!e.alt && it.alt) e.alt = it.alt; if (it.w > e.w) { e.w = it.w; e.h = it.h; }
      found.set(it.u, e);
    }
    console.log(p, items.length);
  } catch (e) { console.log(p, 'FAILED', String(e).slice(0, 80)); }
  await page.close();
}
const q = [...PAGES];
await Promise.all(Array.from({ length: ARG.length ? 2 : 6 }, async () => { while (q.length) await visit(q.shift()); }));
await browser.close();
// The image host serves resized copies through a proxy; ask for the original where the URL wraps one.
const orig = u => { const m = u.match(/https:\/\/(?:assets\.cdn\.filesafe\.space|storage\.googleapis\.com)\/[^?"']+/g); return m ? m[m.length - 1] : u; };
const byOrig = new Map();
for (const [u, e] of found) { const o = orig(decodeURIComponent(u)); const x = byOrig.get(o) || { pages: new Set(), alt: '', w: 0, h: 0, bg: false }; e.pages.forEach(p => x.pages.add(p)); x.alt ||= e.alt; x.bg ||= e.bg; byOrig.set(o, x); }
const index = [];
await Promise.all(Array.from({ length: 8 }, async function worker() {
  const it = byOrig.entries();
}));
for (const [u, e] of byOrig) {
  try {
    const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0' } }); if (!r.ok) continue;
    const type = r.headers.get('content-type') || ''; if (!type.startsWith('image/')) continue;
    const buf = Buffer.from(await r.arrayBuffer()); if (buf.length < 6000) continue; // icons, pixels
    const ext = (type.split('/')[1] || 'bin').replace('jpeg', 'jpg').replace('svg+xml', 'svg').split(';')[0];
    const name = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 12) + '.' + ext;
    if (!fs.existsSync(path.join(OUT, name))) fs.writeFileSync(path.join(OUT, name), buf);
    index.push({ file: name, bytes: buf.length, source: u, pages: [...e.pages].sort(), alt: e.alt, background: e.bg });
  } catch {}
}
try { for (const o of JSON.parse(fs.readFileSync(path.join(OUT, 'INDEX.json'), 'utf8'))) { const n = index.find(i => i.file === o.file); if (n) n.pages = [...new Set([...n.pages, ...o.pages])].sort(); else index.push(o); } } catch {}
const seen = new Set(); const uniq = index.filter(i => !seen.has(i.file) && seen.add(i.file));
fs.writeFileSync(path.join(OUT, 'INDEX.json'), JSON.stringify(uniq, null, 1));
console.log('urls', found.size, 'originals', byOrig.size, 'saved', uniq.length);
