import data from "@/lib/camps.json";
import type { Camp } from "@/lib/camp-types";

export type { Camp, CampImage } from "@/lib/camp-types";

// The theme camps, read from Love Burn's Airtable by scripts/airtable-pull.mjs.
// Every camp has a page at /camps/<slug>. See docs/AIRTABLE.md.
export const campYear = data.year;
export const allCamps = data.camps as Camp[];
export const camps = allCamps.filter((c) => !c.gone);

const bySlug = new Map(allCamps.map((c) => [c.slug, c]));
const flat = (s: string) => s.replace(/-/g, "");
// Old names, and the name run together: /camps/consciouscabaret.
const aliases = new Map(allCamps.flatMap((c) => [...c.was, flat(c.slug), ...c.was.map(flat)].map((a) => [a, c.slug] as const)));

export const findCamp = (slug: string) => bySlug.get(slug);
export const campAlias = (slug: string) => aliases.get(slug) ?? aliases.get(flat(slug));

export const campFace = (c: Camp) => c.photos[0] ?? c.logo;

// A page with only a name and a town gives a search engine nothing, and a camp
// still under review should not look accepted. Those pages open for people and
// stay out of search until Placement approves the camp and it has a description
// and a picture.
export const campInSearch = (c: Camp) => c.approved && !c.gone && c.about.length > 80 && !!campFace(c);

export const campLine = (c: Camp) =>
  c.about || `${c.name} is a theme camp ${c.approved ? `at Love Burn ${campYear}` : `that applied for Love Burn ${campYear}`}${c.from ? `, coming from ${c.from}` : ""}.`;
