// Second pass of the legacy pull, for pages whose live URL returned a server error
// (theloveburn.com answered 500 "Request failed with status code 403" on 2026-12-07).
// Reads the Wayback Machine's raw copy of each page, finds every image URL in it and
// downloads the original from Love Burn's own image host. Read-only, sends nothing.
// Usage: node scripts/pull-legacy-wayback.mjs /graphics /links ...
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const OUT = 'public/legacy/site';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const index = JSON.parse(fs.readFileSync(path.join(OUT, 'INDEX.json'), 'utf8'));
const bySource = new Map(index.map(i => [i.source, i]));
const byFile = new Map(index.map(i => [i.file, i]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
let added = 0, seenAgain = 0, skipped = 0;
for (const p of process.argv.slice(2)) {
  // WB_DIR may hold copies already fetched with curl (name.html plus name.snap), so a
  // Wayback rate limit does not force a second request for the same page.
  const cached = process.env.WB_DIR && path.join(process.env.WB_DIR, p.slice(1) + '.html');
  let raw, snap;
  if (cached && fs.existsSync(cached)) { raw = fs.readFileSync(cached, 'utf8'); snap = fs.existsSync(cached.replace('.html', '.snap')) ? fs.readFileSync(cached.replace('.html', '.snap'), 'utf8').trim() : 'unknown'; }
  else {
    const r = await fetch(`https://web.archive.org/web/2026id_/https://theloveburn.com${p}`, { headers: { 'user-agent': UA } });
    if (!r.ok) { console.log(p, 'no snapshot', r.status); continue; }
    snap = (r.url.match(/web\/(\d{14})/) || [])[1]; raw = await r.text();
  }
  const html = raw.replaceAll('\\u002F', '/').replaceAll('\\/', '/').replaceAll('&amp;', '&');
  const urls = new Set();
  for (const m of html.matchAll(/https?:\/\/[a-zA-Z0-9.\/_%:,=-]*?(?:filesafe\.space|storage\.googleapis\.com|msgsndr\.com)\/[^"'\\ )<>]+/g)) {
    let u = decodeURIComponent(m[0]);
    const inner = u.match(/https:\/\/(?:assets\.cdn\.filesafe\.space|storage\.googleapis\.com)\/[^?"']+/g);
    if (inner) u = inner[inner.length - 1];
    if (/\.(js|css|woff2?|ttf|json|mp4|pdf)(\?|$)/i.test(u)) continue;
    urls.add(u);
  }
  // alt text, where the page gives one
  const alts = new Map();
  for (const m of html.matchAll(/<img[^>]+>/g)) { const a = (m[0].match(/alt="([^"]*)"/) || [])[1]; if (a) for (const u of urls) if (m[0].includes(u.split('/').pop())) alts.set(u, a); }
  let n = 0;
  for (const u of urls) {
    const known = bySource.get(u);
    if (known) { if (!known.pages.includes(p)) known.pages = [...known.pages, p].sort(); seenAgain++; continue; }
    try {
      const f = await fetch(u, { headers: { 'user-agent': UA } }); if (!f.ok) { skipped++; continue; }
      const type = f.headers.get('content-type') || ''; if (!type.startsWith('image/')) { skipped++; continue; }
      const buf = Buffer.from(await f.arrayBuffer()); if (buf.length < 6000) { skipped++; continue; }
      const ext = (type.split('/')[1] || 'bin').replace('jpeg', 'jpg').replace('svg+xml', 'svg').split(';')[0];
      const name = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 12) + '.' + ext;
      const same = byFile.get(name);
      if (same) { if (!same.pages.includes(p)) same.pages = [...same.pages, p].sort(); bySource.set(u, same); seenAgain++; continue; }
      fs.writeFileSync(path.join(OUT, name), buf);
      const e = { file: name, bytes: buf.length, source: u, pages: [p], alt: alts.get(u) || '', background: false, via: `wayback ${snap}` };
      index.push(e); bySource.set(u, e); byFile.set(name, e); added++; n++;
      await sleep(150);
    } catch { skipped++; }
  }
  console.log(p, 'snapshot', snap, 'urls', urls.size, 'new files', n);
  fs.writeFileSync(path.join(OUT, 'INDEX.json'), JSON.stringify(index, null, 1));
  await sleep(1500);
}
console.log('added', added, 'already had', seenAgain, 'skipped (not an image, tiny, or gone)', skipped, 'total', index.length);
