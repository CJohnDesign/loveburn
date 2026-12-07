// Builds small responsive AVIF and WebP files in public/img from the
// originals in public/legacy (see public/legacy/MANIFEST.md for sources).
// Run: pnpm images. Output is committed so the host never resizes anything.
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { readdirSync, existsSync } from "node:fs";

const siteFiles = existsSync("public/legacy/site") ? readdirSync("public/legacy/site") : [];
const resolveSrc = (src) => {
  if (!src.startsWith("site/")) return src;
  const f = siteFiles.find((n) => n.startsWith(src.slice(5)));
  if (!f) throw new Error(`missing original ${src}: run scripts/pull-legacy*.mjs first`);
  return `site/${f}`;
};

const OUT = "public/img";
const jobs = [
  // name, source, widths, optional crop {left, top, width, height} as fractions
  ["hero-tall", "photos/fireworks-over-bay-silhouettes.jpg", [640, 960, 1280, 1600], null, 40],
  ["hero-wide", "photos/fireworks-over-bay-silhouettes.jpg", [960, 1440, 1920, 2560], { top: 0.45, height: 0.5 }, 40],
  ["fire-spinner", "photos/fire-spinner-long-exposure.jpg", [480, 800, 1200, 1600]],
  ["fire-performer", "photos/fire-performer-purple-light.jpg", [480, 800, 1200, 1600]],
  ["dome-fire-line", "photos/dome-stage-fire-line.jpg", [480, 800, 1200, 1600]],
  ["costume-neon", "photos/costumed-participant-neon.jpg", [480, 800, 1200, 1600]],
  ["jellyfish", "photos/jellyfish-light-art.jpg", [480, 800, 1200, 1600]],
  ["dragon-art-car", "photos/dragon-art-car-fire-dancer.jpg", [480, 800, 1026]],
  // Added in LB-2 for the inner pages.
  ["art-car-octopus", "photos/art-car-octopus.jpg", [480, 800, 1200]],
  ["art-car-xuza", "photos/art-car-xuza.jpg", [480, 800, 1200]],
  ["bike-share-rack", "photos/bike-share-rack.jpg", [480, 800, 1200]],
  // Added in LB-2b. Their 2027 poster leads: the art under the lettering is the
  // hero ground (the lettering is real text on the page), and the whole poster
  // is shown as a poster. Volunteer cards are cropped to the photo, no baked text.
  ["hero-art", "graphics/2027-showtime-poster.png", [640, 1122, 1600], { top: 0.425, height: 0.425 }, 46, true],
  ["poster-showtime", "graphics/2027-showtime-poster.png", [480, 800, 1122]],
  ["fireworks", "photos/fireworks-over-bay-silhouettes.jpg", [640, 1200, 1920], { top: 0.3, height: 0.62 }],
  ["volunteer-crew", "photos/volunteer-heavy-equipment.jpg", [480, 800], { left: 0.3, width: 0.7, top: 0.13, height: 0.55 }],
  ["volunteer-lnt", "photos/volunteer-lnt-crew.jpg", [480, 800], { left: 0.3, width: 0.7, top: 0.08, height: 0.6 }],
  ["volunteer-night", "photos/volunteer-production-team.jpg", [480, 800], { left: 0.2, width: 0.8, top: 0.15, height: 0.61 }],
  // Added in LB-2c from the full pull (public/legacy/site, see INDEX.json for each
  // source URL, tag and credit). "site/<prefix>" resolves to the hashed file name.
  // Crops remove lettering or frames baked into the file, so only the photo shows.
  ["heart-sculpture", "site/03d95270", [480, 800, 1280]],
  ["drone-camps", "site/fdbc64dd", [480, 800, 1280]],
  ["build-domes", "site/d1a475b8", [480, 800, 1280]],
  ["sphere-sculpture", "site/94691d3b", [480, 800, 1280], { top: 0.04, height: 0.92 }],
  ["camp-tent-night", "site/c3a386a2", [480, 662], { left: 0.02, width: 0.98 }],
  ["bay-water", "site/248bea34", [480, 800, 1200, 2000]],
  ["bay-lookout", "site/c0d21b4a", [480, 800, 1200, 2000]],
  ["photographer-bay", "site/fd01cf9d", [480, 800, 1200]],
  ["night-shore", "site/339c4551", [800, 1600, 3072]],
  ["aerial-site", "site/11957f2a", [800, 1200]],
  ["poof-dragon", "site/2ac536f5", [480, 800, 1200, 1880], { left: 0.005, width: 0.99, top: 0.005, height: 0.93 }],
  ["scrubby-bubbles", "site/d675fd94", [480, 800, 1200, 1880], { left: 0.005, width: 0.99, top: 0.005, height: 0.94 }],
  ["sparky-unicorn", "site/7a8ac9fc", [480, 800, 1200, 1814]],
  ["art-car-steampunkin", "photos/art-car-steampunkin.jpg", [480, 800, 1338]],
  ["excavator-lights", "site/22842bc5", [480, 736], { height: 0.82 }],
  ["rv-pumpout", "site/7d9c207d", [480, 800, 1024]],
  ["performer-shakti", "site/600c19ab", [480, 800, 1050], { left: 0.14, width: 0.73, top: 0.2, height: 0.62 }],
  ["costume-hats", "site/e84d7958", [480, 560], { left: 0.4, width: 0.45 }],
  ["art-awarded", "photos/art-awarded-collage.jpg", [480, 800, 1280]],
  ["arts-2024", "photos/2024-interactive-arts-collage.jpg", [480, 800, 1080]],
  ["theme-2023", "site/65bf3614", [480, 800, 1640]],
  ["theme-2024", "site/a7e6c404", [480, 800, 1527]],
  ["theme-2025", "site/6dc43507", [480, 800, 1600]],
  ["theme-2026", "site/b565adb2", [480, 800, 1600]],
  ["theme-2026-marionette", "site/679ef97a", [480, 800, 1200]],
  ["poster-early-bird", "site/95d82220", [480, 800, 1254]],
  ["poster-calling-artists", "site/43fb72d8", [480, 800, 1122]],
  ["poster-ticket-sales", "site/362662f6", [480, 800, 1254]],
  ["dmv-badge", "site/3793874c", [320, 640, 1254]],
  ["map-2026", "site/7305f835", [800, 1600, 2400]],
  ["map-2026-camps", "site/9181843f", [800, 1600, 2400]],
  ["map-context", "site/9d5a73ba", [640, 1085]],
  ["map-zones", "site/7029f8ca", [800, 1600, 2400]],
  ["map-2025", "site/d13bf66f", [800, 1800]],
  // Their heart mark as a repeating tile: one quarter of the 4 by 4 sheet.
  ["orn-hearts", "site/c1a57765", [188, 376], { width: 0.25, height: 0.25 }],
];
const logos = [
  ["mark-ringleader", "logo/loveburn-2027-heart-tophat-mustache.png", [64, 128, 256, 512]],
  ["mark-profile", "logo/loveburn-2027-heart-tophat-profile.png", [256, 512, 900]],
  ["wordmark-flame", "logo/loveburn-wordmark-flame.png", [480, 960, 1600]],
];

await mkdir(OUT, { recursive: true });
const meta = {};

for (const [name, rawSrc, widths, crop, q, upscale] of jobs) {
  const src = resolveSrc(rawSrc);
  let input = path.join("public/legacy", src);
  if (crop) {
    const o = await sharp(input).metadata();
    input = await sharp(input)
      .extract({
        left: Math.round(o.width * (crop.left ?? 0)),
        top: Math.round(o.height * (crop.top ?? 0)),
        width: Math.round(o.width * (crop.width ?? 1)),
        height: Math.round(o.height * (crop.height ?? 1)),
      })
      .toBuffer();
  }
  const m = await sharp(input).metadata();
  const { dominant } = await sharp(input).stats();
  meta[name] = {
    width: m.width,
    height: m.height,
    widths: widths.filter((w) => upscale || w <= m.width),
    color: `rgb(${Math.round(dominant.r * 0.45)},${Math.round(dominant.g * 0.45)},${Math.round(dominant.b * 0.45)})`,
    source: `/legacy/${src}`,
  };
  for (const w of meta[name].widths) {
    if (existsSync(`${OUT}/${name}-${w}.avif`) && existsSync(`${OUT}/${name}-${w}.webp`) && !process.argv.includes("--force")) continue;
    const base = sharp(input).rotate().resize({ width: w, kernel: "lanczos3" });
    await base.clone().avif({ quality: q ?? 48, effort: 6 }).toFile(`${OUT}/${name}-${w}.avif`);
    await base.clone().webp({ quality: q ? 60 : 70 }).toFile(`${OUT}/${name}-${w}.webp`);
  }
  console.log("photo", name, meta[name].widths.join(","));
}

for (const [name, src, widths] of logos) {
  const input = path.join("public/legacy", src);
  const trimmed = await sharp(input).trim().toBuffer();
  const m = await sharp(trimmed).metadata();
  meta[name] = { width: m.width, height: m.height, widths, source: `/legacy/${src}` };
  for (const w of widths) {
    await sharp(trimmed).resize({ width: w }).webp({ quality: 86, alphaQuality: 90 }).toFile(`${OUT}/${name}-${w}.webp`);
  }
  console.log("logo", name, widths.join(","));
}

// Icons from their 2027 mark.
const icon = path.join("public/legacy", "logo/loveburn-2027-heart-tophat-mustache.png");
await sharp(icon).resize(64, 64, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile("app/icon.png");
await sharp(icon).resize(180, 180, { fit: "contain", background: "#070504" }).png().toFile("app/apple-icon.png");

await writeFile("lib/images.json", JSON.stringify(meta, null, 2) + "\n");
console.log("wrote lib/images.json");
