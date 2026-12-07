# Love Burn | design direction

Card LB-1, written 2026-12-07. Inputs: [research summary](research/SUMMARY.md), [our design principles](DESIGN-PRINCIPLES.md), the YEA design system (`~/dev/yea/shared/design-system.md`). This file is the rule for every page that follows. Tokens live in `theme.config.ts`, facts in `lib/facts.ts`, the page list in `lib/sitemap.json`.

## The idea in one line

**A burn on the bay, from sundown to sunrise.** The site moves between two grounds: night (navy, fire, neon, the show) and sand (warm paper, daylight, the practical stuff). One ember accent runs through both. It should feel like a show poster taped up at a camp, not a product page.

What it is not: a SaaS landing page (no feature columns, no gradient blobs, no rounded-everything), and not the PostScarcity site (no paper-and-orange studio look, no origami, no sales voice). It borrows our discipline, not our identity.

## Brand read

- **Name.** Two words: "Love Burn". The company is The Love Burn, Inc. Handles are one word. (research/event.md)
- **Logo: kept as is.** The mark changes every year with the theme. For 2027 it is a heart in a top hat, in three variants, plus the flame wordmark. We use their files untouched: the ringleader mark in the nav and as the icon, the profile mark on the theme band, the flame wordmark in the footer. We never redraw, recolor or crop inside the mark. Next year's mark drops into the same three slots.
- **What they already own.** A real voice ("NO VENDORS, NO ANIMALS, NO WHINERS"), a setting nobody else has (fireworks over Biscayne Bay with the skyline behind), a yearly theme, and public finances since 2014. The design's job is to get out of the way of those four things.
- **What hurts them today.** Six font families, text baked into images, promo art the community reads as machine-made, few real photos, stale facts in the ticket path. So: three faces, real text, real photos only, and one file of facts.
- **Status wording.** "Love Burn is an independent, volunteer-run interactive art event. It is not affiliated with Burning Man Project." Never "regional". "Inspired by the 10 Principles" stays, as on their own site.

## Palette

Every color is sampled from their 2027 mark or already used on their site. Ratios are WCAG contrast, computed, and repeated beside each token in `theme.config.ts`.

| Role | Value | From | Use |
|---|---|---|---|
| Night | `#070F26` | the mark's darkest navy | Ground for atmosphere: hero, photos, closing, footer. Never pure black |
| Night 2 | `#0F1A3D` | the mark's navy, lifted | Raised surface on night. Paper bands in the dark theme |
| Sand | `#FBF2E0` | the cream on their current site | Paper: every page people read or act on |
| Sand 2 | `#F3E4C6` | sand, one step down | Surfaces on paper |
| Navy | `#0A1637` | the mark | Ink on paper |
| Amber | `#FB9F1A` | the hat band and heart of the mark | **The one accent.** Fire, the primary button, numbers, the ember band |
| Rust | `#9A3A08` | amber, darkened | The accent as text on paper, where amber fails (1.87) |
| Coral | `#F93F59` | the mark's bow and heart edge | Only inside the flame line (amber to coral) and the logo. Never a text or button color |

Text pairs: sand on night 17.08. Muted sand (74%) on night 9.53. Amber on night 9.12. Navy on sand 15.96. Muted navy (72%) on sand 6.80. Rust on sand 6.33, on sand 2 5.61. Navy on amber 8.52. All pass AA for body text.

**Bands.** A page is a stack of full-width bands: `band-night`, `band-paper`, `band-ember`. Each band restates its own ground, ink, muted ink, accent, hairline and focus ring, so a component never needs to know where it sits. Ember is one short band per page at most.

**Themes.** Light is the default, per YEA. The switch in the footer (Light, Dark, System) changes the paper bands only: in dark they become night 2 with sand ink. Night and ember bands are the same in both. The choice is a cookie, applied by a tiny inline script before first paint, so pages stay static.

## Type

Three faces, fixed jobs, self-hosted through `next/font` (`lib/fonts.ts`).

| Job | Face | Rules |
|---|---|---|
| Display | **Bricolage Grotesque**, condensed (width 78), weight 800, uppercase | Every heading. Poster scale: the hero is fitted to the viewport (`min(14.6vw, 25svh)`) so it is two lines at every width. Tracking near zero at giant sizes so letters never collide. Line height 0.84 to 0.95 |
| Body | **Instrument Sans** | Everything a person reads or acts on. 17px base, 1.6 line height, 45 to 60ch measure. Dates, times, prices and rules are always body size or larger, weight 600 or 700 |
| Stamp | **DM Mono**, 12px, uppercase, 0.12em tracking | Labels and wayfinding only: section markers, table labels, photo credits, status chips. Never a fact someone must act on |

Why these: Bricolage has the hand-cut, slightly odd shapes of a show poster and holds up at 15vw. It nods to the Western wordmark without imitating it. The mono stamp reads like a ticket stub or a gate list. Instrument Sans is quiet and wide enough to read in the sun.

Scale comes from extremes: 12px stamps against headlines over 200px. Nothing important sits in the middle sizes.

## Motion

Slow, few, optional. The reduced-motion block is the first rule in `globals.css`.

- Hero photo: one 28 second drift from 1.07 scale to 1. It ends and stays still, so no pause control is needed.
- Hero headline: one 700ms rise on load, pure CSS, so it never waits on script.
- Menu: 220ms fade and 8px rise.
- Controls: 120 to 160ms on color and transform. Arrows slide 5px on hover, gated to real pointers. Every button has a pressed state.
- Nothing auto-plays in a loop. No scroll hijacking, no parallax, no text typing in. Native scroll only.
- If a later page adds a slideshow or video, it gets a visible pause and stops under reduced motion.

## Imagery

1. **Real photos lead.** The first screen of Home is their fireworks-over-the-bay photo, full bleed.
2. **Only their public photos, for now.** Originals in `public/legacy/` with sources in `MANIFEST.md`. Web sizes are built by `scripts/images.mjs` into `public/img/` as AVIF and WebP at three to four widths. The host never resizes anything.
3. **Every photo is credited, or says credit is pending.** Their site shows almost no credits. Until a credit exists, the caption reads "Photo: theloveburn.com. Credit pending."
4. **No generated images of the event, ever.** None were made for this build and no fal money was spent. If texture is needed later, it is abstract and labeled.
5. **Their 2027 posters are not used as photos.** The community reads them as machine-made (research/event.md, section 7). The theme band uses their logo mark and type instead.
6. **Photos sit on night bands**, 4:5 portrait, 10px radius, with real alt text that describes what is in the frame.
7. **Scrims are eased.** The hero scrim has ten stops so the fade into night shows no band. Contrast is checked on the rendered page, over the photo.

## Components

Built in LB-1:

| Component | File | Notes |
|---|---|---|
| Bands and tokens | `theme.config.ts`, `app/layout.tsx` | Role tokens, injected once |
| Site nav | `components/site-nav.tsx` | Desktop: mark, date stamp, five links, Menu, Get tickets. Phone: mark and date on top, Menu and Get tickets in a bottom dock the thumb can reach |
| Menu | `components/menu.tsx` | Native `<dialog>` with `showModal()`: focus trap, Esc and focus return come from the browser. All pages, grouped and numbered |
| Footer | `components/footer.tsx` | Flame line, their wordmark, consent line, every page, concept disclaimer, status line, trademark line, theme switch |
| Section marker | `components/mark.tsx` | Number, flame line, stamp label |
| Photo | `components/photo.tsx` | `<picture>` with AVIF, WebP, real `sizes`, intrinsic size |
| Buttons | `globals.css` `.btn` | Primary (amber), ghost, solid, outline. 6px radius. Hover, focus-visible, active |
| Chips | `.chip` | Open, Closed, Next, Passed |
| Hero | `app/page.tsx` | Photo, fitted headline, facts row as real text |
| Job list | `.jobs` | Task-first menu as large type rows, each with its state today |
| Numbers | `.numbers` | Value, label and a source link on every figure |
| Date list | `.dates` | Marks the next date and dims passed ones. Rebuilt hourly |
| Hours ladder | `.ladder` | Three rungs that rise, 4, 20 and 28 hours |
| Rule list | `.rule-list` | Numbered, rule in display type, one line under it |
| Planned page | `app/[...slug]/page.tsx` | Designed "next up" state for every page in the sitemap that is not built, so the nav never hits a 404 |

Still to build (LB-2, LB-3): ticket round cards with an off-sale state, numbered how-to path, FAQ accordion, directory cards with search and filters, time-ordered guide with a contents rail, packing list with yes and no columns, principle cards, forms with spinner and pending label, toast, the YEA admin shell.

## Three reference moments

1. **AfrikaBurn's task-first hero.** Their home opens on six tiles: Buy a Ticket, Register a Project, Become a Dust Devil, Our Newsletter, Participate Now, What's On. The home page is a menu of jobs. (https://www.afrikaburn.org/ , `research/screenshots/burns/afrikaburn-home-desktop.jpg`, research/burns.md section 2.) **Here:** section 01 "What brings you to the bay?" is five jobs. We set them as rows of poster type instead of photo tiles, and each row says its state today: on sale with the price, or closed with the date it closed.
2. **Dekmantel's tight identity.** Two colors carry the whole site, one soft heavy display face does headings, nav and names, body text is large, the mobile bar is logo, a boxed MENU and a boxed TICKETS, and the home page weighs 1.2 MB. (https://dekmantelfestival.com/ , `research/screenshots/festivals/dekmantel-home-mobile.jpg`, research/festivals.md section 5.) **Here:** two grounds and one accent, one display face, the word "Menu" instead of an icon alone, and the ticket button on every screen.
3. **Kiwiburn's numbered path to a ticket.** Four numbered steps that cover the whole way in, tied to one profile. (https://kiwiburn.com/the-event/getting-ready/tickets/ , `research/screenshots/burns/kiwiburn-tickets-desktop.jpg`, research/burns.md.) **Here:** Home already puts price, date and place in the first screen as text, and every ticket button goes to one internal Tickets page. LB-2 builds that page as a numbered path: ticket, parking, RV, kids, low income.

## Page grammar

One grammar per page. No grid of identical cards and no three equal feature columns as page structure.

| Page | Grammar | Forbids |
|---|---|---|
| Home | **Poster, a day on the bay.** Bands in this order: night (the show), sand (start here), night (what it is), ember (theme), night (proof), sand (dates, hours, rules), night (the ask) | Carousels, card grids, a second primary action |
| Tickets | Live surface: what is on sale now, then the path | Prices in paragraphs, a price without its fees |
| Take part, Volunteer | Split stage: state on the left, the action on the right | "Coming soon" with no date |
| Guide, FAQ, rules pages | Chaptered editorial on sand, contents rail, 60ch | Photos as decoration, walls of caps |
| Art, Camps | Gallery with search and filters in the URL | Iframes |
| Principles, Consent | Typographic poster, one principle per screen | Stock icons |
| Finances, About | Chaptered editorial with numbers | A number without a source |

Home feeling curve: awe, orient, identity, spark, proof, practical, belonging, ask. Two neighbors never share a feeling.

## Voice

Their voice leads: warm, bossy, funny, short. Use their lines where they exist and mark them as theirs ("Welcome home.", "NO VENDORS, NO ANIMALS, NO WHINERS", the mission). Our added lines are plain and short. No em dashes, no AI vocabulary. No exclamation marks of ours; "SHOWTIME!" is theirs and stays. Every date, price, name and number comes from `lib/facts.ts`, which names its source URL. Unknown facts get one neutral line on the page and an entry in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).

## Where this bends YEA on purpose

- **The public site is banded, not a flat light or dark page.** The theme switch changes paper bands only. A burn needs night on every page.
- **Phone nav is a bottom dock,** not a top bar. Most visitors are on a phone, outdoors.
- **Theme is applied by an inline script from a cookie,** not rendered by the server, so every page stays static and fast on a beach connection.
- **Tickets and donations stay on their rails** (TicketSpice, PayPal), linked out from one internal page each.

## Hard rules carried from the brief

`noindex` on every page (meta, `X-Robots-Tag` header and `robots.txt`). The footer says "Redesign concept, not the official site." and links the official one. No custom domain. Nothing is sent to anyone.
