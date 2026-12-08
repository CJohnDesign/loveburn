import type { MetadataRoute } from "next";
import { LIVE, SITE_URL } from "@/lib/live";

// Concept preview: nothing is indexed. With SITE_LIVE=1: public pages open,
// the app side (admin, sign-in, the phase 2 forms) stays out.
export default function robots(): MetadataRoute.Robots {
  if (!LIVE) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/auth", "/api", "/my", "/start"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
