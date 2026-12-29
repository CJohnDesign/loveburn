// LB-5 parity crawl of theloveburn.com. Read only: GET requests, nothing is submitted.
// Usage: node scripts/crawl-theirs.mjs [out dir]
// For every known path: the HTTP status and redirect target, and for real pages the
// rendered text, every link (label + href), every iframe, video and file link.
// Paths found in their own menus that are not in the list are added and crawled too.
import { chromium } from 'playwright';
import fs from 'node:fs';

const ORIGIN = 'https://theloveburn.com';
const OUT = process.argv[2] || 'docs/research/crawl';
fs.mkdirSync(OUT + '/pages', { recursive: true });
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

const seed = `/ /tickets /ticketquestions /theme /artsubmissions /artproposals /art /artists /artsheet /themecamps
/themecamp2026 /themecamps2026 /themecampupdates /tcupdate /heavyequipment /dmv /dmvguide /dmvapplication /workshops
/music /volunteer /signup /handbook /esd /volunteer-team /survivalguide /principles /consent /children /discountapp
/rv /pumpouts /ice /map /zonemap /2026map /earthmap /fulldisclosure /donation-998281 /contact /links /logos /graphics
/newsletters /newsletter-submissions /videos /feedback /firecircle /fireperimeter /sopp /waiver /lnt /privacy_policy
/faq /about /archive /2026 /sound /accessibility`.split(/\s+/).filter(Boolean);

const head = async (p) => {
  try {
    const r = await fetch(ORIGIN + p, { redirect: 'manual', headers: { 'user-agent': UA } });
    return { status: r.status, location: r.headers.get('location') };
  } catch (e) { return { status: 0, error: String(e) }; }
};

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA });
const queue = [...seed], seen = new Set(seed), result = {};
let shared = null; // links that sit in the menu and footer of every page

while (queue.length) {
  const p = queue.shift();
  const h = await head(p);
  const row = { path: p, ...h };
  if (h.status === 200) {
    const page = await ctx.newPage();
    try {
      await page.goto(ORIGIN + p, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForTimeout(3500);
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 900) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } });
      await page.waitForTimeout(800);
      const d = await page.evaluate(() => {
        const abs = (u) => { try { return new URL(u, location.href).href; } catch { return u; } };
        const inChrome = (el) => !!el.closest('nav, header, footer, [class*="nav-menu"], [id*="nav"], [class*="footer"]');
        const links = [...document.querySelectorAll('a[href]')].map(a => ({
          href: abs(a.getAttribute('href')), text: (a.innerText || a.getAttribute('aria-label') || a.querySelector('img')?.alt || '').trim().replace(/\s+/g, ' ').slice(0, 120), chrome: inChrome(a),
        })).filter(l => !/^javascript:|^#$/.test(l.href));
        const iframes = [...document.querySelectorAll('iframe')].map(f => f.src || f.dataset.src || '').filter(Boolean);
        const videos = [...document.querySelectorAll('video source, video[src]')].map(v => v.src).filter(Boolean);
        const forms = [...document.querySelectorAll('form')].map(f => ({ action: f.action, fields: [...f.querySelectorAll('input,textarea,select')].map(i => i.name || i.type) }));
        const imgs = [...document.querySelectorAll('img')].map(i => i.currentSrc || i.src).filter(Boolean);
        const buttons = [...document.querySelectorAll('button, [role=button]')].map(x => (x.innerText || '').trim()).filter(Boolean).slice(0, 40);
        const onclicks = [...document.querySelectorAll('[onclick]')].map(x => x.getAttribute('onclick').slice(0, 200));
        return { title: document.title, h: [...document.querySelectorAll('h1,h2,h3')].map(x => x.innerText.trim()).filter(Boolean).slice(0, 80), links, iframes, videos, forms, imgCount: imgs.length, buttons, onclicks, text: document.body.innerText };
      });
      Object.assign(row, d);
      fs.writeFileSync(`${OUT}/pages/${p === '/' ? 'home' : p.slice(1).replace(/\//g, '_')}.txt`, `${ORIGIN}${p}\n\n${d.text}`);
      delete row.text;
      for (const l of d.links) {
        try {
          const u = new URL(l.href);
          if (/(^|\.)theloveburn\.com$/.test(u.hostname) && u.hostname !== 'tickets.theloveburn.com') {
            const np = u.pathname.replace(/\/$/, '') || '/';
            if (!seen.has(np) && !/\.(png|jpe?g|pdf|webp|svg)$/i.test(np)) { seen.add(np); queue.push(np); row.discovered = [...(row.discovered || []), np]; }
          }
        } catch {}
      }
    } catch (e) { row.error = String(e).slice(0, 200); }
    await page.close();
  }
  result[p] = row;
  console.log(p, row.status, row.location || '', row.links ? `${row.links.length} links, ${row.iframes.length} iframes` : '', row.error || '');
}
await b.close();
fs.writeFileSync(`${OUT}/crawl.json`, JSON.stringify({ at: new Date().toISOString(), origin: ORIGIN, pages: result }, null, 1));
console.log('done', Object.keys(result).length, 'paths');
