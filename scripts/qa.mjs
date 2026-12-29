// LB-4 QA crawl. Walks every route at desktop and phone width in a real browser.
// Usage: node scripts/qa.mjs [base url] [out json]
// Checks: status, noindex header and meta, concept line, console errors, failed requests,
// broken images, missing alt, side scroll (with the elements that cause it), heavy images,
// leftover placeholder words, axe (contrast and the rest), then every link found.
import { chromium } from 'playwright';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BASE = (process.argv[2] || 'https://loveburn.vercel.app').replace(/\/$/, '');
const OUT = process.argv[3] || 'docs/qa/lb4-qa.json';
const sm = JSON.parse(fs.readFileSync('lib/sitemap.json', 'utf8'));
const only = process.env.QA_ONLY ? process.env.QA_ONLY.split(',') : null; // QA_ONLY=/a,/b limits the walk, QA_NOLINKS=1 skips the link check
const routes = [...new Set([...sm.pages.map(p => p.path), '/start', '/start/volunteer', '/start/theme-camp', '/start/art-grant', '/start/newsletter', '/start/contact', '/admin/login', '/my'])].filter(r => !only || only.includes(r));

const npx = path.join(os.homedir(), '.npm/_npx');
const axeFile = fs.existsSync(npx) ? fs.readdirSync(npx).map(d => path.join(npx, d, 'node_modules/axe-core/axe.min.js')).find(f => fs.existsSync(f)) : null;
const axeSrc = axeFile ? fs.readFileSync(axeFile, 'utf8') : null;

const PLACEHOLDER = /lorem|ipsum|\bTODO\b|\bTBD\b|placeholder|next up|\bxxx\b|undefined|\[object|NaN\b/i;
const b = await chromium.launch();
const out = { base: BASE, at: new Date().toISOString(), axe: !!axeSrc, pages: [], links: {} };
const linkSet = new Map();

for (const [tag, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  let errs = [], heavy = [];
  page.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 200)));
  page.on('pageerror', e => errs.push('pageerror ' + String(e).slice(0, 200)));
  page.on('response', async r => {
    if (r.status() >= 400) errs.push(r.status() + ' ' + r.url());
    const len = Number(r.headers()['content-length'] || 0);
    if (r.request().resourceType() === 'image' && len > 350_000) heavy.push(`${Math.round(len / 1024)}KB ${r.url().replace(BASE, '')}`);
  });
  for (const p of routes) {
    errs = []; heavy = [];
    const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } scrollTo(0, 0); });
    await page.waitForTimeout(300);
    const d = await page.evaluate(() => {
      const w = innerWidth;
      const offenders = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > w + 1 && getComputedStyle(e).position !== 'fixed'; })
        .slice(0, 6).map(e => `${e.tagName.toLowerCase()}.${String(e.className).slice(0, 40)} right=${Math.round(e.getBoundingClientRect().right)} "${(e.textContent || '').trim().slice(0, 40)}"`);
      return {
        title: document.title,
        metaRobots: [...document.querySelectorAll('meta[name=robots]')].map(m => m.content).join(' | '),
        concept: /Redesign concept/i.test(document.body.innerText),
        h1: document.querySelectorAll('h1').length,
        broken: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.currentSrc || i.src),
        noAlt: [...document.images].filter(i => !i.hasAttribute('alt')).map(i => i.currentSrc || i.src),
        emptyAlt: [...document.images].filter(i => i.hasAttribute('alt') && !i.alt.trim() && !i.closest('[aria-hidden=true]') && i.getAttribute('role') !== 'presentation').length,
        sideScroll: document.documentElement.scrollWidth - w,
        offenders: document.documentElement.scrollWidth > w + 1 ? offenders : [],
        text: document.body.innerText,
        links: [...document.querySelectorAll('a[href]')].map(a => a.href),
      };
    });
    const ph = d.text.split('\n').filter(l => PLACEHOLDER.test(l)).map(l => l.trim().slice(0, 120)).slice(0, 5);
    let axe = [];
    if (axeSrc) {
      await page.evaluate(axeSrc);
      const r = await page.evaluate(async () => (await window.axe.run(document, { resultTypes: ['violations'] })).violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes.slice(0, 3).map(n => n.html.slice(0, 140) + (n.any[0]?.message ? ' :: ' + n.any[0].message.slice(0, 140) : '')) })));
      axe = r;
    }
    for (const l of d.links) { if (!/^(mailto|tel|javascript):/.test(l)) { const k = l.split('#')[0]; if (!linkSet.has(k)) linkSet.set(k, p); } }
    const row = { path: p, vp: tag, status: res.status(), xRobots: res.headers()['x-robots-tag'] || '', metaRobots: d.metaRobots, concept: d.concept, h1: d.h1, title: d.title, broken: d.broken, noAlt: d.noAlt, emptyAlt: d.emptyAlt, sideScroll: d.sideScroll, offenders: d.offenders, errs: [...new Set(errs)], heavy: [...new Set(heavy)], placeholder: ph, axe };
    out.pages.push(row);
    const bad = [row.status !== 200 && 'STATUS ' + row.status, !/noindex/.test(row.xRobots) && 'NO X-ROBOTS', !/noindex/.test(row.metaRobots) && 'NO META ROBOTS', !row.concept && 'NO CONCEPT LINE', row.broken.length && 'BROKEN IMG ' + row.broken.length, row.noAlt.length && 'NO ALT ' + row.noAlt.length, row.sideScroll > 1 && 'SIDE SCROLL ' + row.sideScroll, row.errs.length && 'ERRS ' + row.errs.length, row.heavy.length && 'HEAVY ' + row.heavy.length, ph.length && 'PLACEHOLDER', axe.length && 'AXE ' + axe.map(a => `${a.id}(${a.n})`).join(',')].filter(Boolean);
    console.log(tag, p, bad.length ? bad.join(' | ') : 'ok');
  }
  await ctx.close();
}
await b.close();

// Links: internal ones must be 200 on this site. External ones get one GET each, no forms, no mail.
const check = async (u) => {
  try {
    const r = await fetch(u, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36' }, signal: AbortSignal.timeout(20000) });
    return r.status;
  } catch (e) { return 'ERR ' + String(e.cause?.code || e.name); }
};
const all = process.env.QA_NOLINKS ? [] : [...linkSet.entries()];
for (let i = 0; i < all.length; i += 8) {
  await Promise.all(all.slice(i, i + 8).map(async ([u, from]) => { out.links[u] = { from, status: await check(u) }; }));
}
const badLinks = Object.entries(out.links).filter(([, v]) => v.status !== 200);
console.log(`links: ${all.length} checked, ${badLinks.length} not 200`);
for (const [u, v] of badLinks) console.log(' ', v.status, u, 'from', v.from);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
