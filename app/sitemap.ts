import type { MetadataRoute } from "next";
import { LIVE, SITE_URL } from "@/lib/live";
import { pages } from "@/lib/site";

// Every public page, only when the launch switch is on. Off: an empty list.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!LIVE) return [];
  return pages.map((p) => ({
    url: SITE_URL + (p.path === "/" ? "/" : p.path),
    changeFrequency: p.path === "/" || p.path === "/tickets" ? "daily" : "weekly",
    priority: p.path === "/" ? 1 : p.path === "/tickets" ? 0.9 : p.nav ? 0.7 : 0.5,
  }));
}
