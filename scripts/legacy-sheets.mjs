// Contact sheets of public/legacy/site, in INDEX.json order, each tile labeled with
// its file name, pixel size and tag. Output: docs/research/screenshots/legacy-library-NN.jpg
// Usage: node scripts/legacy-sheets.mjs
import sharp from 'sharp'; import fs from 'node:fs';
const DIR = 'public/legacy/site'; const OUT = 'docs/research/screenshots';
const index = JSON.parse(fs.readFileSync(`${DIR}/INDEX.json`, 'utf8'));
const order = ['photo', 'poster', 'theme art', 'logo', 'map', 'ornament', 'info card', 'text-as-image', 'video frame', 'other'];
index.sort((a, b) => (order.indexOf(a.kind ?? 'other') - order.indexOf(b.kind ?? 'other')) || String(a.year ?? '').localeCompare(String(b.year ?? '')) || a.file.localeCompare(b.file));
const COLS = 7, ROWS = 6, T = 250, LAB = 34, PAD = 8, W = COLS * (T + PAD) + PAD, H = ROWS * (T + LAB + PAD) + PAD;
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
for (const f of fs.readdirSync(OUT)) if (/^legacy-library-\d+\.jpg$/.test(f)) fs.unlinkSync(`${OUT}/${f}`);
let n = 0;
for (let i = 0; i < index.length; i += COLS * ROWS) {
  const comps = []; let svg = '';
  for (const [j, e] of index.slice(i, i + COLS * ROWS).entries()) {
    const x = PAD + (j % COLS) * (T + PAD), y = PAD + Math.floor(j / COLS) * (T + LAB + PAD);
    try {
      const m = await sharp(`${DIR}/${e.file}`).metadata(); e.width = m.width; e.height = m.height;
      const buf = await sharp(`${DIR}/${e.file}`, { animated: false }).rotate().resize(T, T, { fit: 'contain', background: '#3a3a3a' }).flatten({ background: '#3a3a3a' }).jpeg().toBuffer();
      comps.push({ input: buf, left: x, top: y });
    } catch { }
    svg += `<text x="${x}" y="${y + T + 14}" font-size="12" font-family="Menlo" fill="#fff">${esc(e.file.slice(0, 8))} ${e.width}x${e.height}</text>`;
    svg += `<text x="${x}" y="${y + T + 28}" font-size="11" font-family="Menlo" fill="#ffd27a">${esc([e.kind, e.year, e.machineMade ? 'MACHINE-MADE?' : ''].filter(Boolean).join(' | ').slice(0, 36))}</text>`;
  }
  comps.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${svg}</svg>`), left: 0, top: 0 });
  const name = `${OUT}/legacy-library-${String(++n).padStart(2, '0')}.jpg`;
  await sharp({ create: { width: W, height: H, channels: 3, background: '#161616' } }).composite(comps).jpeg({ quality: 78 }).toFile(name);
  console.log(name);
}
fs.writeFileSync(`${DIR}/INDEX.json`, JSON.stringify(index, null, 1));
