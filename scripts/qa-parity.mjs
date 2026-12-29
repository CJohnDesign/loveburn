// LB-5 parity check: is this site a drop-in replacement for theloveburn.com?
// Usage: node scripts/qa-parity.mjs [base url] [out json]
// Reads docs/research/crawl/crawl.json (scripts/crawl-theirs.mjs) and proves:
//   1. every path on their site answers here with a 200, directly or by redirect
//   2. every outbound target on their site (links, redirect targets, iframes, videos,
//      files, mail addresses) is on this site too
//   3. no public page links to /start, /my, /admin, /auth or /api
// Exit code 1 if anything is missing.
import fs from 'node:fs';

const BASE = (process.argv[2] || 'https://loveburn.vercel.app').replace(/\/$/, '');
const OUT = process.argv[3] || 'docs/qa/lb5-parity.json';
const crawl = JSON.parse(fs.readFileSync('docs/research/crawl/crawl.json', 'utf8')).pages;
const vids = JSON.parse(fs.readFileSync('docs/research/crawl/videos.json', 'utf8')).byPage;
const sm = JSON.parse(fs.readFileSync('lib/sitemap.json', 'utf8'));
const files = JSON.parse(fs.readFileSync('lib/files.json', 'utf8')).files;
const mirror = new Map(files.map(f => [f.source, f.file]));

// Targets on their site that are left out on purpose. Each has its reason; PARITY.md repeats them.
const SKIP = [
  [/app\.completecoursecreator\.com/, 'stray GoHighLevel login link in their footer, not Love Burn content'],
  [/ones\.so/, 'stray "." link in their footer'],
  [/theloveburn\.com\/workshopsubmission/, '404 on their site today'],
  [/tickets\.theloveburn\.com\/ice27/, 'their ice link dead-ends at their home page; ours says "opening soon" as their ticket page does'],
  [/instagram\.com\/theloveburn\/embed/, 'Instagram feed frame; the same profile is linked'],
  [/burningman\.org/, null], // kept, see below (null = not skipped)
].filter(s => s[1]);

// Two addresses that mean the same thing compare equal.
export function norm(u) {
  if (!u) return '';
  if (u.startsWith('mailto:')) return u.toLowerCase().split('?')[0];
  let x; try { x = new URL(u); } catch { return u; }
  const host = x.hostname.replace(/^www\./, '').toLowerCase();
  const path = x.pathname.replace(/\/$/, '');
  if (/youtube(-nocookie)?\.com$|youtu\.be$|ytimg\.com$/.test(host)) {
    const id = (x.searchParams.get('v') || (path.match(/\/(?:embed|vi|shorts)\/([\w-]{11})/) || [])[1] || (host === 'youtu.be' ? path.slice(1) : ''));
    if (id) return 'yt:' + id;
    return 'yt:channel'; // /c/loveburn, /@LoveBurn, /loveburn, /@LoveBurn/videos are one channel
  }
  if (host === 'airtable.com') return 'airtable:' + path.replace(/^\/embed/, '');
  if (host === 'google.com' && path.startsWith('/maps/d')) return 'gmap:' + x.searchParams.get('mid');
  if (/facebook\.com$/.test(host)) return 'fb:' + path.toLowerCase();
  if (host === 'instagram.com') return 'ig:' + path.toLowerCase();
  if (host === 'play.google.com') return 'play:' + x.searchParams.get('id');
  if (host === 'docs.google.com' && path.includes('/forms/')) return 'gform:' + path.replace(/\/viewform$/, '');
  if (host === 'drive.google.com') return 'drive:' + path.replace(/\/view$/, '');
  if (host === 'dust.events') return 'dust:';
  // Their Starlog 5 to 9 links use a host that answers 502 today; the same letters open from the other host.
  if (host === 'beta.services.msgsndr.com' || host === 'services.leadconnectorhq.com') return 'ghl-mail:' + path;
  return host + path;
}

// 1. What their site points at.
const theirs = new Map(); // norm -> { url, on: Set(their paths), kind }
const add = (url, from, kind) => {
  if (!url || /^(tel:|javascript:|#)/.test(url)) return;
  let internal = false;
  try { const h = new URL(url).hostname; internal = /(^|\.)theloveburn\.com$/.test(h) && h !== 'tickets.theloveburn.com'; } catch {}
  if (internal && !/workshopsubmission/.test(url)) return; // their own pages: covered by the path test
  const k = norm(url);
  if (!theirs.has(k)) theirs.set(k, { url, on: new Set(), kind });
  theirs.get(k).on.add(from);
};
// Seen by eye, not by the crawler: a native GoHighLevel form on their /newsletters page
// ("Get Updates or Have Questions?"). The same form is framed on /news.
add('https://api.leadconnectorhq.com/widget/form/c0fksYxLa8lvzvY1Gjzp', '/newsletters', 'form');
// Their gate hours page opens this file from a button the link reader does not see.
add('https://files.leadconnectorhq.com/file/6b16f2fd69ff568166569d62/draft-love-burn-2027-arrival-guide.png', '/gatehours', 'file');
for (const [p, row] of Object.entries(crawl)) {
  if (row.location) add(row.location, p, 'redirect');
  for (const l of row.links || []) add(l.href, p, 'link');
  for (const f of row.iframes || []) add(f, p, 'embed');
  for (const id of vids[p] || []) add('https://www.youtube.com/watch?v=' + id, p, 'video');
}

// 2. What this site points at: every href and frame address in the served HTML of every page.
const ours = new Map(); // norm -> Set(our paths)
const appLinks = [];
const selfLinks = []; // links to theloveburn.com itself: fine on the concept preview (sources), wrong once this IS theloveburn.com
let live = false;
const pages = sm.pages.map(p => p.path);
const status = {};
for (const p of pages) {
  const r = await fetch(BASE + p);
  status[p] = r.status;
  const html = await r.text();
  const found = [...html.matchAll(/(?:href|src|data-src)="([^"]+)"/g)].map(m => m[1].replace(/&amp;/g, '&'));
  if (p === '/') live = !/Redesign concept/.test(html);
  for (const u of found) {
    if (/^\/(start|my|admin|auth|api)(\/|$|\?)/.test(u)) appLinks.push(`${p} -> ${u}`);
    if (/^https?:\/\/(www\.)?theloveburn\.com/.test(u) && !/href="[^"]*"[^>]*rel="canonical"/.test('') && !new RegExp(`<(link|meta)[^>]+${u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(html)) selfLinks.push(`${p} -> ${u}`);
    const abs = u.startsWith('/files/') ? u : u;
    const k = u.startsWith('/') ? u : norm(abs);
    if (!ours.has(k)) ours.set(k, new Set());
    ours.get(k).add(p);
  }
}

const targets = [];
for (const [k, t] of theirs) {
  const skip = SKIP.find(([re]) => re.test(t.url));
  const local = mirror.get(t.url);
  const where = ours.get(k) || (local && ours.get(local));
  targets.push({ url: t.url, kind: t.kind, theirPages: [...t.on].slice(0, 6), onEveryPage: t.on.size > 25, status: where ? (local ? 'present (copy hosted here)' : 'present') : skip ? 'left out on purpose' : 'MISSING', ours: where ? [...where].slice(0, 5) : [], why: !where && skip ? skip[1] : undefined, file: local });
}

// 3. Every path on their site answers here.
const paths = [];
for (const [p, row] of Object.entries(crawl)) {
  let r, hops = [], url = BASE + p;
  for (let i = 0; i < 5; i++) {
    r = await fetch(url, { redirect: 'manual' });
    if (r.status >= 300 && r.status < 400) { url = new URL(r.headers.get('location'), url).href; hops.push(r.status); } else break;
  }
  paths.push({ path: p, theirs: row.status + (row.location ? ' -> ' + row.location : ''), ours: r.status, lands: url.replace(BASE, '') || '/', hops });
}

const missing = targets.filter(t => t.status === 'MISSING');
const badPaths = paths.filter(p => p.ours !== 200);
const badPages = Object.entries(status).filter(([, s]) => s !== 200);
const out = { base: BASE, at: new Date().toISOString(), summary: { theirPaths: paths.length, pathsOk: paths.length - badPaths.length, targets: targets.length, present: targets.filter(t => t.status.startsWith('present')).length, leftOut: targets.filter(t => t.status === 'left out on purpose').length, missing: missing.length, ourPages: pages.length, ourPagesOk: pages.length - badPages.length, appLinks: appLinks.length, live, selfLinks: selfLinks.length }, paths, targets, appLinks, selfLinks };
fs.mkdirSync(OUT.replace(/\/[^/]+$/, ''), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out, null, 1));

console.log(`base ${BASE}`);
console.log(`their paths answered here: ${out.summary.pathsOk}/${paths.length}`);
for (const p of badPaths) console.log(`  FAIL ${p.path} -> ${p.ours} (${p.lands})`);
console.log(`their outbound targets on this site: ${out.summary.present}/${targets.length} present, ${out.summary.leftOut} left out on purpose, ${missing.length} missing`);
for (const t of missing) console.log(`  MISSING ${t.url}  [${t.kind}, their ${t.theirPages.join(' ')}]`);
console.log(`our pages 200: ${out.summary.ourPagesOk}/${pages.length}`);
console.log(`mode: ${live ? 'LIVE (SITE_LIVE=1)' : 'concept preview'}`);
console.log(`links back to theloveburn.com in page bodies: ${selfLinks.length}${live ? '' : ' (allowed on the preview: source notes and the concept line)'}`);
if (live) for (const a of selfLinks.slice(0, 20)) console.log('  SELF LINK ' + a);
console.log(`public links into the app (/start, /my, /admin, /auth, /api): ${appLinks.length}`);
for (const a of appLinks) console.log('  APP LINK ' + a);
if (process.env.VERBOSE) for (const p of paths) console.log(`  ${p.path} -> ${p.lands} ${p.ours}`);
process.exit(missing.length || badPaths.length || appLinks.length || badPages.length || (live && selfLinks.length) ? 1 : 0);
