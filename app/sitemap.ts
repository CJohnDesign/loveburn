import type { MetadataRoute } from "next";
import { LIVE, SITE_URL } from "@/lib/live";
import { pages } from "@/lib/site";
import { camps, campInSearch } from "@/lib/camps";
import { art, artInSearch } from "@/lib/art";

// Every public page, only when the launch switch is on. Off: an empty list.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!LIVE) return [];
  const own = pages.map((p) => ({
    url: SITE_URL + (p.path === "/" ? "/" : p.path),
    changeFrequency: p.path === "/" || p.path === "/tickets" ? ("daily" as const) : ("weekly" as const),
    priority: p.path === "/" ? 1 : p.path === "/tickets" ? 0.9 : p.nav ? 0.7 : 0.5,
  }));
  // Only camps with something to read (lib/camps.ts, campInSearch).
  const theirs = camps.filter(campInSearch).map((c) => ({ url: `${SITE_URL}/camps/${c.slug}`, changeFrequency: "weekly" as const, priority: 0.5 }));
  const pieces = art.filter(artInSearch).map((a) => ({ url: `${SITE_URL}/art/${a.slug}`, changeFrequency: "weekly" as const, priority: 0.5 }));
  return [...own, ...theirs, ...pieces];
}
