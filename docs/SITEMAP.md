# Love Burn | sitemap

Card LB-1, written 2026-12-07. Source of truth: `lib/sitemap.json` (this file's tables are generated from it). Current-site paths come from [research/current-site.md](research/current-site.md).

**LB-2, 2026-12-07:** all 40 pages are built. Each inner page is one typed file in `content/pages/`, rendered by `app/[...slug]/page.tsx`.

## What changes

- **Nine top items and a second list of 22 become five groups** and one button: The burn, Tickets, Take part, Guide, About, and Get tickets.
- **Labels go where they say.** Every menu item has its own page. Nothing called FAQ opens the contact page.
- **URLs are plain words with no year or auto-generated slug.** `/themecamp2026` becomes `/camps/organize`. `/donation-998281` becomes `/donate`.
- **Third-party embeds and redirects become pages.** Airtable directories, the Drive handbook, the SOPP site and Google maps all get a readable page. Since LB-5 every form and directory is the same one their site uses today (Airtable, Google Forms, SignUp.com, TicketSpice, PayPal), linked or embedded. Our own forms are the optional phase 2, off the public path.
- **One primary action.** Every "Get tickets" button goes to `/tickets`. Only that page links out to the ticket store.
- **Every old path redirects** to its new home (table at the end), so nothing the community has bookmarked breaks.

## Navigation

Desktop top bar: mark, date and place, **New here?**, **Tickets**, **Take part**, **Guide**, **About**, a Menu button, and **Get tickets**. Phone: mark and date on top; **Menu** and **Get tickets** in a bottom dock. The Menu is a full-screen dialog listing every page by group. The footer repeats every page, plus the consent line.

Built so far: Home. Every other page below renders a designed "next up" state that says what it will hold and links the matching page on the official site.


## The burn

What it is, this year's theme, and what is on the ground.

| New page | Path | Replaces on theloveburn.com | What it holds |
|---|---|---|---|
| Home (built) | `/` (not in the menu, linked from its parent) | `/` | Dates, place and price as real text. A short menu of jobs. What Love Burn is. Key dates. The short version of the rules. |
| New here? **(new)** | `/new-here` | /contact (the 'What is Love Burn' text) | What it is and is not, who it is for, what it costs in total, what a first day looks like, how to find a camp. |
| 2027 theme: SHOWTIME! | `/theme` | `/theme` | The theme essay by the Art Director, the performance focus for 2027, the theme graphics. |
| Dates and schedule **(new)** | `/schedule` | nothing | Gate hours, key deadlines, burn nights, quiet hours, exodus. One timeline, and the next deadline at the top. |
| Map | `/map` | `/map`, `/zonemap`, `/2026map`, `/earthmap` | The current year's map first, as a page that fits a phone. Past maps in an archive below. |
| Art | `/art` | `/artists`, `/artsheet` | A searchable directory of art projects as real pages, with photos and artist credit. |
| Theme camps | `/camps` | `/themecamps` | A searchable directory of camps, with what each one gifts and how to join. |
| Workshops and events | `/workshops` | `/workshops` | What is happening and when, with a pointer to the Dust app for the live list. |

## Tickets

One path: ticket, parking, RV, kids.

| New page | Path | Replaces on theloveburn.com | What it holds |
|---|---|---|---|
| Tickets | `/tickets` | `/tickets`, `/ticketquestions` | Every round as a card with status, price with fees and dates. A numbered path to a ticket. Transfers, codes and rules. The button out to the ticket store. |
| Low income tickets | `/tickets/low-income` | `/discountapp` | Who it is for, the volunteer hours it carries, when requests open, the request form. |
| Kids | `/kids` | `/children` | Child ticket prices and deadlines, the rules for minors, Kidsville, the request form. |
| Parking, RVs and vans | `/vehicles` | `/rv`, `/pumpouts` | Parking passes, RV and van passes by size, where RVs go, pumpouts. |
| Waiver | `/waiver` (not in the menu, linked from its parent) | `/waiver` | The waiver as a readable page, with the PDF to download. |

## Take part

Nobody attends. Everybody participates.

| New page | Path | Replaces on theloveburn.com | What it holds |
|---|---|---|---|
| Take part **(new)** | `/participate` | nothing | One row per way to take part, each with its state today: open, closed, or coming soon, and the date it changes. |
| Volunteer | `/volunteer` | `/volunteer`, `/signup`, `/esd` | Why everyone gives 4 hours, the hours ladder, departments with open shifts, medical volunteers, sign up. |
| Volunteer handbook | `/volunteer/handbook` (not in the menu, linked from its parent) | `/handbook` | The handbook as web pages you can search, not a Drive PDF. |
| Art grants | `/art-grants` | `/artsubmissions`, `/artproposals`, `/art` | What gets funded, deadlines, grant counts by year, what support comes besides cash, the proposal form. |
| Run a theme camp | `/camps/organize` | `/themecamp2026`, `/themecamps2026`, `/themecampupdates`, `/tcupdate`, `/heavyequipment` | Registration dates, directed tickets, sound classes, updates, heavy equipment requests. A year-free URL. |
| Site operations (SOPP) | `/sopp` (not in the menu, linked from its parent) | `/sopp` | The required reading for camp organizers, readable without a Google login. |
| Mutant vehicles | `/mutant-vehicles` | `/dmv`, `/dmvguide`, `/dmvapplication` | What counts, the four steps, the deadline, golf carts and e-bikes, the guide. |
| Fire and flame effects **(new)** | `/fire` | `/firecircle`, `/fireperimeter`, /links (flame effects) | Flame effects registration, fire circle and fire perimeter sign up, the fire rules as a page. |

## Guide

Before you go, at the gate, inside, leaving.

| New page | Path | Replaces on theloveburn.com | What it holds |
|---|---|---|---|
| Survival guide | `/guide` | `/survivalguide`, `/ice` | Ordered by time: before you go, at the gate, inside, leaving. A 'read this if nothing else' box and a packing list with yes and no columns. |
| Getting there **(new)** | `/getting-there` | nothing | The address, check-in, parking, shuttle, rideshare, airports, bikes. |
| FAQ **(new)** | `/faq` | /faq (404 today), /contact (three menu items called FAQ) | Real questions with short answers, grouped by tickets, camping, kids, vehicles, rules. |
| Accessibility **(new)** | `/accessibility` | /accessibility (404 today) | Mobility check-in, accessible camping, shuttles, who to ask. |
| Sound **(new)** | `/sound` | /sound (404 today) | Quiet hours, sound classes for camps, what happens after a warning. |
| Leave no trace **(new)** | `/leave-no-trace` | `/lnt` | What it means on a beach in a public park, the MOOP map, camp check-out. |
| Quick links | `/links` | `/links` | The cheat sheet for returning burners, and who to contact when your show falls apart. |

## About

Who runs it, how it is run, where the money goes.

| New page | Path | Replaces on theloveburn.com | What it holds |
|---|---|---|---|
| Who runs Love Burn **(new)** | `/about` | /about (404 today), `/volunteer-team` | The org, the leads, how decisions get made, and one clear statement of what Love Burn is and is not affiliated with. |
| Principles | `/principles` | `/principles` | The 10 Principles they are inspired by, plus Consent and Radical Accountability, each as a designed card. |
| Consent and conduct | `/consent` | `/consent` | Ask first, FRIES, the code of conduct, who to find on site. |
| File a report **(new)** | `/report` | /consent (the 'File A Report' menu item), `/feedback` | A real form, and the on-site options: Rangers, Sanctuary, the Consent team. |
| Where the money goes | `/finances` | `/fulldisclosure` | The founder's letter, what a ticket pays for, grants by year, a report for every year since 2014. |
| History **(new)** | `/history` | /archive (404 today), /2026 (404 today), `/music` | Themes and dates by year, past maps, after movies. |
| News | `/news` | `/newsletters`, `/newsletter-submissions` | Updates in date order, the newsletter sign up, how to submit news. |
| Logos, graphics and video | `/media` | `/logos`, `/graphics`, `/videos` | Logo downloads with the usage rules, community graphics as a light gallery, the video archive. |
| Donate to the art | `/donate` | `/donation-998281` | What a donation funds and the button out to the giving rail. |
| Contact | `/contact` | `/contact` | Who answers what, and when. Not an FAQ. |
| Feedback | `/feedback` (not in the menu, linked from its parent) | `/feedback` | The after-event feedback form. |
| Privacy | `/privacy` (not in the menu, linked from its parent) | `/privacy_policy` | A privacy policy for this site, not the 2021 app template. |

## Pages they lack today (12)

- **New here?** `/new-here`: What it is and is not, who it is for, what it costs in total, what a first day looks like, how to find a camp.
- **Dates and schedule** `/schedule`: Gate hours, key deadlines, burn nights, quiet hours, exodus. One timeline, and the next deadline at the top.
- **Take part** `/participate`: One row per way to take part, each with its state today: open, closed, or coming soon, and the date it changes.
- **Fire and flame effects** `/fire`: Flame effects registration, fire circle and fire perimeter sign up, the fire rules as a page.
- **Getting there** `/getting-there`: The address, check-in, parking, shuttle, rideshare, airports, bikes.
- **FAQ** `/faq`: Real questions with short answers, grouped by tickets, camping, kids, vehicles, rules.
- **Accessibility** `/accessibility`: Mobility check-in, accessible camping, shuttles, who to ask.
- **Sound** `/sound`: Quiet hours, sound classes for camps, what happens after a warning.
- **Leave no trace** `/leave-no-trace`: What it means on a beach in a public park, the MOOP map, camp check-out.
- **Who runs Love Burn** `/about`: The org, the leads, how decisions get made, and one clear statement of what Love Burn is and is not affiliated with.
- **File a report** `/report`: A real form, and the on-site options: Rangers, Sanctuary, the Consent team.
- **History** `/history`: Themes and dates by year, past maps, after movies.

## Every current path and its new home

All 66 paths found on the current site (59 in LB-1, 7 more in the LB-5 crawl), including redirects and the ones that are 404 today. Every one is live as a redirect now, on the preview too: the table is `lib/redirects.json`, read by `next.config.mjs`. Paths with capital letters are lower-cased first (in `app/(site)/[...slug]/page.tsx`). They are temporary redirects until a week after go-live, see [GO-LIVE.md](GO-LIVE.md). `node scripts/qa-parity.mjs` tests each one.

| Current path | What it is today | New home |
|---|---|---|
| `/` | Home | / |
| `/tickets` | Redirect to the TicketSpice store | /tickets |
| `/ticketquestions` | Ticket info and FAQ | /tickets (questions move to /faq) |
| `/theme` | 2027 theme essay | /theme |
| `/artsubmissions` | Art grants status | /art-grants |
| `/artproposals`, `/art` | Art proposal form entry | /art-grants |
| `/artists` | Art directory (Airtable embed) | /art |
| `/artsheet` | Redirect to an Airtable grid | /art |
| `/themecamps` | Camp directory (Airtable embed) | /camps |
| `/themecamp2026`, `/themecamps2026` | Theme camp info for 2027 | /camps/organize |
| `/themecampupdates`, `/tcupdate` | Camp update form | /camps/organize |
| `/heavyequipment` | "Form coming soon" | /camps/organize |
| `/dmv`, `/dmvguide`, `/dmvapplication` | Mutant vehicles | /mutant-vehicles |
| `/workshops` | Workshops and events | /workshops |
| `/music` | 2025 set lists (stale) | /history |
| `/volunteer` | Volunteer hub | /volunteer |
| `/signup` | Redirect to SignUp.com shifts | /volunteer |
| `/handbook` | Redirect to a Drive PDF | /volunteer/handbook |
| `/esd` | Redirect to a Google Form for medics | /volunteer |
| `/volunteer-team` | Meet "The Org" (Airtable embed) | /about |
| `/survivalguide` | Survival guide, one long page | /guide |
| `/principles` | Principles | /principles |
| `/consent` | Consent and conduct; also where "File A Report" lands | /consent, and /report for reports |
| `/children` | Redirect to an Airtable child ticket form | /kids |
| `/discountapp` | Low income ticket request | /tickets/low-income |
| `/rv` | Redirect to an Airtable RV form | /vehicles |
| `/pumpouts` | Redirect to a second TicketSpice page | /vehicles |
| `/ice` | Redirects to the ticket site, which sends it home (dead end) | /guide |
| `/map` | Maps, past years first | /map |
| `/zonemap`, `/2026map`, `/earthmap` | Redirects to a PNG and Google My Maps | /map |
| `/fulldisclosure` | Finances | /finances |
| `/donation-998281` | Donate | /donate |
| `/contact` | Contact, used as the FAQ | /contact |
| `/links` | Link list | /links |
| `/logos`, `/graphics` | Logo and graphics downloads | /media |
| `/newsletters`, `/newsletter-submissions` | Newsletters | /news |
| `/videos` | Video archive | /media |
| `/feedback` | Redirect to an Airtable form | /feedback |
| `/firecircle`, `/fireperimeter` | Redirects to Google Forms | /fire |
| `/sopp` | Redirect to their theme camp page since 2026-12-07 (was a Google Site behind a login) | /sopp |
| `/waiver` | Redirect to a PDF | /waiver |
| `/lnt` | Redirect to a Google Site, not in the menu | /leave-no-trace |
| `/privacy_policy` | 2021 app privacy template | /privacy |
| `/faq` | 404 | /faq |
| `/about` | 404 | /about |
| `/archive`, `/2026` | 404 | /history |
| `/sound` | 404 | /sound |
| `/accessibility` | 404 | /accessibility |
| `/gatehours` | Gate, placement, shuttle and wristband hours (new on 2026-12-07) | /schedule |
| `/dmvapp` | Redirect to the Airtable DMV application | /mutant-vehicles |
| `/vol` | Redirect to /signup (printed on the arrival guide) | /volunteer |
| `/workshopsubmission` | 404, still linked from /music | /workshops |
| `/ThemeCamps`, `/DMV`, `/RV`, `/SOPP` | Capitalised forms their own pages link | the same homes as the lower-case paths |

Also kept as links out, not pages: the TicketSpice store (`tickets.theloveburn.com/2027`), the Ranger report site (`tickets.loveburnrangers.org`), the Dust app, and their social channels.
