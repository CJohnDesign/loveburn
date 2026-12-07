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

Built: shell, nav, footer, Home, and all 39 inner pages (LB-2). Page words live in `content/pages/`, one typed file per page; block types are in `lib/content.ts`. The contact, news and Get started forms save to the concept's own database (LB-3); report and feedback send nothing. Lighthouse on the live home page, 2026-12-07: mobile performance 99, accessibility 100, best practices 100; desktop 100, 100, 100. SEO is low on purpose (noindex). Screenshots: docs/screenshots/lb1/ and docs/screenshots/lb2/.

LB-2b (2026-12-07) restyled the public site to Love Burn's own brand: black night, gold Rye lettering, their 2027 poster and photos full bleed, fewer words, long detail folded. The rule is docs/DESIGN.md. Screenshots: docs/screenshots/lb2b/ (`node scripts/shots-lb2b.mjs`).

LB-4 (2026-12-07) was the QA pass and the handoff. Start with docs/WALKTHROUGH.md: the live URL, a before and after sheet for every page, the design in 10 lines, how to reach the admin, what was checked and fixed. `node scripts/qa.mjs` walks every route at desktop and phone width (status, noindex, concept line, console errors, images, alt text, side scroll, axe, every link) and writes docs/qa/lb4-qa.json. `scripts/qa-admin.mjs` does the same for the admin, signed in.

## The app behind the site (LB-3)

The smallest YEA, built from `~/dev/yea` at the commit in `yea.lock.json`: forms, a CRM, an admin, roles, a log.

- **Forms:** `/start` and `/start/volunteer`, `/start/theme-camp`, `/start/art-grant`, `/start/newsletter`, `/start/contact`. The forms on `/contact` and `/news` are the same ones. One definition per form in `lib/intake.ts`. They post to `/api/intake`, which writes the person, the form run and the request or application in one statement. No email is sent and nothing reaches Love Burn.
- **Admin:** `/admin`, behind sign-in. Home, Requests, Burners, Applications, Site, Leads and crew, Agents, Log. Left nav from `yea.config.json`.
- **My burn:** `/my`, for a signed-in burner: what they sent and where it stands.
- **Roles:** six fixed types (`role_grants`) and department roles on top that only trim (`roles.allow`). One check, `can()` in `lib/yea/can.ts`, used by the nav, every page and every server action.
- **Database:** Neon project `loveburn` (`polished-forest-58594049`), 0.25 to 1 CU, 6 hours of history. Public pages never query it: only a form post or a signed-in admin page does. No cron, no health check. The app signs in as `loveburn_app`, which owns nothing and cannot touch the log. Every write lands in `change_log` through a trigger.
- **Chat:** built, switched off. No model key. See docs/OPEN-QUESTIONS.md, question 59.

### Sign in to the admin

There is no mail sender. A sign-in link is made from this checkout and printed in the terminal:

```
node scripts/admin-link.mjs                              # DEMO Producer (sees everything)
node scripts/admin-link.mjs demo.art@loveburn.example    # a department lead
node scripts/admin-link.mjs demo.viewer@loveburn.example # read only
node scripts/admin-link.mjs demo.sunny@loveburn.example  # a burner, lands on /my
node scripts/admin-link.mjs --list
```

Open the link, press Sign in. It works once and lasts 30 minutes. Asking for a link on `/admin/login` writes it to the Vercel log instead.

### Scripts

```
pnpm migrate        # apply db/migrations (owner login)
pnpm seed           # DEMO users, people, requests, applications, site pages
pnpm e2e            # browser test against the live preview; pnpm e2e http://localhost:3000 for local
pnpm conformance    # the YEA conformance kit from ~/dev/yea/conformance
node scripts/test-clean.mjs   # remove ZZTEST records
```

`.env.local` (not in git, this checkout only) holds `OWNER_DATABASE_URL` and `DATABASE_URL`. Vercel has `DATABASE_URL` (the app login), `TENANT_SLUG` and `APP_ORIGIN`. Every seeded record is fake and marked DEMO.
