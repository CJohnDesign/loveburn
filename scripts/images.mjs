// Builds small responsive AVIF and WebP files in public/img from the
// originals in public/legacy (see public/legacy/MANIFEST.md for sources).
// Run: pnpm images. Output is committed so the host never resizes anything.
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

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
];
const logos = [
  ["mark-ringleader", "logo/loveburn-2027-heart-tophat-mustache.png", [64, 128, 256, 512]],
  ["mark-profile", "logo/loveburn-2027-heart-tophat-profile.png", [256, 512, 900]],
  ["wordmark-flame", "logo/loveburn-wordmark-flame.png", [480, 960, 1600]],
];

await mkdir(OUT, { recursive: true });
const meta = {};

for (const [name, src, widths, crop, q, upscale] of jobs) {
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
