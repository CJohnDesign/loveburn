// Screenshots of the restyled public pages, desktop and mobile.
//   node scripts/shots-lb2b.mjs [base url] [out dir] [only: comma list of names]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "https://loveburn.vercel.app";
const out = process.argv[3] ?? new URL("../docs/screenshots/lb2b/", import.meta.url).pathname;
const only = process.argv[4]?.split(",");
mkdirSync(out, { recursive: true });
const pages = [
  ["home", "/"],
  ["tickets", "/tickets"],
  ["new-here", "/new-here"],
  ["theme", "/theme"],
  ["volunteer", "/volunteer"],
  ["camps", "/camps"],
  ["guide", "/guide"],
  ["getting-there", "/getting-there"],
  ["principles", "/principles"],
  ["start", "/start"],
].filter(([n]) => !only || only.includes(n));

const browser = await chromium.launch();
for (const [tag, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: tag === "mobile" ? 2 : 1, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  for (const [name, path] of pages) {
    await p.goto(base + path, { waitUntil: "load" });
    // Lazy images load as the page scrolls.
    await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      scrollTo(0, 0);
      // Images inside folded sections never load, so the wait is capped.
      await Promise.race([Promise.all([...document.images].map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; }))), new Promise((r) => setTimeout(r, 2500))]);
      await document.fonts.ready;
    });
    await p.screenshot({ path: `${out}/${name}-${tag}.jpg`, quality: 78, fullPage: true });
    if (name === "home") await p.screenshot({ path: `${out}/${name}-${tag}-first-screen.jpg`, quality: 82 });
    console.log(name, tag);
  }
  await ctx.close();
}
await browser.close();
