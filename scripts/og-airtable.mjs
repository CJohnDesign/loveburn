// One 1200x630 share image per theme camp and per piece of art, in
// public/og/camps and public/og/art, in the layout of scripts/og.mjs. Run after
// airtable-pull.mjs. Only new or changed ones are drawn (lib/airtable-og.json
// remembers what each was drawn from); --all redraws them.
import { chromium } from "playwright";
import { createHash } from "node:crypto";
import fs from "node:fs";
import sharp from "sharp";

const { camps } = JSON.parse(fs.readFileSync("lib/camps.json", "utf8"));
const { art } = JSON.parse(fs.readFileSync("lib/art.json", "utf8"));
const items = [
  ...camps.map((c) => ({ ...c, dir: "camps", mark: "Theme camp", sub: c.from.length > 64 ? c.regions.slice(0, 3).join(", ") : c.from, lead: "From " })),
  ...art.map((a) => ({ ...a, dir: "art", mark: "Art at Love Burn", from: a.artist, sub: a.artist, lead: "By " })),
];
const SEEN = "lib/airtable-og.json";
const seen = fs.existsSync(SEEN) && !process.argv.includes("--all") ? JSON.parse(fs.readFileSync(SEEN, "utf8")) : {};
const LAYOUT = 1; // raise to redraw all after changing the design
for (const d of ["camps", "art"]) fs.mkdirSync(`public/og/${d}`, { recursive: true });
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const uri = async (i, o, dir) => `data:image/jpeg;base64,${(await sharp(`public/${dir}/${i.file}-960.avif`).resize(o).flatten({ background: "#2a0605" }).jpeg({ quality: 88 }).toBuffer()).toString("base64")}`;
const png = async (i, dir) => `data:image/png;base64,${(await sharp(`public/${dir}/${i.file}-960.avif`).resize({ width: 420, height: 300, fit: "inside" }).png().toBuffer()).toString("base64")}`;
const wordmark = `data:image/webp;base64,${fs.readFileSync("public/img/wordmark-flame-960.webp").toString("base64")}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lobster&family=Montserrat:wght@600;700&family=Rye&display=block"><style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;position:relative;color:#FBF2E0;text-align:center;font-family:Montserrat;background:repeating-linear-gradient(90deg,rgba(0,0,0,.38) 0 42px,rgba(255,120,80,.07) 58px 70px,rgba(0,0,0,.38) 104px),linear-gradient(180deg,#7a1512,#2a0605)}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%}.shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(7,5,4,.97) 0%,rgba(7,5,4,.84) 36%,rgba(7,5,4,.3) 66%,rgba(7,5,4,.1) 80%,rgba(7,5,4,.8) 100%)}
.top{position:absolute;left:48px;right:48px;top:34px;display:flex;justify-content:space-between;align-items:center}.top img{height:60px;filter:drop-shadow(0 0 5px rgba(0,0,0,.95))}.top p{font-weight:700;font-size:22px;letter-spacing:.12em;text-transform:uppercase;text-shadow:0 1px 8px #000,0 0 3px #000}
.in{position:absolute;left:56px;right:56px;bottom:40px}.in.mid{top:110px;bottom:30px;display:grid;place-content:center;justify-items:center}.logo{max-height:230px;max-width:420px;margin-bottom:14px;filter:drop-shadow(0 6px 18px rgba(0,0,0,.7))}.mark{font-family:Lobster;font-size:42px;line-height:1.15;color:#FFD772;text-shadow:0 1px 10px #000}
h1{font-family:Rye;font-weight:400;line-height:1.04;text-transform:uppercase;text-wrap:balance;padding:.06em 0;background:linear-gradient(180deg,#FFD772 0%,#EFA625 46%,#B95A07 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 .035em 0 #3d1a03) drop-shadow(0 .12em .3em rgba(0,0,0,.55))}
.line{font-weight:600;font-size:30px;line-height:1.3;margin-top:8px;text-wrap:balance;text-shadow:0 1px 10px #000}</style><div id="x"></div>`, { waitUntil: "networkidle" });

let drawn = 0;
for (const c of items) {
  const id = c.dir === "camps" ? c.slug : `art/${c.slug}`;
  const hash = createHash("sha1").update(JSON.stringify([LAYOUT, c.name, c.from, c.photos[0]?.file, c.logo?.file])).digest("hex").slice(0, 10);
  const out = `public/og/${c.dir}/${c.slug}.jpg`;
  if (seen[id] === hash && fs.existsSync(out)) continue;
  const bg = c.photos[0] ? await uri(c.photos[0], { width: 1200 }, c.dir) : null;
  const logo = !bg && c.logo ? await png(c.logo, c.dir) : null;
  const word = Math.max(...c.name.split(/[\s-]+/).map((w) => w.length));
  const size = Math.min(c.name.length <= 10 ? 124 : c.name.length <= 18 ? 96 : c.name.length <= 34 ? 74 : 58, 1060 / (word * 0.86));
  await page.evaluate((h) => (document.getElementById("x").innerHTML = h), `${bg ? `<img class="bg" src="${bg}"><div class="shade"></div>` : ""}<div class="top"><img src="${wordmark}"><p>Feb 11-14, 2027 &middot; Miami</p></div><div class="in${bg ? "" : " mid"}">${logo ? `<img class="logo" src="${logo}">` : ""}<p class="mark">${c.mark}</p><h1 style="font-size:${size}px">${esc(c.name)}</h1>${c.sub ? `<p class="line">${c.lead}${esc(c.sub)}</p>` : ""}</div>`);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode().catch(() => {}))]));
  await sharp(await page.screenshot()).jpeg({ quality: 76, mozjpeg: true }).toFile(out);
  seen[id] = hash;
  drawn++;
}
await browser.close();
for (const d of ["camps", "art"]) for (const f of fs.readdirSync(`public/og/${d}`)) if (!items.some((c) => c.dir === d && `${c.slug}.jpg` === f)) fs.unlinkSync(`public/og/${d}/${f}`);
fs.writeFileSync(SEEN, JSON.stringify(seen, null, 1) + "\n");
console.log(`${drawn} drawn, ${items.length} in all`);
