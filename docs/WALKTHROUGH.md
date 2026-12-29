# Love Burn redesign concept | walkthrough

For Chris. Written in LB-4, 2026-12-07. Nothing in this project has been sent to Love Burn or anyone else.

**Live preview:** https://loveburn.vercel.app

Every page is marked noindex and says "Redesign concept, not the official site" in the footer. The address is the default Vercel one. No custom domain.

**Watch first:** an 80 second phone-width scroll through Home, Tickets, New here, Theme camps, Volunteer, Map, History and the volunteer form.
`~/.hermes/kanban/artifacts/t_40b473bc/loveburn-concept-mobile-walkthrough.mp4` (1080 x 1920, 104 MB) and `loveburn-concept-mobile-walkthrough-720.mp4` beside it (720 x 1280, 11 MB, small enough for Telegram).

![Their home page today beside the concept](screenshots/lb4/compare/home.jpg)

## LB-5: it is now a full replacement, ready to switch

Since LB-5 (2026-12-07) the site is a drop-in replacement for theloveburn.com as it stands today. Same facts, same forms, same links and files, in the new design. It needs no new facts and no decisions from the org.

- **Parity:** all 66 of their paths answer here, 132 of their 137 outbound targets are present, 5 are left out on purpose, 0 are missing. Table: [PARITY.md](PARITY.md). Check: `node scripts/qa-parity.mjs`.
- **Their tools, untouched:** TicketSpice, every Airtable form and directory, SignUp.com, the Google Forms, Drive files, PayPal, their own updates sign-up form, maps and videos. Directories and forms that their pages embed are embedded here and load when scrolled to.
- **Their files, copied:** the waiver, DMV guide, finance reports, maps and graphics are served from this site, so they no longer depend on their GoHighLevel storage.
- **New today on their site, already here:** the 2027 gate, placement and shuttle hours, on [Dates and schedule](https://loveburn.vercel.app/schedule).
- **Our own app is off the public path.** No page links to the intake forms, My burn or the admin. They stay as the optional phase 2.
- **One switch:** `SITE_LIVE=1` removes noindex and the concept line and turns on the sitemap, canonical URLs, real titles, the share image and their analytics. It is off.
- **What we need from them, and the runbook:** [GO-LIVE.md](GO-LIVE.md). Three things: a yes, ten minutes in GoDaddy, and leaving GoHighLevel as it is.

Try an old address: [loveburn.vercel.app/themecamp2026](https://loveburn.vercel.app/themecamp2026), [/signup](https://loveburn.vercel.app/signup), [/fulldisclosure](https://loveburn.vercel.app/fulldisclosure), [/gatehours](https://loveburn.vercel.app/gatehours).

## Where to look, in order

1. [Home](https://loveburn.vercel.app/) on your phone. Their poster, their words, one button.
2. [Tickets](https://loveburn.vercel.app/tickets). Price, path to the gate, one link out to their store.
3. [New here?](https://loveburn.vercel.app/new-here). The page their site does not have.
4. [Take part](https://loveburn.vercel.app/participate). Every way in, with what is open today.
5. [Map](https://loveburn.vercel.app/map) and [History](https://loveburn.vercel.app/history). Their own maps and theme art, shown whole.
6. [Start](https://loveburn.vercel.app/start). Phase 2, no longer linked from any page. Fill in the volunteer form, then find it in the admin.
7. [Admin](https://loveburn.vercel.app/admin/login). How to get in is below.

## The design in 10 lines

1. **Their show bill, in good order.** The site keeps Love Burn's own look and does not rebrand it.
2. **Black night ground, gold lettering, a red band with marquee bulbs.** Colors are sampled from their poster and wordmark.
3. **Three typefaces, down from six.** Rye for big words, Lobster for one script line per band, Besley for reading. Rye and Lobster are already on their site.
4. **Their logo and poster are used untouched.** The 2027 SHOWTIME! poster leads Home, with the words set as real text so a phone and a screen reader can read them.
5. **Pictures lead, words are few.** Each page opens with one big word over one of their photos, then the essentials as large lines.
6. **Detail is folded, not deleted.** Long rules sit under "The details". Sources sit under "Where this comes from".
7. **Five menu groups in place of nine top items and a second list of 22.** The burn, Tickets, Take part, Guide, About.
8. **One primary action.** Every "Get tickets" button goes to the Tickets page, and only that page links out to their ticket store.
9. **Every fact has a source, and unknowns say so.** Nothing is guessed. The list of gaps is in OPEN-QUESTIONS.md.
10. **Phone first.** A bottom dock holds Menu and Get tickets. Their Home is about 10,800 px tall on a phone. This one is about 5,700.

The full rule is [DESIGN.md](DESIGN.md).

## Page by page

Each sheet puts the page on theloveburn.com today on the left and the concept on the right, both at desktop width, top of the page. The left side was captured in the research card earlier on December 7, 2026. The right side was captured from the live preview in this card. All 40 sheets: [screenshots/lb4/compare/](screenshots/lb4/compare/).

Five pages have no counterpart on their site: Dates and schedule, Take part, Getting there, Accessibility and Sound. FAQ and About answer menu items that lead to a 404 or to the contact page today. Their `/lnt` page was not captured in research, so the Leave no trace sheet shows the concept only.

### The burn

| Page | Replaces on theloveburn.com | Side by side |
|---|---|---|
| [Home](https://loveburn.vercel.app/) | `/` | [sheet](screenshots/lb4/compare/home.jpg) |
| [New here?](https://loveburn.vercel.app/new-here) | `/contact (the 'What is Love Burn' text)` | [sheet](screenshots/lb4/compare/new-here.jpg) |
| [2027 theme: SHOWTIME!](https://loveburn.vercel.app/theme) | `/theme` | [sheet](screenshots/lb4/compare/theme.jpg) |
| [Dates and schedule](https://loveburn.vercel.app/schedule) | nothing, new page | [sheet](screenshots/lb4/compare/schedule.jpg) |
| [Map](https://loveburn.vercel.app/map) | `/map`, `/zonemap`, `/2026map`, `/earthmap` | [sheet](screenshots/lb4/compare/map.jpg) |
| [Art](https://loveburn.vercel.app/art) | `/artists`, `/artsheet` | [sheet](screenshots/lb4/compare/art.jpg) |
| [Theme camps](https://loveburn.vercel.app/camps) | `/themecamps` | [sheet](screenshots/lb4/compare/camps.jpg) |
| [Workshops and events](https://loveburn.vercel.app/workshops) | `/workshops` | [sheet](screenshots/lb4/compare/workshops.jpg) |

### Tickets

| Page | Replaces on theloveburn.com | Side by side |
|---|---|---|
| [Tickets](https://loveburn.vercel.app/tickets) | `/tickets`, `/ticketquestions` | [sheet](screenshots/lb4/compare/tickets.jpg) |
| [Low income tickets](https://loveburn.vercel.app/tickets/low-income) | `/discountapp` | [sheet](screenshots/lb4/compare/tickets-low-income.jpg) |
| [Kids](https://loveburn.vercel.app/kids) | `/children` | [sheet](screenshots/lb4/compare/kids.jpg) |
| [Parking, RVs and vans](https://loveburn.vercel.app/vehicles) | `/rv`, `/pumpouts` | [sheet](screenshots/lb4/compare/vehicles.jpg) |
| [Waiver](https://loveburn.vercel.app/waiver) | `/waiver` | [sheet](screenshots/lb4/compare/waiver.jpg) |

### Take part

| Page | Replaces on theloveburn.com | Side by side |
|---|---|---|
| [Take part](https://loveburn.vercel.app/participate) | nothing, new page | [sheet](screenshots/lb4/compare/participate.jpg) |
| [Volunteer](https://loveburn.vercel.app/volunteer) | `/volunteer`, `/signup`, `/esd` | [sheet](screenshots/lb4/compare/volunteer.jpg) |
| [Volunteer handbook](https://loveburn.vercel.app/volunteer/handbook) | `/handbook` | [sheet](screenshots/lb4/compare/volunteer-handbook.jpg) |
| [Art grants](https://loveburn.vercel.app/art-grants) | `/artsubmissions`, `/artproposals`, `/art` | [sheet](screenshots/lb4/compare/art-grants.jpg) |
| [Run a theme camp](https://loveburn.vercel.app/camps/organize) | `/themecamp2026`, `/themecamps2026`, `/themecampupdates`, `/tcupdate`, `/heavyequipment` | [sheet](screenshots/lb4/compare/camps-organize.jpg) |
| [Site operations (SOPP)](https://loveburn.vercel.app/sopp) | `/sopp` | [sheet](screenshots/lb4/compare/sopp.jpg) |
| [Mutant vehicles](https://loveburn.vercel.app/mutant-vehicles) | `/dmv`, `/dmvguide`, `/dmvapplication` | [sheet](screenshots/lb4/compare/mutant-vehicles.jpg) |
| [Fire and flame effects](https://loveburn.vercel.app/fire) | `/firecircle`, `/fireperimeter`, `/links (flame effects)` | [sheet](screenshots/lb4/compare/fire.jpg) |

### Guide

| Page | Replaces on theloveburn.com | Side by side |
|---|---|---|
| [Survival guide](https://loveburn.vercel.app/guide) | `/survivalguide`, `/ice` | [sheet](screenshots/lb4/compare/guide.jpg) |
| [Getting there](https://loveburn.vercel.app/getting-there) | nothing, new page | [sheet](screenshots/lb4/compare/getting-there.jpg) |
| [FAQ](https://loveburn.vercel.app/faq) | `/faq (404 today)`, `/contact (three menu items called FAQ)` | [sheet](screenshots/lb4/compare/faq.jpg) |
| [Accessibility](https://loveburn.vercel.app/accessibility) | `/accessibility (404 today)` | [sheet](screenshots/lb4/compare/accessibility.jpg) |
| [Sound](https://loveburn.vercel.app/sound) | `/sound (404 today)` | [sheet](screenshots/lb4/compare/sound.jpg) |
| [Leave no trace](https://loveburn.vercel.app/leave-no-trace) | `/lnt` | [sheet](screenshots/lb4/compare/leave-no-trace.jpg) |
| [Quick links](https://loveburn.vercel.app/links) | `/links` | [sheet](screenshots/lb4/compare/links.jpg) |

### About

| Page | Replaces on theloveburn.com | Side by side |
|---|---|---|
| [Who runs Love Burn](https://loveburn.vercel.app/about) | `/about (404 today)`, `/volunteer-team` | [sheet](screenshots/lb4/compare/about.jpg) |
| [Principles](https://loveburn.vercel.app/principles) | `/principles` | [sheet](screenshots/lb4/compare/principles.jpg) |
| [Consent and conduct](https://loveburn.vercel.app/consent) | `/consent` | [sheet](screenshots/lb4/compare/consent.jpg) |
| [File a report](https://loveburn.vercel.app/report) | `/consent (the 'File A Report' menu item)`, `/feedback` | [sheet](screenshots/lb4/compare/report.jpg) |
| [Where the money goes](https://loveburn.vercel.app/finances) | `/fulldisclosure` | [sheet](screenshots/lb4/compare/finances.jpg) |
| [History](https://loveburn.vercel.app/history) | `/archive (404 today)`, `/2026 (404 today)`, `/music` | [sheet](screenshots/lb4/compare/history.jpg) |
| [News](https://loveburn.vercel.app/news) | `/newsletters`, `/newsletter-submissions` | [sheet](screenshots/lb4/compare/news.jpg) |
| [Logos, graphics and video](https://loveburn.vercel.app/media) | `/logos`, `/graphics`, `/videos` | [sheet](screenshots/lb4/compare/media.jpg) |
| [Donate to the art](https://loveburn.vercel.app/donate) | `/donation-998281` | [sheet](screenshots/lb4/compare/donate.jpg) |
| [Contact](https://loveburn.vercel.app/contact) | `/contact` | [sheet](screenshots/lb4/compare/contact.jpg) |
| [Feedback](https://loveburn.vercel.app/feedback) | `/feedback` | [sheet](screenshots/lb4/compare/feedback.jpg) |
| [Privacy](https://loveburn.vercel.app/privacy) | `/privacy_policy` | [sheet](screenshots/lb4/compare/privacy.jpg) |

### What changed on the pages that matter most

- **Home.** Their headline and ticket button are baked into images today. Here they are text. Six bands: the bill, "No vendors. No animals. No whiners.", tickets, three ways in, the guide, the footer.
- **Tickets.** Today the store, a countdown and the rules share one long page. Here: what is on sale and what it costs, numbered steps to the gate, then the button out.
- **New here?** Today the "What is Love Burn" text sits on the contact page. Here it is its own page.
- **Take part.** New. One row per way to take part, each marked open or closed with its date.
- **Run a theme camp.** `/themecamp2026` becomes `/camps/organize`, with no year in the address.
- **Mutant vehicles.** Three of their pages become one, with their credited art car photos.
- **Map.** Four map pages become one. Five of their maps, tap for full size.
- **History.** Their theme art from 2023 to 2027 in one place. Their `/archive` is a 404 today.
- **News.** The Starlog newsletters, listed by date. Four of the links on their own page are dead today. The concept links working copies.
- **File a report.** Its own page, so the menu item no longer opens the consent page. The form sends nothing, on purpose.

## The app behind the site

Built on the YEA spec, smallest version: forms, a CRM, an admin, roles, a log.

- **Forms:** [/start](https://loveburn.vercel.app/start). Volunteer, theme camp, art grant, newsletter, contact. They save to the concept's own database. Nothing reaches Love Burn.
- **Admin:** [/admin](https://loveburn.vercel.app/admin). Home, Requests, Burners, Applications, Site, Leads and crew, Agents, Log.
- **My burn:** [/my](https://loveburn.vercel.app/my). What a signed-in burner sent and where it stands.
- All data is demo data: 7 DEMO users, 14 DEMO people, 6 requests, 6 applications. No real people.

### How to get into the admin

There is no mail sender, on purpose, so a sign-in link is not emailed. Ask Urza for a link and one arrives in Telegram. It works once and signs you in as the DEMO Producer, who sees everything. Open it and press Sign in.

For the record, the link comes from this checkout:

```
cd ~/dev/loveburn
node scripts/admin-link.mjs                               # DEMO Producer
node scripts/admin-link.mjs demo.art@loveburn.example     # an art lead
node scripts/admin-link.mjs demo.viewer@loveburn.example  # read only
node scripts/admin-link.mjs demo.sunny@loveburn.example   # a burner, lands on My burn
```

Screenshots of every admin screen, desktop and phone: [screenshots/lb4/](screenshots/lb4/).

## What LB-4 checked

On the live preview, December 7, 2026.

- **Every route, in a real browser, at 1440 and 390 px wide:** 47 routes (40 pages, the 6 form pages, sign-in, My burn), 94 page loads. After the fixes: all return 200, no console errors, no failed requests, no broken images, no image without alt text, no sideways scroll, no accessibility violations from axe (contrast included), noindex in the header and the page, and the concept line on every page. Raw result: [qa/lb4-qa.json](qa/lb4-qa.json). Script: `scripts/qa.mjs`.
- **Every link:** 127 checked. 125 return 200. The other two are Love Burn's Facebook page and group, which answer 400 to any script and open in a browser.
- **Admin, signed in:** 9 screens at both widths, no errors, no sideways scroll. Script: `scripts/qa-admin.mjs`.
- **Lighthouse, mobile:**

| Page | Performance | Accessibility | Best practices | LCP | CLS |
|---|---|---|---|---|---|
| Home | 100 | 100 | 100 | 1.6 s | 0 |
| Tickets | 99 | 100 | 100 | 1.9 s | 0 |
| Take part | 100 | 100 | 100 | 1.4 s | 0 |

  SEO reads 66 on all three for one reason: the pages are noindex, as the brief requires. Numbers: [qa/lighthouse/summary.json](qa/lighthouse/summary.json).
- **Facts:** every date, price, count, name and deadline in the 39 content files, Home and the forms was checked against `docs/research`. Prices, dates and deadlines matched. Nine problems were found and fixed (list below).

### What LB-4 fixed

1. Sideways scroll on `/camps/organize` (both widths), `/mutant-vehicles` (desktop) and the theme camp form (phone). Causes: a long email address in the head facts, and a button that would not wrap.
2. A duplicate landmark label on `/mutant-vehicles`.
3. Seven links to research files in the private repo, which gave a 404 to anyone signed out. They are now named, not linked.
4. The Ranger report site link, which does not resolve. `/report` and `/feedback` now point to their feedback form and say so.
5. Starlogs 5 to 8 on `/news`, which returned 502. They now link to working copies on the other host their page uses.
6. Pumpout days: "Saturday or Sunday" was wrong. Their page lists Saturday, Sunday and Monday.
7. Camp codes: December 6 was the cutoff for the Early Bird price, not for the code. Fixed on `/camps` and `/tickets`.
8. The privacy page described an earlier build (no accounts, a theme cookie, forms that save nothing). It now says what the site does.
9. `/media` said no 2027 poster is shown. The posters are shown, and it says where.
10. FAPS, FAST and PROBE Explorers were filed under groups with no source. They are now listed without a group.
11. The 2023 theme was spelled two ways. Both now follow their own theme art: "Carnavale".
12. The theme camp form did not say registration is closed for 2027. It does now.
13. The sound page gave wording for each warning that the handbook does not. It now says only "two warnings, then unplugged".
14. Four small accessibility fixes in the admin (button name, an empty table header, select labels, keyboard reach for wide tables).

### Not checked, or left as is

- Image alt text was checked for presence on every image, not word by word against each picture.
- Which year each past map shows was taken from the file names and captions in LB-2c, not re-verified.
- Contrast was checked by axe on every page. Text set over photos is outside what axe can measure, so those were looked at by eye on Home and Tickets only.
- Old addresses such as `/themecamp2026` redirect since LB-5.
- The video shows 8 of the 47 routes.

## Open questions

[OPEN-QUESTIONS.md](OPEN-QUESTIONS.md) is one numbered list, each with a recommendation. The five that need you first:

1. **Who sees this first (8).** Recommend one producer you know, before any link goes around.
2. **The live forms (61).** Recommend keeping them live while only you have the link.
3. **Permission for the logo and photos (20).** Recommend asking in the same conversation where you show it.
4. **Art and camp directories (2).** Recommend seeding them from their public Airtable as labeled sample data.
5. **The agent chat (59).** Recommend leaving it off for the first showing.
