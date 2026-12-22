import fs from "node:fs";

// The launch switch. See lib/live.ts and docs/GO-LIVE.md.
const LIVE = process.env.SITE_LIVE === "1";
const { redirects: OLD_PATHS } = JSON.parse(fs.readFileSync(new URL("./lib/redirects.json", import.meta.url), "utf8"));

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  // Every old theloveburn.com path lands on its new home. Active on the preview
  // too so each one can be tested. Temporary (307) on purpose: a permanent
  // redirect is cached by browsers and would outlive a rollback to the old host.
  async redirects() {
    return OLD_PATHS.flatMap(([source, destination]) => [
      { source, destination, permanent: false },
    ]);
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Concept preview: never indexed. Dropped when SITE_LIVE=1.
          ...(LIVE ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // The app side stays out of search either way.
      ...["/admin/:path*", "/auth/:path*", "/my", "/start/:path*", "/start", "/api/:path*"].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      })),
      {
        // Downloads as a file instead of opening in the browser.
        source: "/handoff/claude-code-prompt.txt",
        headers: [{ key: "Content-Disposition", value: 'attachment; filename="love-burn-claude-code-prompt.txt"' }],
      },
      {
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};
export default nextConfig;
