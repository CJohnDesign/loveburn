// Frames of the show. Usage: node scripts/shots-show.mjs [base] [out dir]
// Films the curtain, then stops at points down the home page, at desktop and phone size, then a few inner pages.
import { chromium } from "playwright";
import fs from "node:fs";
const BASE = (process.argv[2] || "https://loveburn.vercel.app").replace(/\/$/, "");
const OUT = process.argv[3] || "docs/screenshots/showtime";
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
for (const [tag, vp, mobile] of [["d", { width: 1440, height: 900 }, false], ["m", { width: 390, height: 844 }, true]]) {
  const ctx = await b.newContext({ viewport: vp, hasTouch: mobile, isMobile: mobile });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && console.log(tag, "console:", m.text().slice(0, 300)));
  page.on("pageerror", (e) => console.log(tag, "ERROR", e.message.slice(0, 300)));
  const shot = (n) => page.screenshot({ path: `${OUT}/${tag}-${n}.jpg`, type: "jpeg", quality: 70 });
  await page.goto(BASE + "/", { waitUntil: "load" });
  await page.waitForTimeout(500);
  await shot("00-curtain");
  await page.waitForTimeout(1100);
  await shot("01-parting");
  for (const n of ["01b", "01c"]) { await page.waitForTimeout(350); await shot(n + "-opening"); }
  await page.waitForTimeout(3300);
  await shot("02-bill");
  const marks = await page.evaluate(() => {
    const top = (s) => document.querySelector(s).getBoundingClientRect().top + scrollY;
    const span = (s) => document.querySelector(s).offsetHeight - innerHeight;
    const o = span(".act-open"), p = top(".parade"), ps = span(".parade");
    return { "03-apart": o * 0.16, "04-burn": o * 0.36, "05-burn2": o * 0.47, "06-slam": o * 0.7, "07-what": o * 0.97, "08-tix": top(".tix"), "09-parade": p + ps * 0.02, "10-parade2": p + ps * 0.45, "11-parade3": p + ps, "12-movie": top(".cinema") + 120, "13-guide": top(".sky"), "14-foot": 1e7 };
  });
  for (const [n, y] of Object.entries(marks)) {
    await page.evaluate((y) => scrollTo(0, y), y);
    await page.waitForTimeout(n === "08-tix" ? 3000 : 1700);
    await shot(n);
  }
  console.log(tag, "side scroll:", await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1));
  for (const p of ["/tickets", "/art", "/volunteer"]) {
    await page.goto(BASE + p, { waitUntil: "load" });
    await page.waitForTimeout(2300);
    await shot("p" + p.replace(/\//g, "-"));
    await page.evaluate(() => scrollTo(0, innerHeight * 0.95));
    await page.waitForTimeout(1900);
    await shot("p" + p.replace(/\//g, "-") + "-2");
  }
  await ctx.close();
}
await b.close();
