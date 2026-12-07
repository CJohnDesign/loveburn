import type { MetadataRoute } from "next";

// Concept preview only. Nothing is indexed.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
