# Our design principles, for LoveBurn

Card LB-R2, written 2026-12-07. Sources: Life On Planets (`~/dev/lop`, live https://lifeonplanets.com), the PostScarcity site (`~/dev/postscarcity-ai`, live https://postscarcity.ai), the YEA design system (`~/dev/yea/shared/design-system.md`), and Chris's standing taste notes. Both repos were read only. Paths below are relative to each repo root: `lop/...` and `psai/...`.

Live screenshots, desktop 1440 and mobile 390, fold and full page: `docs/research/screenshots/ours/`.

One caveat on the PSAI docs. `psai/docs/brand-guides/psai-visual-system.md` describes the September look (burnt umber field, frosted glass). The live site has since moved to a paper ground with dark and orange bands (`psai/app/globals.css:830-863`, screenshot `psai-home-desktop-fold.jpg`). The palette section of that doc is history. Its "taste floor" and motion rules are still how we work, and those are what this file carries.

---

## 1. What we actually practice

### 1.1 Type: one voice face, one prose face, one stamp face

- **LOP runs three faces with fixed jobs.** Fraunces for every title, Inter for body, Silkscreen (a pixel face) for small system text: `lop/lib/fonts.ts:17-50`. The Tailwind config writes the rule into the comments: display serif for all titles, sans for "body copy only, never titles": `lop/tailwind.config.ts:67-73`.
- **PSAI runs the same split.** Funnel Display for headlines and Funnel Sans for body (`psai/site.config.ts:23-25`, `psai/lib/fonts.ts:40-52`), Instrument Serif italic as the second voice inside a headline (`psai/components/atira-home.tsx:313`), JetBrains Mono only as a data treatment (`psai/lib/fonts.ts:4-6`, `psai/docs/brand-guides/psai-visual-system.md:95`).
- **The headline pairing trick: roman plus italic in one line.** PSAI hero: sans line, then a muted serif italic line (`psai/components/atira-home.tsx:311-316`). LOP CTA: "tune *in*" (`lop/components/tune-in-cta.tsx:17-22`), and menu links go italic on hover (`lop/components/bottom-dock.tsx:353`).
- **Scale comes from extremes.** LOP sets ghost wordmarks at 27vw behind sections (`lop/components/home/panel.tsx:57-70`) and labels at 0.62rem with 0.25em to 0.3em tracking (`lop/components/home/panel.tsx:90-92`). Nothing sits in the middle sizes by default.
- **Tracking tightens as size grows.** LOP names the tokens: `display-tight -0.06em`, `display-snug -0.03em` (`lop/tailwind.config.ts:75-79`). PSAI hero runs `-0.04em` (`psai/components/atira-home.tsx:311`). Rule stated at `psai/docs/brand-guides/psai-visual-system.md:96`.
- **Headlines are fitted to the viewport, not left to wrap.** PSAI hero font size is computed from the viewport so it is exactly two lines at every width: `psai/components/atira-home.tsx:309-311`. Step the hero down on phones: `psai/docs/brand-guides/psai-visual-system.md:101`.
- **Body measure 45 to 75ch, line height inverse to measure** (display 1.1, body 1.6): `psai/docs/brand-guides/psai-visual-system.md:97-98`.
- **Light on dark needs more leading, a touch more tracking, one step more weight:** `psai/docs/brand-guides/psai-visual-system.md:99`.
- **Lowercase as a voice choice** on LOP headings ("shows", "tune in", "subscribe"): `lop/app/client.tsx:39-41`, `lop/components/tune-in-cta.tsx:18,34`.

### 1.2 Color: neutrals, one accent, tokens named by role

- **Tokens are roles, not colors**, so a rebrand is config: `lop/theme.config.ts:1-27`, `psai/theme.config.ts:1-12`, `yea/shared/design-system.md:131-141`.
- **One accent, used sparingly.** LOP: "the one bright brand color, used sparingly" (`lop/theme.config.ts:15`), burnt orange `#c46a3e` on near black `#0a0a0b` (`lop/theme.config.ts:67-92`). PSAI: orange `#F08A3E` only, "scattered small accents are confetti" (`psai/docs/brand-guides/psai-visual-system.md:105`, `:161`).
- **No pure black, no flat gray.** LOP ink is charcoal `#1a1a1a`, "NOT pure black" (`lop/theme.config.ts:10,46`). PSAI ink is `#16110D`, dark floor `#120804`, muted text is the ink at an alpha instead of `#888` (`psai/app/globals.css:831-840`, `psai/docs/brand-guides/psai-visual-system.md:106-107`).
- **Contrast is computed and written down next to the token.** LOP records each ratio and splits the accent into a text value and a background value because no single value passes both: `lop/theme.config.ts:34-37`, `:79-86`.
- **Sections switch ground by band, and each band restates its own ink.** PSAI `.band-light`, `.band-dark`, `.band-orange`: `psai/app/globals.css:830-863`. LOP is dark by default and opts a subtree into light with `.theme-light`: `lop/theme.config.ts:62-66`.
- **Contrast is measured on the rendered page, over the image**, not on the token pair: `psai/docs/brand-guides/psai-visual-system.md:108`.

### 1.3 Spacing and grid

- **Container padding steps 1.5rem, 2.5rem, 4rem; max widths 1200, 1440, 1728:** `lop/tailwind.config.ts:13-27`.
- **Reading columns are narrow** (`max-w-3xl`) even inside full-bleed sections: `lop/app/client.tsx:36`, `lop/components/tune-in-cta.tsx:13`.
- **More space above a heading than below it. Rhythm is tight against generous, never one value repeated:** `psai/docs/brand-guides/psai-visual-system.md:87-88`.
- **Section padding is fluid. A phone does not inherit desktop air:** `psai/docs/brand-guides/psai-visual-system.md:89`. LOP sections step `px-5 sm:px-8 lg:px-12` (`lop/app/client.tsx:34`).
- **Group by proximity before reaching for a card:** `psai/docs/brand-guides/psai-visual-system.md:90`.
- **Small radius.** LOP `--radius: 0.5rem` (`lop/app/globals.css:108`), PSAI buttons at 3px (`psai/components/atira-home.tsx:324`), YEA 6px controls and 10px cards (`yea/shared/design-system.md:123`). No pill-shaped everything.
- **4px grid in the app side:** `yea/shared/design-system.md:125`.

### 1.4 Motion: slow, few, and always with an off switch

- **Global reduced-motion block at the top of the stylesheet** on both sites: `lop/app/globals.css:59-71`, `psai/app/globals.css:9-27`.
- **Reduced motion means fewer and gentler, not zero.** Keep opacity, drop position changes: `psai/docs/brand-guides/psai-visual-system.md:152`.
- **Hero video obeys it and has a pause button.** Reduced motion shows the poster and stops auto-advance; the user pause covers WCAG 2.2.2: `lop/components/home/video-hero.tsx:39-43`, `:98-105`, `:140-144`.
- **Slides fade through black, 700ms, no hard cut:** `lop/components/home/video-hero.tsx:27-28`, `:54-79`.
- **Transform and opacity only. Never `transition: all`. Never ease-in on UI. UI under 300ms, hover 120 to 180ms. Press feedback on anything pressable. Stagger 30 to 80ms:** `psai/docs/brand-guides/psai-visual-system.md:144-150`.
- **Hover motion is gated to real pointers.** LOP ships a `pointer-fine` Tailwind variant: `lop/tailwind.config.ts:84-86`. Rule: `psai/docs/brand-guides/psai-visual-system.md:151`.
- **Scroll reveals fail open.** If GSAP does not load, or the user prefers reduced motion, everything is shown: `lop/components/scroll-reveal.tsx:12-19`, `:25-29`, `:45`, `:51-60`.
- **Nav dock uses a spring to return and honors reduced motion with duration 0:** `lop/components/bottom-dock.tsx:425-434`.
- **App side: 150 to 200ms, functional, no text animating in:** `yea/shared/design-system.md:128`.

### 1.5 Imagery: real, full-bleed, and textured

- **The hero is real footage of the artist**, full screen (`min-h-[100svh]`), with a tiny title on top: `lop/components/home/video-hero.tsx:3-17`, `:130-133`. Screenshot `lop-home-desktop-fold.jpg`.
- **Film grain ties everything together.** One SVG noise texture over hero, sections and posters, overlay blend on dark and multiply on light: `lop/components/home/panel.tsx:14-16`, `:44-53`. PSAI has a site grain layer too, stilled for reduced motion and hidden in print: `psai/app/globals.css:1136-1153`.
- **Images are proof or metaphor, never decoration:** `psai/docs/brand-guides/psai-visual-system.md:66`.
- **Scrims are eased, not linear.** A 16-stop gradient so the fade to black has no visible band: `lop/components/bottom-dock.tsx:56-77`. PSAI fades the hero plate into the paper below it: `psai/components/atira-home.tsx:307`.
- **Decorative media is hidden from assistive tech, meaningful media gets real alt text:** `lop/components/home/video-hero.tsx:146`, `psai/components/atira-home.tsx:280`.
- Note: `lop/docs/brand-guides/image-style-guide.md` is unedited template text ("Your Company Name", "Federal Noir"). It is not LOP practice. Ignore it.

### 1.6 Section rhythm

- **Every home section is a full-bleed "panel"**, numbered, with a hairline top border, grain, and a giant outlined word bleeding off one edge: `lop/components/home/panel.tsx:3-12`, `:39-74`. The comment says why: the bands "used to read like a corporate landing page".
- **A small marker opens each panel:** accent index number, hairline, uppercase kicker, optional pulsing dot when something is live: `lop/components/home/panel.tsx:77-94`, used at `lop/app/client.tsx:37`.
- **Sections that have nothing to show do not render.** Shows appear only when there are upcoming dates: `lop/app/client.tsx:19`, `:28-29`.
- **Order on LOP home:** hero, listen, press, writing, shows, subscribe, footer: `lop/app/client.tsx:23-55`.
- **One idea per screen. Proof first. Details in structured blocks, not paragraphs. Two paragraphs on bare ground is the limit:** `psai/docs/brand-guides/psai-visual-system.md:62-65`.
- **Pick a page grammar per page and hold it.** Chaptered editorial, live surface, gallery, split stage, typographic poster, each with a list of what it forbids: `psai/docs/brand-guides/psai-page-craft.md:25-97`.
- **Write the feeling curve before the sections. Two adjacent sections with the same feeling means one is filler:** `psai/docs/brand-guides/psai-page-craft.md:101-120`.
- **No grid of identical cards, no three equal feature columns, no empty trailing cell:** `psai/docs/brand-guides/psai-visual-system.md:115-118`.

### 1.7 Navigation

- **LOP: a bottom dock.** Menu left, wordmark centre, Join right. Hides on scroll down, returns on scroll up, lifts above the footer at the end: `lop/components/bottom-dock.tsx:84-104`. The thumb reaches it on a phone and the hero stays clean.
- **The menu is a full-screen overlay in display type**, built as a real dialog: `role="dialog"`, `aria-modal`, focus trap, Esc closes, focus returns to the button: `lop/components/bottom-dock.tsx:265-309`, `:339-341`, `:451-453`.
- **PSAI: a 52px fixed top bar of small pills**, mark left, one CTA right, a Menu pill on phones with the same dialog and Esc handling: `psai/components/site-nav.tsx:49`, `:77-79`, `:104-116`, `:141-143`. Four links on desktop (screenshot `psai-home-desktop-fold.jpg`).
- **The primary action lives in the nav on every page** (LOP "Join", PSAI "Book a call"): `lop/components/bottom-dock.tsx:488-490`, `psai/site.config.ts:340`.
- **Skip links and a route announcer ship in the root layout:** `lop/app/layout.tsx:105-108`.

### 1.8 CTA

- **One action, one label, everywhere.** "One label per intent": `psai/docs/brand-guides/psai-visual-system.md:126`. PSAI config holds the single label: `psai/site.config.ts:340`, `:372`.
- **Labels are one to three words and never wrap. PSAI caps them at 12 characters:** `psai/docs/brand-guides/psai-visual-system.md:125`; the 12-character cap is Chris's standing rule for that site.
- **CTA label is plain text. Only one button on the site is allowed to animate:** `psai/components/cta-text.tsx:4-8`.
- **Pages end on one ask.** LOP closes every page on "tune in / subscribe": `lop/components/tune-in-cta.tsx:11-38`, `lop/app/client.tsx:54`.
- **Buttons look like buttons.** Filled or outlined, never a pill or tag posing as an action. Every submit shows a spinner and a pending label and disables until it returns: `yea/shared/design-system.md:113-119`, and Chris's notes (Peelz 2026-10-21, WDIQ 2026-10-28).
- **Every tap visibly lands:** unmistakable selected states, inline confirmations, progress: Chris's client UX bar (WDIQ, 2026-10-28), `yea/shared/design-system.md:117`.

### 1.9 Copy voice

- **No em dashes, no AI vocabulary, no exclamation marks, no hedges, short active sentences:** `psai/docs/brand-guides/voice-guide.md:37-47`.
- **Numbers are specific and sourced, or they are not on the page:** `psai/docs/brand-guides/voice-guide.md:44`. "Real copy, real names, real numbers, or none": `psai/docs/brand-guides/psai-visual-system.md:128`.
- **Subheads are claims, not labels. Section titles can be full sentences:** `psai/docs/brand-guides/voice-guide.md:111`, `:139`.
- **Quick Answer at the top of long pages, FAQ at the end:** `psai/docs/brand-guides/voice-guide.md:110-112`.
- **Say who it is not for:** `psai/docs/brand-guides/voice-guide.md:140`.
- **LOP is terse and in character.** Lowercase one-word headings, small machine-stamped labels ("on the road", "all dates →", "Join the signal"): `lop/app/client.tsx:37-46`, `lop/components/tune-in-cta.tsx:14-16`.
- **Visuals over text:** `yea/shared/design-system.md:129`, and Chris's client UX bar.

### 1.10 Performance habits

- **Fonts through `next/font`, `display: swap`.** PSAI self-hosts every face so a bad Google response cannot fail the build, preloads only the faces above the fold, and sets a fallback metric to stop layout shift: `psai/lib/fonts.ts:11-13`, `:14-28`, `:40-52`.
- **Hero image as WebP at three widths with `fetchPriority="high"`; the alternate art loads at low priority:** `psai/components/atira-home.tsx:268-284`, `:296-301`.
- **Hero entrance is pure CSS so it never waits on JS:** `psai/components/atira-home.tsx:264`.
- **Hero video is short muted 8s web clips with a poster:** `lop/components/home/video-hero.tsx:6-8`, `:140-145`.
- **AVIF and WebP on, real `sizes` on images:** `lop/next.config.mjs:18-21`, `lop/components/tour-timeline.tsx:74`.
- **Heavy libraries load by dynamic import and the page works without them:** `lop/components/scroll-reveal.tsx:21-29`.
- **`overflow-x: clip` on body, not `hidden`**, which silently broke wheel scrolling once: `lop/app/layout.tsx:100-103`, `lop/app/globals.css:42-52`.
- **`100svh` for full-screen heroes**, so mobile browser bars do not crop them: `lop/components/home/video-hero.tsx:132`, `psai/components/atira-home.tsx:265`.

### 1.11 Accessibility habits

- **A visible focus ring that is part of the brand**, `:focus-visible` only, with a second value for light surfaces because the first fails there: `lop/app/globals.css:486-506`. PSAI uses the accent: `psai/app/globals.css:656-659`.
- **Anything that moves can be paused:** `lop/components/home/video-hero.tsx:39-43`, `:84-96`.
- **Collapsed content is `inert`, not just `aria-hidden`**, so it leaves the tab order: `lop/components/tour-timeline.tsx:294-297`.
- **Every nav control has `aria-label`, `aria-expanded`, `aria-controls`:** `lop/components/bottom-dock.tsx:451-453`, `psai/components/site-nav.tsx:116`.
- **Release gate and audit logs live in the repo:** `lop/docs/accessibility/RELEASE-GATE-CHECKLIST.md`, `psai/docs/accessibility/AUDIT-2026-11-15.md`.
- **Security headers and schema.org JSON-LD in the root layout:** `lop/next.config.mjs:44-60`, `lop/app/layout.tsx:62-81`, `:95-98`.
- **AA contrast in both themes, light and dark shipped from day one:** `yea/shared/design-system.md:12`, `:126-127`.

---

## 2. Why LOP feels right for a music and arts brand

1. **The work is the page.** The first screen is the artist on video, edge to edge. The only text is a track title in a tiny pixel face and one "Watch" button (`lop/components/home/video-hero.tsx:3-17`; `lop-home-desktop-fold.jpg`). No headline tries to explain him.
2. **It borrows from print, not from SaaS.** Numbered panels like comic gutters, ghost wordmarks at poster scale, film grain on every surface (`lop/components/home/panel.tsx:3-12`). The page reads as a zine or a record sleeve.
3. **Three typefaces with three temperaments.** A warm serif for soul, a pixel face for the machine-stamped small print, a quiet sans to get out of the way (`lop/lib/fonts.ts:24-50`). The contrast between the serif and the pixel face is the brand.
4. **Dark by default, one warm accent.** It looks like a venue at night. The accent appears on index numbers, live dots and the main button, and almost nowhere else (`lop/theme.config.ts:62-92`, `lop/components/home/panel.tsx:89-90`).
5. **The chrome stays out of the picture.** Navigation sits at the bottom and leaves when you scroll (`lop/components/bottom-dock.tsx:84-104`). The menu, when opened, is itself a poster.
6. **It is honest about time.** Shows only appear when there are shows. Past dates collapse behind a toggle. A dot pulses only when something is live (`lop/app/client.tsx:28-29`, `lop/components/tour-timeline.tsx:255-297`).
7. **Motion feels like film.** Fade through black, slow breathing on posters, nothing bouncing (`lop/components/home/video-hero.tsx:54-79`, `lop/app/globals.css:127`, `:173`).
8. **It says little.** One-word lowercase headings and short labels. The music, video and press do the talking.

---

## 3. What carries to a burn, and what does not

### Carries

| From | What | Why it fits a burn |
|---|---|---|
| LOP | Full-bleed real media as the hero, tiny type on top | The event is the art and the people. Real photos from their own site lead. The brief bans passing generated images off as event photos, which matches our "proof or metaphor" rule. |
| LOP | Panel system: numbered, grain, ghost word, hairline | Gives a hand-made, poster feel without illustration spend. Works with whatever photos exist. |
| LOP | Display face plus a small "stamp" face plus a quiet sans | A burn needs warmth and a wayfinding voice (dates, gate times, camp names). The stamp face does wayfinding. |
| LOP | Dark ground with one warm accent, and a light band for reading | Night, fire and neon read on dark. Long practical pages need a light reading band. |
| LOP | Sections that hide when empty, live dot, past items collapsed | An event site lives in phases: before tickets, on sale, sold out, event week, after. Each phase shows only what is true now. |
| LOP | Timeline list (date rail, entries, past toggle) | Maps onto key dates and onto a schedule if research finds one. |
| LOP | Bottom dock on phones | Most visitors are on a phone, many of them outdoors. Thumb reach matters. |
| PSAI | Band system with restated ink per band | Lets Home be dark and the survival guide be paper without two themes fighting. |
| PSAI | Page grammar per page, feeling curve | Home is a poster. Principles are chaptered editorial. Camps and art are a gallery. Tickets is a live surface. |
| PSAI | Taste floor: spacing, measure, states, no identical card grids | Does not depend on brand. |
| PSAI | Voice rules: no em dashes, no hedges, sourced numbers | The brief requires sourced facts. Tone comes from LoveBurn's own copy, the discipline from ours. |
| PSAI | Self-hosted fonts, responsive hero image, CSS-first hero | Phones on weak signal near the site. |
| YEA | Role tokens, light and dark, spinner on every submit, URL as state | Required by the spec anyway. |
| Chris | Feedback on every tap, visuals over text, desktop and mobile both | Volunteer and ticket flows are forms. They must feel finished. |

### Does not carry

- **PSAI's palette and origami art.** That is the studio's identity. LoveBurn's color comes from its own logo and photos.
- **PSAI's sales voice.** "Book a call", owner-to-owner register, no prices (`psai/docs/brand-guides/voice-guide.md:46`). A burn shows prices, dates and rules plainly, and the voice is warm and community-run.
- **PSAI's "monk who runs a studio" tone and the lobster mode toggle.** In-jokes for a different audience.
- **LOP's single-artist structure.** Music, EPK, press rail, Spotify embed. A burn is many people, not one.
- **LOP's lowercase one-word headings as a blanket rule.** Fine for section marks. Practical pages (what to bring, how to get in, safety) need full, plain sentences that survive being skimmed in the sun.
- **Tiny pixel type for anything a person must act on.** 0.62rem labels are decoration. Dates, times, prices and rules are set at body size or larger.
- **GSAP smooth scrolling.** LOP needed a page of comments to undo its side effects (`lop/app/globals.css:42-52`). Native scroll for LoveBurn.
- **Autoplay video hero, unless real footage with rights exists.** Default to a still photo hero with a slow CSS drift. Never generate footage.
- **Exit-intent popups, floating CTAs, cookie banners** from the template (`lop/app/layout.tsx:130-132`). No third-party tags, so no banner (`yea/shared/design-system.md:11`).
- **Google Analytics.** YEA is first-party tracking only.
- **Frosted glass panels.** The September PSAI look. Heavy on phones and already retired on the live site.

---

## 4. Components and patterns worth porting

Port the pattern, rewrite the styling to LoveBurn tokens. Do not copy brand assets.

| Pattern | Source | Use in LoveBurn |
|---|---|---|
| Panel, PanelMark, grain texture | `lop/components/home/panel.tsx` | Section wrapper for Home and landing pages |
| Hero carousel logic: fade through black, pause, reduced motion | `lop/components/home/video-hero.tsx` | Photo hero slideshow (stills first) |
| Bottom dock and full-screen menu dialog | `lop/components/bottom-dock.tsx` | Mobile nav. Keep focus trap, Esc, eased scrim |
| Timeline with year rail, past toggle, `inert` collapse | `lop/components/tour-timeline.tsx` | Key dates, schedule |
| Empty state for a dated list | `lop/components/tour-empty-state.tsx` | "Dates not announced" placeholder, per the brief's neutral placeholder rule |
| Closing CTA band | `lop/components/tune-in-cta.tsx` | One ask at the end of each page |
| Subscribe modal with shared context | `lop/components/subscribe-modal.tsx`, `lop/components/subscribe-context.tsx` | Newsletter signup into the YEA CRM |
| Skip links, route announcer | `lop/components/skip-links.tsx`, `lop/components/route-announcer.tsx` | Root layout |
| Scroll reveal that fails open | `lop/components/scroll-reveal.tsx` | Only if needed. Prefer CSS |
| FAQ accordion | `lop/components/faq-accordion.tsx`, `psai/components/faq-accordion.tsx` | FAQ, survival guide |
| Token file with contrast notes, theme injector | `lop/theme.config.ts`, `lop/components/theme-injector.tsx` | `theme.config.ts` with ratios written beside each pair |
| `pointer-fine` variant, tracking tokens, container | `lop/tailwind.config.ts:13-27`, `:75-86` | Tailwind config |
| Reduced-motion block, focus ring pair | `lop/app/globals.css:59-71`, `:486-506` | `globals.css` |
| Band classes with restated ink | `psai/app/globals.css:830-863` | Dark, paper and accent bands |
| Self-hosted font setup | `psai/lib/fonts.ts` | Fonts |
| Responsive hero `<picture>`, viewport-fitted headline | `psai/components/atira-home.tsx:265-316` | Hero |
| Top nav pills, mobile menu dialog | `psai/components/site-nav.tsx` | Desktop nav |
| Page grammars, feeling curve | `psai/docs/brand-guides/psai-page-craft.md` | Write into `docs/DESIGN.md` per page (LB-1) |
| Taste floor checklist | `psai/docs/brand-guides/psai-visual-system.md:79-152` | QA pass (LB-4) |
| Shell, lists, records, chips, buttons | `yea/shared/design-system.md` | Admin and portal side (LB-3) |

---

## 5. The 12 rules the LoveBurn build must follow

1. **Real media leads.** The first screen of Home is a real LoveBurn photo, full bleed at `100svh`, with a short headline fitted to the viewport. Generated art is texture only and never shown as the event.
2. **Three faces, fixed jobs.** One display face for every heading, one sans for body, one small stamp face for labels and wayfinding. No fourth. Anything a person must act on (date, time, price, rule) is body size or larger.
3. **One accent on neutrals, tokens by role.** Colors come from LoveBurn's own mark and photos, go into `theme.config.ts` as role tokens, and each text pair has its AA ratio written beside it. No pure black, no flat gray.
4. **Dark for atmosphere, paper for reading.** Use bands. Each band restates its own ink and accent. Long practical pages sit on a light band at a 45 to 75ch measure.
5. **One idea per section, and a section with nothing true to show does not render.** No filler, no placeholder cards. Unknown facts get one neutral line and an entry in `docs/OPEN-QUESTIONS.md`.
6. **Pick one page grammar per page and write it in `docs/DESIGN.md`.** No grid of identical cards and no three equal feature columns as page structure.
7. **Rhythm is tight against generous.** More space above a heading than below it. Fluid section padding. Phones do not inherit desktop air.
8. **Motion is slow, few, and optional.** Transform and opacity only, UI under 300ms, ease-out, hover gated to real pointers. The global reduced-motion block ships in the first commit. Anything that auto-plays has a pause control. Native scroll only.
9. **One primary action, one label, in the nav on every page.** One to three words, never wraps. Each page ends on a single ask. Phone nav is thumb-reachable, and the menu is a real dialog with focus trap and Esc.
10. **Every tap lands.** Hover, focus-visible, active and disabled on every control. A visible branded focus ring. Every submit shows a spinner and a pending label and disables until it returns.
11. **Plain words in LoveBurn's own voice.** Warm, direct, short. No em dashes, no AI vocabulary, no invented facts. Every date, price, name and number has a source URL in `docs/research/`.
12. **Fast and accessible by default.** Self-hosted fonts through `next/font`, responsive WebP or AVIF with real `sizes`, hero image at high priority, no third-party tags. Skip link, landmarks, alt text, AA contrast in light and dark. Screenshot desktop and mobile before calling a page done.
