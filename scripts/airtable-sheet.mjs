// Contact sheets of every picture that is new since the last commit, to look at
// before pushing. Run after airtable-pull.mjs: node scripts/airtable-sheet.mjs [out dir]
// Something that should not be public? Put its id in content/airtable.json under
// "hide" and pull again.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const out = process.argv[2] || "sheets";
const files = execFileSync("git", ["ls-files", "--others", "--exclude-standard", "public/camps", "public/art", "public/crew"], { encoding: "utf8", maxBuffer: 1e8 }).split("\n").filter((f) => f.endsWith("-420.avif"));
fs.mkdirSync(out, { recursive: true });
const W = 150, H = 166, COLS = 12, PER = 132;
for (let s = 0; s * PER < files.length; s++) {
  const part = files.slice(s * PER, (s + 1) * PER);
  const tiles = await Promise.all(part.map(async (f, i) => {
    const left = (i % COLS) * W, top = Math.floor(i / COLS) * H;
    const label = `<svg width="${W}" height="16"><rect width="100%" height="100%"/><text x="3" y="12" font-size="11" fill="#fff" font-family="Arial">${s * PER + i} ${path.basename(f).slice(0, 17)}</text></svg>`;
    return [{ input: await sharp(f).resize(W, H - 16, { fit: "contain", background: "#222" }).flatten({ background: "#555" }).jpeg().toBuffer(), left, top }, { input: Buffer.from(label), left, top: top + H - 16 }];
  }));
  await sharp({ create: { width: COLS * W, height: Math.ceil(part.length / COLS) * H, channels: 3, background: "#000" } }).composite(tiles.flat()).jpeg({ quality: 82 }).toFile(`${out}/sheet-${s + 1}.jpg`);
}
console.log(`${files.length} new pictures, ${Math.ceil(files.length / PER)} sheets in ${out}/`);
