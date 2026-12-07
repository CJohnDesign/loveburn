# Current site | theloveburn.com

Read 2026-12-07 with a headless Chrome crawl (desktop 1440px, mobile 390px). Raw extracts: `~/.hermes/kanban/workspaces/t_68a4e115/data/current/`. Screenshots: `screenshots/current/<slug>-desktop.jpg` and `-mobile.jpg`.

## Domains
| Domain | What it is | Source |
|---|---|---|
| https://theloveburn.com | Main site. Found by search, not guessed (Time Out and Meetup both point to it). | https://www.timeout.com/miami/things-to-do/love-burn-2020 |
| https://loveburn.org | Redirects to theloveburn.com | curl, 2026-12-07 |
| https://tickets.theloveburn.com/2027 | Ticket store (TicketSpice by Webconnex, behind Cloudflare). The bare subdomain root shows a copy of the main home page. | page source, footer "TicketSpice Event Ticketing Software" |
| tickets.loveburnrangers.org | Ranger issue reports, linked from the feedback form | https://theloveburn.com/feedback |

## Platform
- GoHighLevel / LeadConnector funnel builder. Response header `x-ghl-serve-region`, assets from `stcdn.leadconnectorhq.com`, images through `images.leadconnectorhq.com` from `assets.cdn.filesafe.space`.
- Footer on every page carries a stray plain-text link "https://app.completecoursecreator.com/" (a white-label GoHighLevel login) and a stray "." link to http://ones.so/.
- `sitemap.xml` is an empty `<urlset>`. `robots.txt` is empty. No meta generator. Search engines get no page list.
- Everything dynamic is a third-party embed or redirect: Airtable (art directory, camp directory, volunteer leads, forms), Google Forms, Google Drive, Google My Maps, Google Sites, SignUp.com, TicketSpice, PayPal, YouTube, dust.events.

## Navigation as built
Desktop top bar, in browser-default Times, on black: **Art, Theme Camps, Registration, Volunteer, Community, Stuff, Map, Donate, Tickets**. Above it one line: "Feb 11-14, 2027 | Interactive Art Community Event in Miami, Florida since 2014".

Dropdown contents (label -> where it really goes):
- **Art**: Art Directory -> /artists. LOGOS -> /logos.
- **Theme Camps**: Theme Camps Directory -> /themecamps. Theme Camp DGS & Updates -> /themecampupdates. Heavy Equipment Request -> /heavyequipment. Flame Effects Registration -> /links (a generic link list).
- **Registration** (-> /ticketquestions): Art Proposal Registration -> /artsubmissions. DMV Registration -> /dmv. Submit Flame & Fire Effects -> a Google Form. Theme Camp Registration -> /themecamp2026. Workshop Registration -> /theme (the theme essay). Workshops Directory -> /workshops.
- **Volunteer**: Volunteer Shifts -> /signup (redirects to SignUp.com).
- **Community** (-> Facebook): FB Page, FB Group, IG Page, Videos (YouTube), Contact, Donate.
- **Stuff** (-> /contact): FAQ & Guides -> /contact. Consent. Finances -> /fulldisclosure. Logos. Privacy Policy App. App iPhone. App Android.
- **Map**: Site Map -> /map. Google Map -> /map.
- **Tickets**: Ticket Questions. FAQ -> /contact. Consent & Code of Conduct.
- A second mega list sits lower in the menu markup: 2027 Event, Art Proposals, Theme Camps, DMV, LINKS, Maps, Graphics, Tickets, Volunteer Handbook, Volunteer Medic, APPs, Newsletters, Meet "The Org", Survival Guide, Animals -> /contact, Feedback Form, File A Report -> /consent, Principles, Children, Low Income Ticket Requests, Event Guides -> /themecamps, FB Burgin Group for Newbies.

Footer: CONTACT (a mailto to volunteers@), ARCHIVE (-> /videos), "Questions??? Email tickets@theloveburn.com", copyright "2014-2026", trademark line.

## Sitemap (every page found)
Weight is transfer size on a cold desktop load.

| Path | Purpose | Copy summary | Weight | Notes |
|---|---|---|---|---|
| / | Home | Hero image carousel (text baked into images), What is Love Burn, mission, full SHOWTIME theme essay signed "Jack Trash, Love Burn Art Director", four CTA tiles, photo strip, "This is NOT a festival", rules in caps, volunteers thank-you, Burning Man notice | 12.1 MB, 105 requests | 10.6 MB is images. 2 h1. 26 of 36 images have no alt. Desktop 6,480px tall, mobile 10,827px |
| /tickets | Redirect to tickets.theloveburn.com/2027 | Ticket store, see Ticketing | 7.1 MB | |
| /ticketquestions | Ticket info and FAQ | Round dates, price build-up, parking prices, transfers, DTC and artist codes, RV rule, long "Do You Really Have to Go To Love Burn?" essay | 2.5 MB | Says "Next general round ... December 1, 2026" (past). Best-written page for voice |
| /theme | 2027 theme essay | SHOWTIME text, longer than home version; says a larger share of art grants goes to performance and live acts | 1.7 MB | Load event never fired in 45s (four Airtable embeds) |
| /artsubmissions | Art grants status | "Art Applications Now CLOSED", 429+ proposals, yearly grant counts, grant rules | 4.5 MB | Still says "Let's create even more art and magic for February 5-8, 2026!" |
| /artproposals, /art | Art proposal form entry | "2027 ART PROPOSALS CLOSED", Airtable form link | 1.6 MB | /art redirects to /artproposals |
| /artists | Art directory | Airtable embed of 2027 art projects | 2.6 MB | Content invisible to search and to screen readers |
| /artsheet | Redirect to an Airtable grid "TC List of Art" | | 7.4 MB, 736 requests | |
| /themecamps | Camp directory | "Theme Camp Submissions are now CLOSED", Airtable list of submitted camps | 2.1 MB | No h1 |
| /themecamp2026 (also /themecamps2026) | Theme camp info for 2027 | Registration closed Sept 30, 2026, DTC note, what theme camps are, SOPP link | 4.7 MB | URL says 2026, content is 2027 |
| /themecampupdates | TCO update form entry | Changes to camper count, DTCs, site map | 2.0 MB | |
| /heavyequipment | Heavy equipment request | "Form coming soon" | 1.8 MB | Placeholder |
| /dmv, /dmvguide, /dmvapplication | Mutant vehicles | What counts, golf carts, e-bikes, deadline Jan 11, 2027, four-step process, PDF guide | 2.3 MB | Clear and well organized |
| /workshops | Workshops and events | Listings live in the Dust app; nobody is paid; gifting | 1.3 MB | Load event never fired in 45s |
| /music | "Share your music played at Love Burn 2025" | Set list share link | | Stale (2025) |
| /volunteer | Volunteer hub | Sign up, handbook, ESD, Airtable form, leads chart, three volunteer photo cards | 2.9 MB | 10 h1 |
| /signup | Redirect to SignUp.com group "2027 Love Burn" | Department shift lists with fill counts (e.g. Commissary 94 of 153, Boneyard 12 of 90 on 2026-12-07) | | Third-party UI with ads chrome |
| /handbook | Redirect to a Google Drive PDF "LB27 Volunteer Handbook" (12 pages, updated 11/16/2026) | Roles, perks, conduct, departments, radio protocol, sound policy | | PDF only |
| /esd | Redirect to a Google Form for medical volunteers | | | |
| /volunteer-team | Meet "The Org" | Airtable embed of leads, volunteer spotlight | 2.0 MB | |
| /survivalguide | Survival guide | When, ID and waiver, clothing-optional zones, GPS address, bikes, long packing list, kids, no pets, lost and found | 2.7 MB | 9,900px desktop, 13,029px mobile, one page, no anchors |
| /principles | Principles | The 10 Principles text, plus Consent, with the Burning Man notice | 3.3 MB | Opens with "Please ignore the Dates and Theme in video ... we need to update it" |
| /consent | Code of conduct and consent | Consent explainer, FRIES, code of conduct, removal grounds, "Principle Zero: Radical Accountability" | 2.0 MB | "File A Report" in the menu lands here, with no form |
| /children | Redirect to an Airtable child ticket form | Rules for minors, prices | | Links page calls it "(closed)" while the form is live |
| /discountapp | Low income ticket request | Airtable form embed | 1.8 MB | |
| /rv | Redirect to an Airtable RV pass request form | Rules, priority list, apply by Nov 30 | | |
| /pumpouts | Redirect to tickets.theloveburn.com/pumpout27 | | | |
| /ice | Redirects to the home page | | | Dead end, linked from the ticket page as "opening soon" |
| /map | Maps | "2027 Maps - COMING SOON", then 2026, 2025, 2024, 2023 maps | 9.6 MB | Mobile page is 650px wide in a 390px screen (sideways scroll) |
| /zonemap, /2026map, /earthmap | Redirects to a PNG and two Google My Maps | | | |
| /fulldisclosure | Finances | Letter signed "Prosperity, Founder of Love Burn", grant counts by year, financial PDF per year 2014 to 2026 | 2.3 MB | Strong trust asset, buried under "Stuff" |
| /donation-998281 | Donate | "DONATE TO THE ART", PayPal link | 2.7 MB | Auto-generated URL slug |
| /contact | Contact, also used as FAQ | What is Love Burn, dates, mission, rules | 2.2 MB | 14 h1. No FAQ here although three menu items named FAQ point to it |
| /links | Link list | Everything in one list with emoji headers, who to email | 2.3 MB | The most useful page for a returning burner |
| /logos, /graphics | Logo and graphics downloads | Usage rules, trademark, Drive folder | 2.5 MB, 16.8 MB | /graphics is 22,636px tall, 72 images without alt |
| /newsletters | Newsletters | "Follow Us On Instagram for Latest Updates for Love Burn 2026. Updated 10/13/2025", 2024 Starlogs | 4.6 MB | Stale by two events |
| /newsletter-submissions | News submission form | | | |
| /videos | Videos ("ARCHIVE" in footer) | After movies 2023 to 2025, daily recaps | 5.4 MB | |
| /feedback | Redirect to an Airtable feedback form | | | |
| /firecircle, /fireperimeter | Redirects to Google Forms | | | |
| /tcupdate | Redirect to an Airtable form | | | |
| /sopp | Redirect to a Google Site that demands a Google sign-in | Site Operations Program Protocols, required reading for camp organizers | | Login wall on required reading |
| /waiver | Redirect to a PDF | | | |
| /lnt | Redirect to a Google Site "MOOP map check out" | | | Not linked from the menu |
| /privacy_policy | App privacy policy | Generic template, effective January 7, 2021, written for the old app | 2.7 MB | |
| /faq, /about, /archive, /sound, /accessibility, /2026 | 404 | | | No FAQ page exists |

## Ticketing flow
1. Any "Tickets" link goes to https://tickets.theloveburn.com/2027 (TicketSpice). One long page: "Know before you buy", hero, "Tickets & dates", rules, links, fine print, then the order form.
2. Products on 2026-12-07: "ADULT Love Burn 2027 Event Ticket for 1 Person OMG" at $560.25 ($499.00 + $61.25 fee), max 2 per order, and "PARKING PASS: Car Only 2027" at $165.64 ($150.00 + $15.64 fee), max 1.
3. Optional donation field, "Directed Ticket Code (DTC)" box, terms checkbox, billing, card. Sales tax added at the end.
4. After purchase an email from LoveBurn@ticketspice.com carries the waiver link and ticket validation. Transfers and name changes happen on the same site.
5. Side flows live elsewhere: RV pass (Airtable request, then a code by email), child tickets (Airtable request, then purchase), low income (Airtable), pumpouts (second TicketSpice page), ice (dead link).

Problems in the flow: the hero still says "Early Bird tickets end December 1" and "$426.00 + fees ... total = $499.95" while the only ticket for sale is the $560.25 OMG ticket. A buyer has to read about 2,000 words before the first price. Round dates sit on a different page (/ticketquestions) and are out of date.

## Forms
No native forms on the main site. Airtable: art proposal, theme camp update, volunteer interest, discount ticket, child ticket, RV pass, feedback. Google Forms: flame effects, fire circle, fire perimeter, ESD medical. SignUp.com: shifts. TicketSpice: purchase. PayPal: donation. Email is the fallback for everything (tickets@, volunteers@, placement@, art@, dmv@).

## Visual design
- **Fonts loaded**: Inter, Rye, Roboto, Quicksand, Lobster, Fjalla One, Lato, Montserrat, every one requested in 18 weights. In use on the home page by character count: Arial 2,883, Inter 2,505, Rye 334, Fjalla One 98, Roboto 78, Times 42 (the nav), Lobster 33. Six families on one page, and the nav falls back to Times.
- **Type sizes**: body 18px and 20px, some 22px. Fine for reading.
- **Colors (home)**: black `rgb(0,0,0)` background, amber `rgb(219,139,23)`, cream `rgb(251,242,224)` and `rgb(255,247,233)`, red `rgb(233,61,61)`, oxblood `rgb(123,44,37)`, yellow `rgb(255,227,0)`, orange `rgb(243,107,33)`, navy `rgb(7,20,38)`.
- **Logo**: changes each year with the theme. 2027 is a heart wearing a top hat (three variants) beside a gold "LOVE BURN 2027" Western wordmark. Saved in `public/legacy/logo/`.
- **Hero**: an image carousel. Headline, subhead, the "Tickets on sale now" button, location and dates are all pixels inside the image, so none of it is text, none of it is clickable as drawn, and it shrinks to unreadable on a phone.
- **Photo inventory**: about 200 distinct images across the site. Roughly 20 are real event photos (six on the home page, three volunteer cards, DMV art cars, survival guide). The rest are promo graphics, banners, logos and maps. Photographer credit is shown on almost none. 2 of every 3 images have no alt text.
- **Motion**: carousel arrows and YouTube embeds. Nothing else.

## Mobile
- Pages fit 390px except /map (650px wide, sideways scroll).
- Home is 10,827px tall on a phone. Survival guide 13,029px. Graphics 25,468px. No in-page anchors or table of contents anywhere.
- Airtable grids inside iframes are close to unusable on a phone: tiny text, scroll inside scroll.
- The hero text is an image, so on mobile the dates and CTA are a few pixels tall.

## Load weight
| Page | Transfer | Requests |
|---|---|---|
| /graphics | 16.8 MB | 136 |
| / | 12.1 MB | 105 |
| /map | 9.6 MB | 85 |
| /artsheet (Airtable) | 7.4 MB | 736 |
| tickets.theloveburn.com/2027 | 7.1 MB | 68 |
| /videos | 5.4 MB | 112 |
| typical inner page | 2 to 3 MB | 60 to 85 |

About 290 KB of script and 850 KB of other payload ship on every page before content. Home images are served as 3,000 to 5,000px originals.

## Broken or stale (all seen 2026-12-07)
1. Ticket page hero advertises Early Bird ending December 1 and a $499.95 total. The live price is $560.25.
2. /ticketquestions: "Next general round: Last chance at Early Bird price: Tuesday, December 1, 2026".
3. /artsubmissions: "Let's create even more art and magic for February 5-8, 2026!"
4. /newsletters: "Latest Updates for Love Burn 2026. Updated 10/13/2025". Last newsletters listed are from 2023.
5. /principles: "Please ignore the Dates and Theme in video."
6. /map: 2027 maps "COMING SOON"; page leads with maps marked PAST and OLD.
7. /heavyequipment: "Form coming soon".
8. /ice redirects to home. /sopp needs a Google login.
9. /music is about 2025 set lists.
10. Menu labels that go somewhere else: FAQ and "FAQ & Guides" and "Animals" -> /contact; "Workshop Registration" -> /theme; "Flame Effects Registration" -> /links; "Event Guides" -> /themecamps; "APP Android" -> dust.events; "File A Report" -> /consent.
11. Two apps are promoted at once: the old "Love Burn Miami" iOS app and Dust. Workshops page says Dust is the one in use.
12. /themecamp2026 holds 2027 content. Donate lives at /donation-998281.
13. /links says child tickets are "(closed)"; the child ticket form is open with prices.
14. Art grant counts disagree between pages: /artsubmissions says 2026 had "326+ proposals, 226+ granted" and 2025 "310+"; /fulldisclosure says 2026 "365+ proposals, 235+ granted" and 2025 "300+". For 2027, the same page says both "229+ Granted" and "Offered 277+ Grants".
15. Footer: stray completecoursecreator.com URL and a "." link to ones.so on every page. Copyright reads 2014-2026.
16. Empty sitemap.xml and robots.txt; one meta description reused almost everywhere; up to 14 h1 tags on a page.

## What a first-timer cannot find
- A plain "what is this, is it for me" page. The answer is spread over home, /contact and /ticketquestions.
- The venue name and address. Home says "Miami, Florida" and "Virginia Key". "Historic Virginia Key Beach Park" appears only deep in the survival guide, with a check-in address marked "pending a new update".
- Today's ticket price, without reading the store page to the bottom.
- An FAQ. Three menu items promise one. None exists.
- How to get there: parking, shuttle, rideshare, airports. The 2027 shuttle map is "coming soon".
- What it costs in total: ticket + fees + tax + parking + RV + kids are on four different pages.
- A schedule or what happens when (gates, burn nights, exodus). Gate times are only on the ticket store.
- Accessibility information. /accessibility is a 404; the only mention is "mobility scooters and wheelchairs are welcome".
- Sound, leave no trace, and fire rules as readable pages. They sit in a PDF handbook, a login-walled Google Site and an unlinked Google Site.
- How to find a camp to join. The answer is "ask in the Facebook group".
- Who runs it. Finances and the org page are under "Stuff" and "Meet The Org" in a second-level list.

## What already works (keep)
- The voice. Funny, bossy, warm: "There are NO VENDORS, NO ANIMALS, NO WHINERS." "not the little wussy ones". "We don't want your stuff. You want your stuff."
- Radical transparency: a financial PDF for every year since 2014.
- Real numbers: 429+ art proposals for 2027, 1,000+ projects funded, "Everyone is asked to VOLUNTEER at least 4 hours."
- /links as a single cheat sheet. /dmv as a clear process page.
- The yearly theme identity, with its own logo and poster set.
