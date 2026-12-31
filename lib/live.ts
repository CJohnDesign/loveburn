// Is this the real site? Yes on the Vercel production deployment. No on branch
// previews and on a laptop, so those are never indexed and send no analytics.
// SITE_LIVE overrides it either way: 1 is live, 0 is not.
// Live: indexable, robots.txt open, sitemap.xml, Analytics and Tag Manager on,
// the phase 2 demo forms (/start) off. next.config.mjs repeats this test.
export const LIVE = process.env.SITE_LIVE ? process.env.SITE_LIVE === "1" : process.env.VERCEL_ENV === "production";

// The address the site answers on. The bare domain redirects to www, and a
// canonical URL or share image must not point at a redirect.
export const SITE_URL = (process.env.SITE_URL || "https://www.theloveburn.com").replace(/\/$/, "");
