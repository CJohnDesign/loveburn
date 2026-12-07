// Third pass of the legacy pull: the public Google Drive logo folder linked from
// theloveburn.com/logos, and the poster frames of the videos on /videos.
// Uses only the no-sign-in views. Read-only, sends nothing.
// Usage: node scripts/pull-legacy-drive.mjs
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { chromium } from 'playwright';
const OUT = 'public/legacy/site';
const ROOT = '1hsz9Uc2NQb2iI4kpAkWxBs3NnJB9YyT2';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const index = JSON.parse(fs.readFileSync(path.join(OUT, 'INDEX.json'), 'utf8'));
const byFile = new Map(index.map(i => [i.file, i]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const unesc = s => s.replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"');
let listed = 0, added = 0, skipped = [];
async function save(buf, type, entry) {
  const ext = (type.split('/')[1] || 'bin').replace('jpeg', 'jpg').replace('svg+xml', 'svg').split(';')[0];
  const name = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 12) + '.' + ext;
  const same = byFile.get(name);
  if (same) { same.pages = [...new Set([...same.pages, ...entry.pages])].sort(); if (entry.drivePath && !same.drivePath) same.drivePath = entry.drivePath; return; }
  fs.writeFileSync(path.join(OUT, name), buf);
  const e = { file: name, bytes: buf.length, ...entry }; index.push(e); byFile.set(name, e); added++;
}
async function folder(id, trail) {
  const r = await fetch(`https://drive.google.com/embeddedfolderview?id=${id}#list`, { headers: { 'user-agent': UA } });
  if (!r.ok) { skipped.push(`${trail} (folder ${r.status})`); return; }
  const html = await r.text();
  for (const m of html.matchAll(/<div class="flip-entry" id="entry-([^"]+)"[\s\S]*?<a href="([^"]+)"[\s\S]*?<div class="flip-entry-title">([^<]*)<\/div>/g)) {
    const [, fid, href, rawTitle] = m; const title = unesc(rawTitle); const where = `${trail}/${title}`;
    if (href.includes('/folders/')) { await sleep(600); await folder(fid, where); continue; }
    listed++;
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(title)) { skipped.push(`${where} (not an image)`); continue; }
    try {
      const f = await fetch(`https://drive.usercontent.google.com/download?id=${fid}&export=download`, { headers: { 'user-agent': UA } });
      const type = f.headers.get('content-type') || '';
      if (!f.ok || !type.startsWith('image/')) { skipped.push(`${where} (${f.status} ${type.split(';')[0]})`); continue; }
      const buf = Buffer.from(await f.arrayBuffer());
      await save(buf, type, { source: `https://drive.google.com/file/d/${fid}/view`, pages: ['/logos (Drive folder)'], alt: title, background: false, drivePath: where });
      await sleep(400);
    } catch (e) { skipped.push(`${where} (${String(e).slice(0, 60)})`); }
  }
}
await folder(ROOT, 'Love Burn logos');
console.log('drive: listed', listed, 'new files', added, 'skipped', skipped.length); skipped.forEach(s => console.log('  skipped', s));
fs.writeFileSync(path.join(OUT, 'INDEX.json'), JSON.stringify(index, null, 1));

// Video poster frames: every YouTube video embedded or linked on these pages.
const before = added; const ids = new Map();
const browser = await chromium.launch(); const ctx = await browser.newContext({ userAgent: UA, viewport: { width: 1440, height: 900 } });
for (const p of ['/videos', '/', '/ticketquestions', '/theme']) {
  const page = await ctx.newPage();
  try {
    await page.goto('https://theloveburn.com' + p, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(4000);
    for (let i = 0; i < 30; i++) { await page.mouse.wheel(0, 1400); await page.waitForTimeout(150); }
    const html = await page.content();
    for (const m of html.matchAll(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/|ytimg\.com\/vi(?:_webp)?\/)([A-Za-z0-9_-]{11})/g)) { const s = ids.get(m[1]) || new Set(); s.add(p); ids.set(m[1], s); }
  } catch (e) { console.log(p, 'FAILED', String(e).slice(0, 80)); }
  await page.close();
}
await browser.close();
for (const [id, pages] of ids) {
  let got = false;
  for (const size of ['maxresdefault', 'sddefault', 'hqdefault']) {
    const f = await fetch(`https://i.ytimg.com/vi/${id}/${size}.jpg`); if (!f.ok) continue;
    const buf = Buffer.from(await f.arrayBuffer()); if (buf.length < 6000) continue;
    let title = ''; try { title = (await (await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`)).json()).title || ''; } catch {}
    await save(buf, 'image/jpeg', { source: `https://i.ytimg.com/vi/${id}/${size}.jpg`, pages: [...pages].sort(), alt: title, background: false, video: `https://www.youtube.com/watch?v=${id}` });
    got = true; break;
  }
  if (!got) console.log('no poster for', id);
}
console.log('videos found', ids.size, 'poster frames saved', added - before);
fs.writeFileSync(path.join(OUT, 'INDEX.json'), JSON.stringify(index, null, 1));
console.log('total', index.length);
