// LB-4 walkthrough video: a vertical capture of the concept at phone width, scrolling page by page.
// One video job at a time on this Mac. Run it under the shared lock:
//   VIDEO_RENDER_LOCK_HELD=1 /usr/bin/lockf -k ~/.cache/video-render.lock node scripts/video-lb4.mjs <out.mp4> [base url]
// Frames are real screenshots (405x720 CSS px at 2.667x = 1080x1920), 30 per second, then one ffmpeg encode.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const OUT = process.argv[2];
if (!OUT) { console.error('usage: node scripts/video-lb4.mjs <out.mp4> [base url]'); process.exit(1); }
const BASE = (process.argv[3] || 'https://loveburn.vercel.app').replace(/\/$/, '');
const FPS = 30, HOLD = 0.7, SPEED = 520; // px per second, tops
// [path, seconds]
const PLAN = [['/', 24], ['/tickets', 12], ['/new-here', 8], ['/camps', 8], ['/volunteer', 8], ['/map', 7], ['/history', 7], ['/start/volunteer', 6]];
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lb4-frames-'));
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 405, height: 720 }, deviceScaleFactor: 1080 / 405, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' });
const page = await ctx.newPage();
let n = 0;
const snap = async () => { await page.screenshot({ path: path.join(dir, `f${String(n++).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 88 }); };
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
for (const [p, secs] of PLAN) {
  await page.goto(BASE + p, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
  // Load every lazy image first, so nothing pops in on camera.
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 70)); } scrollTo(0, 0); });
  await page.waitForTimeout(500);
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const move = secs - HOLD * 2;
  const dist = Math.min(max, SPEED * move);
  for (let i = 0; i < HOLD * FPS; i++) await snap();
  const frames = Math.round(move * FPS);
  for (let i = 1; i <= frames; i++) { await page.evaluate((y) => scrollTo(0, y), Math.round(dist * ease(i / frames))); await snap(); }
  for (let i = 0; i < HOLD * FPS; i++) await snap();
  console.log(p, 'frames so far', n, 'scrolled', Math.round(dist), 'of', max);
}
await b.close();
fs.mkdirSync(path.dirname(OUT), { recursive: true });
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, 'f%05d.jpg'), '-vf', 'scale=1080:1920:flags=lanczos', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], { stdio: 'inherit' });
fs.rmSync(dir, { recursive: true, force: true });
console.log('wrote', OUT, n, 'frames', (n / FPS).toFixed(1), 's');
