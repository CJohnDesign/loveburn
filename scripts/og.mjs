// Builds one 1200x630 share image per page in public/og, in the layout of the
// page heads: photo, script line, gold title, flourish, one short line.
// Words come from lib/sitemap.json (titles) and lib/share.json (line, photo, crop).
// Run after changing either: pnpm og [path ...]. Output is committed.
// Needs Google Chrome (or CHROME=/path/to/chrome) and a connection for the fonts.
// crop is [left, top, width] as fractions of the original; the height follows.
// The home page keeps public/og.jpg, their 2027 poster.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const read = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const share = read("lib/share.json");
const images = read("lib/images.json");
const { pages, groups } = read("lib/sitemap.json");
const CUT = ["hero-art", "fireworks", "volunteer-crew", "volunteer-lnt", "volunteer-night", "performer-shakti"];
const W = 1200, H = 630;
const only = process.argv.slice(2);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lb-og-"));
fs.mkdirSync("public/og", { recursive: true });
const data = (buf, type) => `data:image/${type};base64,${buf.toString("base64")}`;
const wordmark = data(fs.readFileSync("public/img/wordmark-flame-960.webp"), "webp");

async function ground({ photo, crop }) {
  // The original when the repo has it, else the largest cut in public/img. CUT
  // names the ones whose original carries lettering that images.mjs crops away.
  const original = "public" + images[photo].source;
  const cut = CUT.includes(photo) || !fs.existsSync(original);
  const src = cut ? `public/img/${photo}-${images[photo].widths.at(-1)}.webp` : original;
  if (!crop) return { logo: data(await sharp(src).resize({ height: 330 }).png().toBuffer(), "png") };
  const m = await sharp(src).metadata();
  const [l, t, w] = crop;
  const width = Math.min(Math.round(w * m.width), m.width - Math.round(l * m.width));
  const height = Math.min(Math.round((width * H) / W), m.height);
  const left = Math.round(l * m.width);
  const top = Math.min(Math.round(t * m.height), m.height - height);
  const buf = await sharp(src).extract({ left, top, width, height }).resize(W, H, { fit: "cover" }).flatten({ background: "#070504" }).jpeg({ quality: 95 }).toBuffer();
  return { bg: data(buf, "jpeg") };
}

const html = ({ mark, title, line, bg, logo }) => {
  const size = title.length <= 8 ? 128 : title.length <= 14 ? 104 : title.length <= 20 ? 82 : 66;
  return `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lobster&family=Montserrat:wght@600;700&family=Rye&display=block">
<style>
*{margin:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:radial-gradient(60% 90% at 50% 0%,rgba(66,10,130,.75),transparent 75%),#070504;color:#FBF2E0;text-align:center;font-family:Montserrat}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.logo{position:absolute;left:50%;top:18px;height:290px;transform:translateX(-50%)}
.shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(7,5,4,.97) 0%,rgba(7,5,4,.86) 34%,rgba(7,5,4,.42) 62%,rgba(7,5,4,.12) 78%,rgba(7,5,4,.82) 100%)}
.top{position:absolute;left:48px;right:48px;top:34px;display:flex;justify-content:space-between;align-items:center}
.top img{height:60px;filter:drop-shadow(0 0 5px rgba(0,0,0,.95)) drop-shadow(0 2px 10px rgba(0,0,0,.8))}
.top p{font-weight:700;font-size:22px;letter-spacing:.12em;text-transform:uppercase;text-shadow:0 1px 8px #000,0 0 3px #000}
.in{position:absolute;left:56px;right:56px;bottom:40px}
.mark{font-family:Lobster;font-size:42px;line-height:1.15;color:#FFD772;text-shadow:0 1px 10px #000}
h1{font-family:Rye;font-weight:400;font-size:${size}px;line-height:1.04;letter-spacing:.01em;text-transform:uppercase;text-wrap:balance;padding:.06em 0;background:linear-gradient(180deg,#FFD772 0%,#EFA625 46%,#B95A07 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 .035em 0 #3d1a03) drop-shadow(0 .12em .3em rgba(0,0,0,.55))}
svg{display:block;width:220px;margin:12px auto;color:#EFA625}
.line{font-weight:600;font-size:32px;line-height:1.3;text-wrap:balance;text-shadow:0 1px 10px #000}
</style>
${bg ? `<img class="bg" src="${bg}">` : `<img class="logo" src="${logo}">`}<div class="shade"${logo ? ' style="background:none"' : ""}></div>
<div class="top"><img src="${wordmark}"><p>Feb 11-14, 2027 &middot; Miami</p></div>
<div class="in">${mark ? `<p class="mark">${esc(mark)}</p>` : ""}<h1>${esc(title)}</h1>
<svg viewBox="0 0 240 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 12h78c8 0 12-3 12-7s-5-5-7-2 1 6 5 6"/><path d="M236 12h-78c-8 0-12-3-12-7s5-5 7-2-1 6-5 6"/><path d="M120 5l7 7-7 7-7-7z" fill="currentColor" stroke="none"/><circle cx="102" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="138" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>
<p class="line">${esc(line)}</p></div>`;
};

for (const p of pages) {
  if (p.path === "/" || (only.length && !only.includes(p.path))) continue;
  const s = share[p.path];
  if (!s?.line || !s.photo) throw new Error(`lib/share.json: ${p.path} needs a line and a photo`);
  const group = groups.find((g) => g.key === p.group).label;
  const name = p.path.slice(1).replaceAll("/", "-");
  const page = path.join(tmp, name + ".html"), png = path.join(tmp, name + ".png");
  fs.writeFileSync(page, html({ mark: group === p.title ? "" : group, title: p.title, line: s.line, ...(await ground(s)) }));
  // A profile of its own, so it never touches an open Chrome.
  execFileSync(CHROME, ["--headless=new", `--user-data-dir=${path.join(tmp, "profile")}`, "--hide-scrollbars", "--force-device-scale-factor=1", `--window-size=${W},${H + 200}`, "--virtual-time-budget=8000", `--screenshot=${png}`, pathToFileURL(page).href], { stdio: "ignore", timeout: 60000 });
  const out = `public/og/${name}.jpg`;
  await sharp(png).extract({ left: 0, top: 0, width: W, height: H }).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
  console.log(out, Math.round(fs.statSync(out).size / 1024) + " KB");
}
fs.rmSync(tmp, { recursive: true, force: true });
