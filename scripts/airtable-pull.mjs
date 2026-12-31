// Pulls Love Burn's public Airtable views into the site. Airtable is the data
// source for every list on it: camps, art, crew and the event schedule.
// Run: node scripts/airtable-pull.mjs   Writes lib/{camps,art,crew,events}.json
// and copies the pictures to public/camps, public/art and public/crew.
//
// The team edits Airtable. This reads it, never writes to it.
// - Addresses are kept by Airtable record id: a renamed camp or piece keeps its
//   page and its old address is added to `was`, which redirects.
// - One that leaves its list keeps its page, marked `gone`.
// - Images are copied, because Airtable's file links expire. Already copied
//   images are not downloaded again. LOOK AT EVERY NEW ONE before you push:
//   node scripts/airtable-sheet.mjs. See docs/AIRTABLE.md.
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const YEAR = 2027;
const VIEWS = {
  camps: "appPFpEUsroLJZiWX/shr7zB5ch5Gp7TZsz",
  campText: "appPFpEUsroLJZiWX/shrmiTuHTK1LEIFQj",
  art: "appZEXWPCFtaKm6NA/shr2eIKY9OLiaDAMa",
  artText: "appZEXWPCFtaKm6NA/shr1OeKiEhpUKIwkf",
  crew: "shrvRDugnDzc6bYmm",
  workshops: "appymoMM8GAdlplDS/shrCcg8XlDX1jitCk",
  music: "appymoMM8GAdlplDS/shrlutwNgZeM3to7D",
  calendar: "appymoMM8GAdlplDS/shrL5fyowTQ7LzWxZ",
};
// Views whose pictures are used. The others are read for their words only.
const WITH_FILES = new Set(["camps", "art", "crew"]);
const OUT = "lib/camps.json";
const DIRS = { camps: "public/camps", art: "public/art", crew: "public/crew" };
const MAX_PHOTOS = 6;
const RESERVED = new Set(JSON.parse(fs.readFileSync("lib/sitemap.json", "utf8")).pages.filter((p) => p.path.startsWith("/camps/")).map((p) => p.path.split("/")[2]));
// Ours, by hand. `hide`: pictures that never go on the site, by Airtable file id.
// `camps`: { "<slug>": { about, approved, lead } } until Airtable has fields for
// them; `lead` is the picture that opens the page.
const { hide: HIDE, center: CENTER, camps: NOTES } = JSON.parse(fs.readFileSync("content/airtable.json", "utf8"));

// Airtable serves a file only through a short-lived signed link. The first few
// hundred come with the data, the rest as the list is scrolled.
const signed = {};
async function readViews() {
  const browser = await chromium.launch();
  const out = {};
  for (const [key, view] of Object.entries(VIEWS)) {
    const page = await browser.newPage({ viewport: { width: 1500, height: 1000 } });
    page.on("response", async (r) => {
      if (!/readSignedAttachmentUrls/.test(r.url())) return;
      const j = await r.json().catch(() => null);
      Object.assign(signed, j?.data?.signedUserContentUrls ?? j?.data ?? {});
    });
    // Ask for JSON in place of Airtable's packed format.
    await page.route(/readSharedViewData/, (r) => r.continue({ url: r.request().url().replace("allowMsgpackOfResult%22%3Atrue", "allowMsgpackOfResult%22%3Afalse") }));
    const got = page.waitForResponse(/readSharedViewData/, { timeout: 45000 });
    await page.goto(`https://airtable.com/embed/${view}?viewControls=on`, { waitUntil: "domcontentloaded" });
    const { data } = await (await got).json();
    const name = Object.fromEntries(data.table.columns.map((c) => [c.id, c.name]));
    // A choice is stored as an id. Turn it into its word.
    const choice = Object.assign({}, ...data.table.columns.map((c) => c.typeOptions?.choices ?? {}));
    const word = (v) => (Array.isArray(v) ? v.map(word) : (typeof v === "string" && choice[v]?.name) || v);
    Object.assign(signed, data.table.signedUserContentUrls);
    out[key] = data.table.rows.map((r) => ({ id: r.id, ...Object.fromEntries(Object.entries(r.cellValuesByColumnId ?? {}).map(([k, v]) => [name[k], word(v)])) }));
    if (!WITH_FILES.has(key)) {
      console.log(`${key}: ${out[key].length} rows`);
      await page.close();
      continue;
    }
    const files = out[key].flatMap((r) => Object.values(r).filter(Array.isArray).flat()).map((a) => a.fullThumbUrl).filter(Boolean);
    const left = () => files.filter((f) => !signed[f]).length;
    await page.waitForTimeout(4000);
    await page.mouse.move(700, 600);
    for (let i = 0; i < 120 && left(); i++) {
      await page.mouse.wheel(0, 600);
      await page.waitForTimeout(350);
    }
    await page.waitForTimeout(1500);
    console.log(`${key}: ${out[key].length} rows, ${files.length} files, ${left()} without a link`);
    await page.close();
  }
  await browser.close();
  return out;
}

const tidy = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
// Long text comes as a list of edits. Contact details never go on a page.
const prose = (v) =>
  (typeof v === "string" ? v : (v?.documentValue ?? []).map((d) => (typeof d.insert === "string" ? d.insert : "")).join(""))
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "").replace(/(\+?1[ .-]?)?\(?\b\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b/g, "")
    .split(/\n+/).map((l) => l.replace(/\s+/g, " ").trim()).filter((l) => l && !/^(#[\p{L}\p{N}_]+[\s,]*)+$/u.test(l) && !/^(e-?mail|phone|contact)\s*:?$/i.test(l)).join("\n");
const nameOf = (s) => tidy(tidy(s).replace(/^\d\d-/, "").replace(/\(\s*duplicate\s*\)/i, ""));
const ascii = (s) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "");
const slugOf = (s) => ascii(s.replace(/\([^)]*\)/g, "")).toLowerCase().replace(/&/g, " and ").replace(/['’*]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "camp";
const key = (s) => ascii(tidy(s)).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "").replace(/^the/, "");

const REGIONS = [
  ["South Florida", /miami|myami|lauderdale|hollywood|boca|delray|boynton|palm beach|pompano|deerfield|davie|jupiter|palm city|south florida|sofla|broward|\bdade|lake worth/i],
  ["Tampa Bay", /tampa|\bst\.? ?pete|saint petersburg|sarasota|hillsborough|plant city/i],
  ["Central Florida", /orlando|cape canaveral|cocoa|melbourne|merritt|space coast|central,? f|winter haven|villages/i],
  ["New York", /new york|\bnyc\b|\bny\b|brooklyn|tri-?state|hudson valley/i],
  ["Georgia", /atlanta|georgia|savannah|\bGA\b/],
  ["Carolinas", /carolina|\bNC\b|\bSC\b|asheville|(?<!port )charlotte|charleston/i],
  ["DC area", /washington,? d|\bDC\b|maryland|virginia/i],
  ["California", /california|\bCA\b|los [aá]ngeles|san fran|\bSF\b|bay area/i],
  ["Colorado", /colorado|denver|boulder|telluride|\bCO\b/],
  ["Chicago", /chicago/i],
  ["Philadelphia", /phil(ly|adelphia)|pennsylvania|\bPA\b/],
];

function linksOf(raw) {
  const text = tidy(raw);
  const found = [];
  for (const m of text.matchAll(/(?:https?:\/\/)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s,]*)?/gi)) found.push(/^https?:/i.test(m[0]) ? m[0] : `https://${m[0]}`);
  for (const m of text.matchAll(/(?:\bIG|instagram)\s+@([\w.]+)/gi)) found.push(`https://www.instagram.com/${m[1]}/`);
  const out = [];
  for (const f of found) {
    let u;
    try { u = new URL(f); } catch { continue; }
    if (/(^|\.)theloveburn\.com$/.test(u.hostname)) continue;
    for (const p of [...u.searchParams.keys()]) if (/^(utm_|igsh|fbclid|stkn|hl$|ht$)/.test(p)) u.searchParams.delete(p);
    const host = u.hostname.replace(/^www\./, "");
    const label = host === "instagram.com" ? "Instagram" : host === "facebook.com" ? "Facebook" : host;
    if (!out.some((l) => l.href === u.href)) out.push({ label, href: u.href });
  }
  return out;
}

const pics = (v) => (Array.isArray(v) ? v : []).filter((a) => /^image\//.test(a.type) && a.fullThumbUrl);
const shown = (list) => list.filter((a) => !HIDE[a.id]);
const uniq = (list) => list.filter((a, i) => list.findIndex((b) => b.filename === a.filename && b.size === a.size) === i);

const want = new Set();
const jobs = [];
// Two sizes, AVIF. Returns what the page needs: file name, size, colour under it.
function image(a, kind, dir = "camps") {
  const file = a.id;
  want.add(file);
  const rec = { file, w: a.fullThumbWidth || a.width || 800, h: a.fullThumbHeight || a.height || 800, color: "#1c0f0a" };
  jobs.push({ rec, url: signed[a.fullThumbUrl] ?? a.fullThumbUrl, kind, dir: DIRS[dir] });
  return rec;
}

async function copy({ rec, url, kind, dir }, known) {
  const big = path.join(dir, `${rec.file}-960.avif`);
  const small = path.join(dir, `${rec.file}-420.avif`);
  const wide = path.join(dir, `${rec.file}-1600.avif`);
  const old = known.get(rec.file);
  if (old && kind === "face" && fs.existsSync(small)) return Object.assign(rec, old);
  if (old && fs.existsSync(big) && fs.existsSync(small) && (kind !== "lead" || old.wide === false || fs.existsSync(wide))) return Object.assign(rec, old);
  let buf;
  for (let i = 0; i < 3 && !buf; i++) {
    const r = await fetch(url, { signal: AbortSignal.timeout(45000) }).catch(() => null);
    if (r?.ok) buf = Buffer.from(await r.arrayBuffer());
  }
  if (!buf) return (rec.bad = true);
  try {
    const src = sharp(buf).rotate();
    if (kind === "face") {
      await src.resize(420, 520, { fit: "cover", position: CENTER.includes(rec.file) ? "centre" : "attention" }).avif({ quality: 50, effort: 3 }).toFile(small);
      return Object.assign(rec, { w: 420, h: 520 });
    }
    const o = await src.clone().resize({ width: 960, height: 1200, fit: "inside", withoutEnlargement: true }).avif({ quality: 50, effort: 3 }).toFile(big);
    await src.clone().resize({ width: 420, height: 560, fit: "inside", withoutEnlargement: true }).avif({ quality: 48, effort: 3 }).toFile(small);
    // The picture that opens a page fills the screen, so it gets a larger cut.
    if (kind === "lead") {
      const m = await src.clone().toBuffer({ resolveWithObject: true });
      rec.wide = m.info.width > 1100;
      if (rec.wide) await src.clone().resize({ width: 1600, height: 1800, fit: "inside", withoutEnlargement: true }).avif({ quality: 46, effort: 3 }).toFile(wide);
    }
    rec.w = o.width;
    rec.h = o.height;
    const { dominant: d } = await src.clone().flatten({ background: "#120a07" }).stats();
    rec.color = "#" + [d.r, d.g, d.b].map((x) => x.toString(16).padStart(2, "0")).join("");
    if (kind === "logo") rec.clear = (await src.metadata()).hasAlpha && !(await src.stats()).isOpaque;
  } catch {
    rec.bad = true;
  }
}

const load = (f, k) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8"))[k] : []);
const before = load(OUT, "camps");
const artBefore = load("lib/art.json", "art");
const crewBefore = load("lib/crew.json", "crew");
const known = new Map([...before, ...artBefore].flatMap((c) => [c.logo, ...c.photos]).concat(crewBefore.map((p) => p.face)).filter(Boolean).map((i) => [i.file, i]));
const raw = await readViews();
if (raw.camps.length < 50) throw new Error(`Only ${raw.camps.length} camps came back. Nothing changed.`);
for (const d of Object.values(DIRS)) fs.mkdirSync(d, { recursive: true });
const about = new Map(raw.campText.map((r) => [r.id, prose(r.TCDescription)]));

// Entries marked duplicate, or with the same name, become one camp.
const merged = new Map();
for (const r of [...raw.camps].sort((a, b) => /duplicate/i.test(a.TCYear) - /duplicate/i.test(b.TCYear))) {
  const k = key(nameOf(r.TCYear));
  const m = merged.get(k);
  if (!m) merged.set(k, { ids: [r.id], name: nameOf(r.TCYear), from: tidy(r.TCFromWhere), web: tidy(r.TCWebsite), logo: pics(r.TCLogo), photos: pics(r.TCImages) });
  else {
    m.ids.push(r.id);
    m.from ||= tidy(r.TCFromWhere);
    m.web ||= tidy(r.TCWebsite);
    m.logo.push(...pics(r.TCLogo));
    m.photos.push(...pics(r.TCImages));
  }
}

const taken = new Set([...RESERVED, ...before.flatMap((c) => [c.slug, ...c.was])]);
const camps = [];
for (const m of merged.values()) {
  const old = before.find((c) => c.ids.some((id) => m.ids.includes(id)));
  const base = slugOf(m.name);
  let slug = old?.slug;
  const was = [...(old?.was ?? [])];
  if (!slug || (old.name !== m.name && base !== old.slug && !taken.has(base))) {
    if (slug) was.push(slug);
    slug = base;
    for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
    taken.add(slug);
  }
  const logos = shown(uniq(m.logo));
  const note = NOTES[slug] ?? {};
  camps.push({
    ids: m.ids, slug, was: was.filter((s) => s !== slug), name: m.name,
    from: /^love burn$/i.test(m.from) ? "" : m.from.replace(/[.,;\s]+$/, ""),
    regions: REGIONS.filter(([, re]) => re.test(m.from)).map(([r]) => r),
    about: note.about ?? m.ids.map((id) => about.get(id)).find(Boolean) ?? "", approved: note.approved ?? false,
    links: linksOf(m.web),
    logo: logos[0] ? image(logos[0], "logo") : null,
    photos: shown(uniq(m.photos).slice(0, MAX_PHOTOS))
      .sort((a, b) => (b.id === note.lead) - (a.id === note.lead))
      .map((a, i) => image(a, i ? "photo" : "lead")),
    art: [], key: key(m.name),
  });
}

// Art projects name their camp in free text. Match on the whole name, or on a
// long enough part of it. No match: the piece has its page and names no camp.
let matched = 0;
const artText = new Map(raw.artText.map((r) => [r.id, r]));
const artTaken = new Set(artBefore.flatMap((c) => [c.slug, ...c.was]));
const art = [];
for (const a of raw.art) {
  const artist = tidy(a["Artist Name"]);
  if (/duplicate/i.test(artist) || /duplicate/i.test(a["Year - Art Project Title"])) continue;
  const more = artText.get(a.id) ?? {};
  const parts = [a["Theme Camp Affiliation"], ...tidy(a["Theme Camp Affiliation"]).split(/\s*(?:,|\/|&|\band\b)\s*/)].map((s) => key(String(s ?? "").replace(/\s*(art )?support camp$/i, ""))).filter((s) => s.length > 2);
  let hits = camps.filter((c) => parts.some((p) => p === c.key || p === c.key.replace(/^camp|camp$/g, "") || (p.length >= 7 && c.key.startsWith(p)) || (c.key.length >= 8 && p.includes(c.key))));
  if (hits.length > 3) hits = [];
  if (hits.length) matched++;
  const title = nameOf(a["Year - Art Project Title"]);
  const old = artBefore.find((x) => x.id === a.id);
  const base = slugOf(title);
  let slug = old?.slug;
  const was = [...(old?.was ?? [])];
  if (!slug || (old.name !== title && base !== old.slug && !artTaken.has(base))) {
    if (slug) was.push(slug);
    slug = base;
    for (let n = 2; artTaken.has(slug); n++) slug = `${base}-${n}`;
    artTaken.add(slug);
  }
  const photos = shown(uniq(pics(a["ART PROJECT PHOTOS:"])).slice(0, 4));
  const logo = shown(pics(a["Logos or Images"]))[0];
  const ig = tidy(more["Social Media Handle - Instagram"]);
  const handle = ig.match(/^@?([\w.]{3,30})$/)?.[1];
  const links = [...(handle && !/^(n.?a|none|tbd)$/i.test(handle) ? [{ label: "Instagram", href: `https://www.instagram.com/${handle}/` }] : linksOf(ig)), ...linksOf(tidy(more["Facebook Page for Art Project"])).filter((l) => l.label === "Facebook")];
  art.push({ id: a.id, slug, was: was.filter((s) => s !== slug), name: title, artist, about: prose(more["Public Post"]), links, camps: hits.map((c) => c.slug), logo: logo && !photos.some((p) => p.id === logo.id) ? image(logo, "logo", "art") : null, photos: photos.map((p, i) => image(p, i ? "photo" : "lead", "art")) });
}

// The crew. Playa name, team, portrait and favorite quote. Home towns and
// personal histories stay in Airtable.
const crew = raw.crew.map((p) => {
  const face = shown(pics(p["VOL:Headshot"]))[0];
  const quote = prose(p["VOL:Fave Quote"] ?? "").replace(/\n/g, " ");
  return { id: p.id, name: tidy(p["VOL:Name-Playa"]), team: (p["VOL:Dept-Current"] ?? []).map((d) => tidy(d.foreignRowDisplayName)).join(", "), quote: quote.length > 240 || /fuck|cunt/i.test(quote) ? "" : quote, face: face ? image(face, "face", "crew") : null };
}).filter((p) => p.name);

// This year's events only. An old list is never shown as if it were current:
// with none for this year the page says "coming soon".
const events = new Map();
for (const e of [...raw.workshops, ...raw.music, ...raw.calendar]) {
  const start = e["Planned Start Time and Date"];
  if (!start || new Date(start).getUTCFullYear() !== YEAR) continue;
  const old = events.get(e.id) ?? {};
  events.set(e.id, { id: e.id, name: tidy(e["Workshop or Music Set Name"]), start, end: e["Planned End Time"] ?? old.end ?? null, where: tidy(e["EVENT LOCATION"]) || old.where || "", camp: tidy(e["Theme Camp Affiliation"]) || old.camp || "", by: tidy(e.Artist) || old.by || "", type: tidy(e.Type) || old.type || "", about: prose(e.About) || old.about || "" });
}

let done = 0;
const queue = [...jobs];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let j; (j = queue.shift()); ) {
    await copy(j, known);
    if (++done % 100 === 0) console.log(`${done}/${jobs.length} images`);
  }
}));
const ok = (i) => i && !i.bad;
const byName = (a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base", ignorePunctuation: true });
for (const c of [...camps, ...art]) {
  delete c.key;
  if (!ok(c.logo)) c.logo = null;
  c.photos = c.photos.filter(ok);
}
for (const p of crew) if (!ok(p.face)) p.face = null;
// A camp page shows its art by title, artist and one picture.
for (const c of camps) c.art = art.filter((a) => a.camps.includes(c.slug)).sort(byName).map((a) => ({ slug: a.slug, title: a.name, artist: a.artist, image: a.photos[0] ?? a.logo }));
// Off the list this time: the page stays up so shared links keep working.
const keep = (old, now) => {
  for (const c of old) if (!now.some((n) => n.slug === c.slug)) {
    now.push({ ...c, gone: true });
    for (const i of [c.logo, ...c.photos]) if (i) want.add(i.file);
  }
};
keep(before, camps);
keep(artBefore, art);
const cut = /-(420|960|1600)\.avif$/;
for (const d of Object.values(DIRS)) for (const f of fs.readdirSync(d)) if (cut.test(f) && !want.has(f.replace(cut, ""))) fs.unlinkSync(path.join(d, f));

const save = (f, o) => fs.writeFileSync(f, JSON.stringify({ year: YEAR, readOn: new Date().toISOString().slice(0, 10), ...o }, null, 1) + "\n");
save(OUT, { camps: camps.sort(byName) });
save("lib/art.json", { art: art.sort(byName) });
save("lib/crew.json", { crew: crew.sort((a, b) => a.team.localeCompare(b.team) || byName(a, b)) });
save("lib/events.json", { events: [...events.values()].sort((a, b) => a.start.localeCompare(b.start)) });
const n = (l, f) => l.filter(f).length;
console.log({
  camps: camps.length, campWords: n(camps, (c) => c.about), campNoImage: n(camps, (c) => !c.logo && !c.photos.length),
  art: art.length, artWords: n(art, (c) => c.about), artNoImage: n(art, (c) => !c.logo && !c.photos.length), artWithCamp: matched,
  crew: crew.length, faces: n(crew, (p) => p.face), events: events.size, badImages: jobs.filter((j) => j.rec.bad).length,
});
