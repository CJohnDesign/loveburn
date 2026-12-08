// The launch switch. One env var: SITE_LIVE=1.
// Off (the default): concept preview. noindex everywhere, robots.txt blocks all,
// no sitemap, the "Redesign concept" line in the footer and titles.
// On: the real site. Indexable, sitemap.xml, canonical URLs on SITE_URL
// (default https://theloveburn.com), real titles, og image, no concept line.
// Runbook: docs/GO-LIVE.md.
export const LIVE = process.env.SITE_LIVE === "1";
export const SITE_URL = (process.env.SITE_URL || "https://theloveburn.com").replace(/\/$/, "");

// Page metadata replaces the root openGraph object whole, so every page spreads this in.
export const OG = {
  type: "website" as const,
  siteName: "Love Burn",
  locale: "en_US",
  images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Love Burn 2027: SHOWTIME! February 11-14, Miami, Florida." }],
};
