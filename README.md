# LoveBurn

Redesign concept for the Love Burn site, built on the YEA spec. Not the official site. Start with docs/BRIEF.md.

- Live preview: https://loveburn.vercel.app (noindex, concept disclaimer in the footer). Every push to `main` deploys.
- Design direction: docs/DESIGN.md. Sitemap: docs/SITEMAP.md. Assumptions: docs/OPEN-QUESTIONS.md. YEA interview: docs/interview.md.
- Facts shown on the site, each with its source: `lib/facts.ts`. Page list: `lib/sitemap.json`. Tokens: `theme.config.ts`. YEA config: `yea.config.json`, built from the commit in `yea.lock.json`.

## Run it

```
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm images     # rebuild public/img from the originals in public/legacy
```

## State

Built: shell, nav, footer, Home, and all 39 inner pages (LB-2). Page words live in `content/pages/`, one typed file per page; block types are in `lib/content.ts`. Forms send nothing. Lighthouse on the live home page, 2026-12-07: mobile performance 99, accessibility 100, best practices 100; desktop 100, 100, 100. SEO is low on purpose (noindex). Screenshots: docs/screenshots/lb1/ and docs/screenshots/lb2/.
