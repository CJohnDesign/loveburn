# Love Burn | design direction

Card LB-2b, written 2026-12-07. It replaces the LB-1 direction. Inputs: Chris's verdict on the LB-1 concept, [research summary](research/SUMMARY.md), [current site notes](research/current-site.md), their 2027 poster (`public/legacy/graphics/2027-showtime-poster.png`). Tokens live in `theme.config.ts`, fonts in `lib/fonts.ts`, facts in `lib/facts.ts`, the page list in `lib/sitemap.json`.

## Showtime overhaul, 2026-12-29

Chris: more immersive, more showtime, not a fan of the buttons. Brand, words, facts and pages are unchanged. This section wins over the Motion, Home and button notes further down. The version before it is git tag `before-showtime`.

- **Buttons are tickets.** The main action is an admission ticket whose stub tears off under the pointer and throws sparks on press. The second action is lettering with a fuse under it that lights. No boxes.
- **Home is staged.** Velvet curtain (once per session, any click, key or scroll hurries it) > the poster, with a heartbeat of light > scroll pushes into the heart and the poster burns away > the fire spinner and three lines that slam in > the poster on ropes beside a marquee against velvet > a sideways parade of ways to take part > the movie on a tipping screen > fireworks.
- **Every page.** Smooth scroll, embers, a fuse along the top that burns with reading progress, an iris on page open, letters that drop on hinges, photos that open like an iris.
- **Where it lives.** `components/show/`, `lib/show/`, `app/show.css`. GSAP and Lenis, two small WebGL shaders, no 3D library. Import gsap only from `lib/show/gsap.ts`.
- **Without motion.** Reduced motion or no script gives the same content in normal order. Tall stages exist only under `html[data-motion]`.
- **Check it.** `node scripts/shots-show.mjs [base] [out]` films every stage at desktop and phone size.

## The idea in one line

**Their show bill, in good order.** Love Burn already has a look: a vaudeville and circus bill. Gold Western lettering on black night, a red to yellow flame wordmark, a script line, red and gold bands, the yearly theme poster up front, loud fire and neon photos. This site keeps all of it and fixes what hurts: order, speed, legibility, text you can read and tap.

The test for every page: put it beside their poster. A stranger should say "same brand".

## What LB-1 got wrong

Chris, 2026-12-07: "not a fan of the current branding", "I really want to not redo their brand", "this site looks super vibe coded", "use images a little more, maybe make it a little simpler, use just big words instead of text".

LB-1 kept their logo and sampled their colors, then dressed it as a 2025 startup poster: a condensed grotesk in caps, mono "01 / START HERE" stamps with little rules, numbered link rows, a stat grid, outlined ghost text, hairline tables, cream paper bands, a navy ground. None of that is Love Burn. All of it is gone. So is the rule that kept their posters off the site: their creatives now lead.

## Brand read

- **Name.** Two words: "Love Burn". The company is The Love Burn, Inc. (research/event.md)
- **Logo: kept as is.** The mark changes every year with the theme. For 2027 it is a heart in a top hat, in three variants, plus the flame wordmark. We use their files untouched: the ringleader mark in the nav and as the icon, the profile mark on top of the Home bill (where their poster puts it), the flame wordmark large in the footer. Never redrawn, recolored or cropped.
- **What they already own.** A voice ("NO VENDORS, NO ANIMALS, NO WHINERS"), fireworks over Biscayne Bay, a yearly theme with its own poster, and a look.
- **What hurts them today.** Six font families on one page, the headline and the ticket button baked into images, a home page 10,827px tall on a phone, stale facts in the ticket path. So: three faces, real text, short pages, one file of facts.
- **Status wording.** "Love Burn is an independent, volunteer-run interactive art event. It is not affiliated with Burning Man Project." Never "regional".

## Type

Three faces. Two are already theirs.

| Job | Face | Why |
|---|---|---|
| Display | **Rye** | Their current site already sets its big words in Rye (research/current-site.md, "Fonts loaded"). It is a Western show-bill face, the same family as their "LOVE BURN 2027" wordmark and the SHOWTIME! poster lettering. One weight, caps, big words only |
| Script | **Lobster** | Also already theirs: "Art. Wonder. Beach Magic." and "Tell me more..." on their home page. One short line per band, never more |
| Body | **Montserrat** | A face Love Burn already loads on its own site; Chris asked for it on 2026-12-07 in place of Besley. It does two jobs: everything a person reads, and the spaced caps under the big words. |

Dropped: Bricolage Grotesque, Instrument Sans as display, DM Mono. Also dropped from their side: Inter, Roboto, Quicksand, Fjalla One, Lato, Montserrat, Arial and the Times fallback in their nav.

Rules. Big words are Rye in caps, one line where it fits. The page title, the Home headline and one word per band may wear gold foil (a three-stop gold gradient with a dark foot, as on the poster); everything else is flat gold or cream. Body is 17px, 1.6 line height, 46 to 60 characters. All text is real text. Nothing is baked into an image.

## Color

Sampled from the poster, the flame wordmark and the 2027 mark, or already on theloveburn.com. Ratios are WCAG contrast and are repeated in `theme.config.ts`.

| Role | Value | From | Use |
|---|---|---|---|
| Night | `#070504` | their black site ground, the poster's warm night | The ground of every page |
| Coal | `#17100B` | the poster's brown haze | Raised bands and cards |
| Cream | `#FBF2E0` | the cream on their site | Text. 18.3 on night |
| Gold | `#EFA625` | the face of the SHOWTIME! lettering | Big words, lines, the button. 9.9 on night |
| Gold light, gold deep | `#FFD772`, `#B95A07` | the lit edge and the shaded foot of the lettering | Foil only |
| Red | `#A6201C` | their site red `#E93D3D`, deepened | The red band. Cream on it is 6.9 |
| Flame | `#E93D3D` to `#EFA625` to `#FFE300` | their wordmark | One 4px line above the footer |
| Purple | `#260251` | the poster's stage light | A glow behind the Home bill and plain page heads. Never text |

There is no cream page and no light theme on the public site. The theme switch is gone: their brand is night. The admin keeps the light YEA shell and takes the new black, gold and red.

## Their creatives lead

1. **Home opens on their 2027 poster, rebuilt.** The art under the poster's lettering (the heart, the crowd, the fire spinner) is the ground. The mark, "LOVE BURN 2027", "SHOWTIME!", their line, the date and the place are real text in the same order as the poster. The button is a real button.
2. **The whole poster is shown as a poster**, framed in gold, in the ticket band on Home and on the Theme page.
3. **Their photos run large and full bleed**: one behind every page title, one per open section, three as the Take part tiles, the fireworks behind the guide band.
4. **Volunteer cards are cropped to the photo.** Their baked-in banners are not shown as text.
5. **No generated images.** None were made. No fal spend.
6. **Credits.** Their site shows almost no photographer credit. The footer says credits are pending, and `public/legacy/MANIFEST.md` lists every source. The poster art is credited as theirs under the Home bill.

Ornament is three things, used sparingly: a drawn SVG flourish under big words (two scrolls and a diamond, after the rule on their poster), a row of marquee bulbs on the red band, and a star between short facts.

## Simpler, big words

Every band is one image or one big line, at most one short sentence, and one action.

**Home is six bands.**

| Band | Big words | Sentence | Action |
|---|---|---|---|
| The bill | SHOWTIME! | You are not the audience. You are part of the show. February 11-14, 2027. Virginia Key, Miami | Get tickets |
| What it is | No vendors. No animals. No whiners. | A mini city of art on the beach, built by the people who come. | New here? Start here |
| Tickets | Tickets on sale now | $560.25 with fees, before sales tax. No tickets at the gate. | Get tickets |
| Take part | Everybody participates | three photo tiles: Camps, Art, Volunteer | the tiles |
| The guide | The survival guide | You are camping for the entire stay. Bring everything you need. | Read the guide |
| Footer | the flame wordmark, "Welcome home." | every page, the concept line | |

Gone from Home: numbered eyebrows, mono labels, the stat grid, outlined text, the key dates table, the hours ladder and the eight-rules grid. They live on Schedule, Volunteer, Finances and the Guide.

**Inner pages** share one grammar, built by `components/page-view.tsx` from the typed content files:

1. A big word over a photo, one sentence, one action.
2. The essentials: up to five large short lines and up to four facts.
3. One or two open sections, each with a photo beside it.
4. **The details**: every other section folded behind its title. A link to a folded section opens it.
5. Next, more in this group, and the sources folded away.

A content file controls this with `hero`, `cta`, `essentials`, `headFacts`, and per section `image` and `fold`. Facts are unchanged; the words around them were cut.

## Motion

Slow, few, optional. The reduced-motion block is the first rule in `globals.css`. The Home bill rises once on load. Tiles and the poster ease on hover. Folds turn their plus sign. Nothing loops, nothing hijacks scroll.

## Kept under the skin

The five-group nav and sitemap, `lib/facts.ts`, the typed content files, self-hosted fonts and prebuilt AVIF and WebP images, the phone dock with Menu and Get tickets, focus rings, skip link, `noindex` on every page, and the footer line "Redesign concept, not the official site." LB-3's forms, database, sign-in and admin are untouched apart from color and font tokens.

## Voice

Their voice leads: warm, bossy, funny, short. Their lines are used where they exist. Ours are plain and short. No em dashes. Every date, price, name and number comes from `lib/facts.ts` or a URL in the page's sources. Unknown facts get one neutral line and a row in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).

## Hard rules carried from the brief

`noindex` on every page (meta, `X-Robots-Tag` header and `robots.txt`). No custom domain. Nothing is sent to anyone.
