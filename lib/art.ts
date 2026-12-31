import data from "@/lib/art.json";
import type { Art } from "@/lib/camp-types";

// The funded art, read from Love Burn's Airtable by scripts/airtable-pull.mjs.
// Every piece has a page at /art/<slug>. See docs/AIRTABLE.md.
export const artYear = data.year;
export const allArt = data.art as Art[];
export const art = allArt.filter((a) => !a.gone);
const bySlug = new Map(allArt.map((a) => [a.slug, a]));
const flat = (s: string) => s.replace(/-/g, "");
const aliases = new Map(allArt.flatMap((a) => [...a.was, flat(a.slug)].map((x) => [x, a.slug] as const)));
export const findArt = (slug: string) => bySlug.get(slug);
export const artAlias = (slug: string) => aliases.get(slug) ?? aliases.get(flat(slug));
export const artLine = (a: Art) => a.about || `${a.name}${a.artist ? ` by ${a.artist}` : ""}, art at Love Burn ${artYear}.`;
// Worth a search result: something to read and something to see.
export const artInSearch = (a: Art) => !a.gone && a.about.length > 80 && (a.photos.length > 0 || !!a.logo);
