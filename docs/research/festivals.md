# Festival and art fair website teardown

Research for the Love Burn redesign concept. All pages read on 2026-12-07 with a headless Chrome capture (desktop 1440 wide, mobile 390 wide). Read-only: nothing was submitted, signed up for or posted.

## How to read this

- Fonts, colors, sizes and page weight come from the JSON extract of each page (computed styles and network bytes). Screenshots are in `screenshots/festivals/`.
- Page weight is the transfer size measured on the desktop load plus one scroll to the bottom. Background video keeps streaming, so video-heavy pages can weigh more in real use.
- The captures are stills. Motion is described only where there is evidence: a `<video>` element, a pause button, carousel controls, a live countdown, or sections that render blank because they are driven by scroll. Hover states and page transitions: not seen.
- Sticky header behavior on scroll: not verified for any site (full-page stills cannot show it).
- Full-page screenshots are capped at 9000 px tall. Longer pages are cut at that point.
- The time of year matters. In December, III Points, Bonnaroo and Art Basel Miami Beach are between editions (no tickets on sale). Ultra, Dekmantel, Sónar and Lightning in a Bottle are selling 2027 tickets.

## Sites covered

| # | Site | Why |
|---|------|-----|
| 1 | III Points | Required. Miami. |
| 2 | Ultra Music Festival | Required. Miami. |
| 3 | Art Basel Miami Beach | Required. Miami art fair. |
| 4 | Bonnaroo | Required. Camping festival. |
| 5 | Dekmantel Festival | Pick 1. Strongest craft of all candidates seen. |
| 6 | Lightning in a Bottle | Pick 2. Closest model to a burn, with solid craft. |
| 7 | Sónar | Runner-up, short section. |

Why these two picks. I captured the home pages of five candidates (Dekmantel, Sónar, Lightning in a Bottle, Primavera Sound, Coachella) and judged from the screenshots and data.

- **Dekmantel** has the most distinct identity of the set, built from two colors and two custom typefaces, and the home page weighs 1.2 MB. It also has a Volunteers page in the top nav. It proves a small team can look world class with very little.
- **Lightning in a Bottle** is the nearest thing to Love Burn in content: camping, art, workshops, a First Timer's Guide, an Ethos page and a Participate page with ten ways to apply. Its pass cards show the current price tier, which maps onto timed ticket rounds. The craft is good, though the home page is heavy (25 MB).
- **Sónar** (runner-up) is the cleanest system: one typeface, grey and white, lineup as plain text. Covered briefly below.
- **Coachella** (home only): polished illustration style and a strong sold-out state ("Passes Are Sold Out", with "Explore Resale" buttons). Not picked because its structure is a large commercial pass store. Screenshot: [desktop](screenshots/festivals/coachella-home-desktop.jpg), [mobile](screenshots/festivals/coachella-home-mobile.jpg).
- **Primavera Sound** (home only): a Cookiebot consent dialog covered the hero in the desktop capture, so the hero was not seen. Below it, the home page is a ticket price table (ten rows, each with a green "BUY" button, sold through feverup.com). Not picked. Screenshot: [desktop](screenshots/festivals/primavera-home-desktop.jpg), [mobile](screenshots/festivals/primavera-home-mobile.jpg).
- Glastonbury, Day Zero, Envision, Electric Forest, Shambhala: not captured.

No site was blocked by a bot wall. Cookie banners appear in some captures (Art Basel, Dekmantel, Coachella, Primavera) and are noted where they hide content.

---

## 1. III Points

- URLs: https://www.iiipoints.com/ , https://www.iiipoints.com/lineup/ , https://www.iiipoints.com/tickets/ , https://www.iiipoints.com/guide/
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/festivals/iiipoints-home-desktop.jpg), [home mobile](screenshots/festivals/iiipoints-home-mobile.jpg), [lineup desktop](screenshots/festivals/iiipoints-lineup-desktop.jpg), [lineup mobile](screenshots/festivals/iiipoints-lineup-mobile.jpg), [tickets desktop](screenshots/festivals/iiipoints-tickets-desktop.jpg), [tickets mobile](screenshots/festivals/iiipoints-tickets-mobile.jpg), [guide desktop](screenshots/festivals/iiipoints-guide-desktop.jpg), [guide mobile](screenshots/festivals/iiipoints-guide-mobile.jpg)

**State today.** Post-event. The 2026 edition (Oct 16 and 17, Mana Wynwood) is over and the site is in "thank you" mode.

**Hero.** Full-width background video (`hero-2026-drone-1080.mp4`, a night drone shot of the crowd) with a visible pause button top right. Headline in two lines: "THANK YOU," in white and "MIAMIII" in yellow. Sub line: "SIGN UP FOR TEXTS TO BE THE FIRST TO KNOW WHEN PROPHET PASSES GO ON SALE". First CTA: yellow button "SIGN UP FOR TEXTS".

**Lineup presentation.** Two layers. On the home page, the illustrated poster sits next to four big stats: "5 CITY BLOCKS, 13 STAGES, 293 ARTISTS, 2 NIGHTS", with a "LISTEN TO THE LINEUP" button. On the lineup page, a search box ("SEARCH 294 ARTISTS", with a live "294 SHOWN" count) sits above an A to Z index: a large letter in the left column, artist names as inline text separated by small squares. No photos. The poster is a zoomable thumbnail labeled "FULL_TRANSMISSION.JPG, TAP TO ZOOM". The home page also has "EXPLORE THE 13 STAGES": each stage has its own logo sticker on a dark grid.

**Ticket CTA.** "TICKETS" is the first nav item (with a dropdown: tickets, VIP plus, tables). Off-season, the persistent button at the top right of the header becomes yellow "SIGN UP". The tickets page says: "2027 PASSES COMING. III Points 2026 is over. Thank you, Miami. 2027 passes are coming. Sign up to hear first." with one button, "SIGN UP FOR 2027". Vendor: no purchase link seen today. The guide links to support.frontgatetickets.com for ticketing help.

**Motion.** Hero video with pause control. A second video on the home page: a fake TV infomercial ("AS SEEN ON TV. WAIT, WAIT, WAIT... WHAT EVEN IS 'THE CHIP'?", file `the-chip-infomercial.mp4`) with native player controls. Two rows of square icon tiles look like marquee strips (movement not verified). Other motion: not seen.

**Typography.** Four families from the JSON: "Knockout 49" (condensed display headlines and the artist list), "Eurostile Extended" (wide uppercase labels, nav and buttons), "Bulb Classic" (accent display) and "Helvetica Neue" (body). Scale: hero headline 95 px, lineup page title 78 px, guide title 66 px, artist names 30 px, body 15 px, labels 11 to 13 px.

**Color.** Paper `rgb(242, 240, 235)`, black `rgb(0, 0, 0)`, yellow `rgb(237, 219, 80)`, pink `rgb(234, 159, 218)`, green `rgb(139, 197, 63)`, red `rgb(238, 68, 87)`, light blue `rgb(119, 163, 243)`, electric blue `rgb(20, 24, 232)` for the infomercial block. Flat fills, hard black outlines, hard offset shadows. No gradients.

**Mobile nav.** Logo left, then a boxed hamburger and the yellow "SIGN UP" button side by side. Zero nav links visible until the menu opens (JSON: `visibleNavLinks: 0`). The open menu was not captured.

**Information architecture (top nav as shown).** TICKETS, MUSIC, EXPERIENCE, PLAN YOUR VISIT, BEYOND THE FEST, ARCHIVE, SHOP, plus SIGN UP. The footer regroups everything into four labeled columns: VISIT, BEYOND THE FEST, CHANNELS, DEPARTMENT.

**Page weight.** Home 1.5 MB (89 requests). Lineup 0.7 MB. Tickets 0.5 MB. Guide 0.5 MB. The lightest large-festival site in this set, even with a hero video.

**Done well.**
- The guide page is the best info page in this study. It is ordered by time: "01 BEFORE YOU GO, 02 AT THE GATE, 03 INSIDE, 04 ACCESSIBILITY", with the line "Four stops, in the order you will need them. Every stop answers its own questions." Each stop has its own color band, fact boxes on the left and its own FAQ accordion on the right.
- "WHAT TO BRING" is two columns: a green column where every row starts with YES and a red column where every row starts with NO.
- The off-season state is designed, not abandoned. Every page changes its CTA to sign-up and says so plainly.
- One concept ("Take the chip, take the trip", a fake government department) runs through every label: "Communications Department", "FULL TRANSMISSION", "OPERATORS ARE STANDING BY".
- The lineup is text, so it is searchable, fast and readable on a phone.

**What to steal for Love Burn.**
- The chronological guide. For a burn: Before you go, At the gate, On the beach, Leaving no trace. Each stop with its own FAQ.
- The YES and NO packing columns. Burns have long bring and do-not-bring lists (glass, feathers, glitter). This format makes them scannable.
- The stats strip, with burn numbers in place of artists: art installations, theme camps, workshops, days.
- The A to Z searchable text index, used for theme camps and art projects.
- A designed between-rounds ticket state: "Round 2 opens on [date]. Sign up to hear first."
- Stage logo stickers, used as theme camp badges.

---

## 2. Ultra Music Festival

- URLs: https://ultramusicfestival.com/ , https://ultramusicfestival.com/lineup , https://ultramusicfestival.com/tickets
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/festivals/ultra-home-desktop.jpg), [home mobile](screenshots/festivals/ultra-home-mobile.jpg), [lineup desktop](screenshots/festivals/ultra-lineup-desktop.jpg), [lineup mobile](screenshots/festivals/ultra-lineup-mobile.jpg), [tickets desktop](screenshots/festivals/ultra-tickets-desktop.jpg), [tickets mobile](screenshots/festivals/ultra-tickets-mobile.jpg)

**State today.** On sale. March 26 to 28, 2027, Bayfront Park. Phase 1 lineup is out.

**Hero.** Background video inside a rounded card (`UMFwebbanner4-web.mp4`, a night skyline). Left side: a "27TH EDITION" pill, the logo, "MARCH 26.27.28", "MIAMI, BAYFRONT PARK", "Tickets on sale now!". Right side: the lineup poster with a zoom icon. First CTAs: two pills side by side, cyan "BUY GA TICKETS" and pink "BUY VIP TICKETS".

**Lineup presentation.** The poster image comes first. Below it, "EXPLORE ARTISTS" is a four-column grid of photo cards. Each card has the artist photo, the name, an arrow button and small badges such as "Exclusive", "Festival Debut", "U.S. Debut", "World Debut". A "PREVIOUS LINEUPS" carousel of old posters sits at the bottom.

**Ticket CTA.** The most persistent of the set. A pink "BUY TICKETS" pill sits at the top right of the header on desktop and mobile. The hero has two buy buttons. The second section of the home page ("YOUR FESTIVAL JOURNEY STARTS HERE") repeats GA and VIP as cards with "BUY NOW". The lineup page has both buy buttons under the poster. The tickets page ("CHOOSE YOUR ULTRA EXPERIENCE") is two cards. Each shows the price, a bullet list of what is included, and a bar with the current tier: "TIER 3, $479.16 USD, BUY NOW" for GA and "TIER 2, $2,396.03 USD, BUY NOW" for VIP. Fine print: "All inclusive price. Tax and shipping are added at checkout." Vendor: Front Gate Tickets (`ultramusicfestival.frontgatetickets.com`).

**Motion.** Hero video. A second looping video lower on the page (`UWW WEB LOOP`), which rendered as a black box in the still. Carousels with previous and next controls for live sets, aftermovies, old lineups, news, galleries and merch. A live countdown in the footer ("109 DAYS 02 HRS 33 MINS 53 SECS"). Glow borders on cards. Other motion: not seen.

**Typography.** "Saira" for display headings (uppercase, squared), "Inter" for body. Scale: headings 48 px and 36 px, card titles 24 px, body 14 px, small 12 px. Body text at 14 px is small.

**Color.** Values are written in modern color spaces. Deep navy `oklch(0.27 0.08648 258.037)`, black `rgb(0, 0, 0)`, cyan `oklch(0.78221 0.12552 198.8)`, pink `oklch(0.75 0.18101 333.047)`, near-white text `lab(98.26 0 0)`, light blue text `oklch(0.92 0.03594 258.037)`. Cyan means GA and pink means VIP everywhere, so color carries meaning.

**Mobile nav.** Logo left, pink "BUY TICKETS" pill, then a hamburger. The buy button stays visible outside the menu.

**Information architecture (top nav as shown).** TICKETS, LINEUP, FESTIVAL INFO, TRAVEL, MERCH, MEDIA, MORE, WORLDWIDE, plus SIGN UP and BUY TICKETS. Footer columns: Festival, Media, Worldwide, Support.

**Page weight.** Home 13.0 MB (194 requests, about 8 MB of it video). Lineup 3.8 MB. Tickets 2.4 MB. The home page is 11,030 px tall on desktop.

**Done well.**
- The ticket card shows the current tier and its price in one bar. A buyer can tell at a glance which round is live.
- One color per ticket type, used the same way on every page.
- Badges on lineup cards add news value to a grid of names.
- The home page gives the past real space: full sets, aftermovies and old posters.

**Weak spots.** The home page is very long, and every section is another carousel. The dark glow style is generic to EDM. Body text is small.

**What to steal for Love Burn.**
- The tier bar on the ticket card, relabeled as rounds: "ROUND 2, $[price], BUY NOW", with sold-out rounds shown struck through and future rounds shown with their open dates.
- The persistent ticket button in the header on mobile, outside the hamburger.
- Badges on art and camp cards: "New this year", "Returning", "Fire art", "Honorarium".
- An archive strip of past years (themes, posters, films) to show history.

---

## 3. Art Basel Miami Beach

- URLs: https://www.artbasel.com/miami-beach , https://www.artbasel.com/miami-beach/exhibitors , https://www.artbasel.com/miami-beach/at-the-show , https://www.artbasel.com/miami-beach/buy-tickets
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/festivals/artbasel-home-desktop.jpg), [home mobile](screenshots/festivals/artbasel-home-mobile.jpg), [exhibitors desktop](screenshots/festivals/artbasel-exhibitors-desktop.jpg), [exhibitors mobile](screenshots/festivals/artbasel-exhibitors-mobile.jpg), [visitor info desktop](screenshots/festivals/artbasel-attheshow-desktop.jpg), [visitor info mobile](screenshots/festivals/artbasel-attheshow-mobile.jpg), [tickets desktop](screenshots/festivals/artbasel-tickets-desktop.jpg), [tickets mobile](screenshots/festivals/artbasel-tickets-mobile.jpg)

Capture note: a cookie banner sits across the middle of every capture. On desktop it hides a strip of the first image row. On mobile it covers the lower two thirds of the first screen. The rest of each page is readable. The exhibitors page is 37,795 px tall, so its screenshot is cut at 9000 px.

**State today.** Just after the 2026 fair. The page already shows the next dates: "December 3 to 5, 2027".

**Hero.** Type only. No image, no video. A small date line, then "Miami Beach | Overview" at 42 px, then a row of sub-tabs, then two sentences: "In our American show, leading galleries from five continents show significant works by masters of Modern and contemporary art, as well as the new generation of emerging stars." and in bold "The next edition of Art Basel Miami Beach takes place from December 3 to 5, 2027." There is no button in the hero. The first actions are the sub-tabs.

**Program presentation.** The overview is a two-column grid of six large photo cards: Visitor Information, Sectors & Exhibitors, Partners, Art Basel Shop, Travel & Accommodation, Cultural Institutions. Each has one photo, a title and one sentence. The exhibitors page is a plain A to Z list: a letter heading, then one gallery name per row with hairline rules. No images, no logos.

**Ticket CTA.** "Tickets" is a text link in the global nav and a sub-tab of the fair. No colored button anywhere. Between editions the tickets page says "Ticket information for Art Basel Miami Beach 2027 will be displayed here soon." and shows a form titled "BE FIRST IN LINE FOR TICKETS TO ART BASEL MIAMI BEACH" (first name, last name, email, country, interest). The form posts to forms.mch-group.com. Ticket vendor: not seen. One flaw: the global "Tickets" link points to the Qatar fair, not Miami Beach.

**Motion.** No video elements. Motion: not seen.

**Typography.** Custom family in three cuts: "Art Basel Headline Screen" for headings, "Art Basel Text" and "Art Basel Text Screen" for body. Scale is small and calm: page title 42 px, section titles 30 to 36 px, card titles 21 to 24 px, body 16 px, nav 13 px.

**Color.** Near-black `rgb(18, 18, 18)` text on white `rgb(255, 255, 255)`, light grey panels `rgb(248, 248, 248)` and `rgb(240, 240, 240)`, a near-black footer, one blue `rgb(0, 111, 214)` for focus and links. The photos of art supply all the color.

**Mobile nav.** Hamburger at far left, logo, then four icons (search, account, bookmark, language). The fair's sub-tabs become a row that scrolls sideways, with the last item fading out at the right edge.

**Information architecture.** Two levels. Global nav: Fairs, Stories, Tickets, Events, Galleries, Zero 10, The Art Market, Art Basel Awards. Fair sub-nav: Overview, Tickets, Visitor Information, Plan your stay, Exhibitors and Sectors, Zero 10, Art Basel Shop, Cultural Institutions, Partners, VIP Relations.

**Page weight.** Home 35.2 MB (80 requests, about 31 MB of it images). Visitor information 9.7 MB. Tickets 5.3 MB. Exhibitors 4.3 MB. The home page is the heaviest page in this study because the photos are served very large.

**Done well.**
- The date and place are the headline. Nothing competes with them.
- A quiet frame around loud work. White space, small type and big photographs of art.
- The visitor page leads with two facts (Opening Hours, Venue with address) before anything else, then topic cards: Rules for visitors, Cafes & Restaurants, Visiting with Children, Accessibility, Guided Tours.
- The off-sale ticket page turns into a waitlist instead of a dead end.
- The second-level tab bar keeps a visitor inside one event while the brand site stays global.

**Weak spots.** Image weight. The cookie banner. The wrong global Tickets link.

**What to steal for Love Burn.**
- Treat art as art. Large, well-cropped photographs of installations with a title and one line, on a quiet background.
- The event sub-tab bar that scrolls sideways on mobile. Useful if Love Burn keeps a year-specific area (Overview, Tickets, Art, Camps, Workshops, Plan your burn).
- "Dates plus place" as the top line of every page.
- The "be first in line" form for the gap between ticket rounds.
- Opening hours and address first on the info page.

---

## 4. Bonnaroo

- URLs: https://www.bonnaroo.com/ , https://www.bonnaroo.com/lineup , https://www.bonnaroo.com/tickets , https://www.bonnaroo.com/beyond-the-music
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/festivals/bonnaroo-home-desktop.jpg), [home mobile](screenshots/festivals/bonnaroo-home-mobile.jpg), [lineup desktop](screenshots/festivals/bonnaroo-lineup-desktop.jpg), [lineup mobile](screenshots/festivals/bonnaroo-lineup-mobile.jpg), [tickets desktop](screenshots/festivals/bonnaroo-tickets-desktop.jpg), [tickets mobile](screenshots/festivals/bonnaroo-tickets-mobile.jpg), [around the farm desktop](screenshots/festivals/bonnaroo-beyond-desktop.jpg), [around the farm mobile](screenshots/festivals/bonnaroo-beyond-mobile.jpg)

Capture note: the middle of the home page renders as empty dark space in the full-page still. Those sections are driven by scroll position, so they only draw while a person scrolls. The text of those sections is in the extract and is quoted below.

**State today.** Off sale. The home page opens with a letter that says, in its own words, "Bonnaroo will be taking a much-needed year off in 2027."

**Hero.** A letter, not a banner. Left: body text starting "To our Bonnaroo Family," and signed "Love, The Bonnaroo Team". Right: one still photo of fireworks over a stage. Green 3D ribbon graphics curl around the block. There is no button in the hero. The first CTA on the page is the pink "TICKETS" pill in the header. The JSON lists two video files (an HD and a vertical cut of a web video), which were not visible in the still.

**Below the hero.** A statement in huge type: "BONNAROO IS A MAGICAL WORLD OF MUSIC, FUN, & FRIENDSHIP HELD EACH JUNE ON OUR 700-ACRE FARM IN MANCHESTER, TN." Then four statements, each over a photo with an arched top: "EXPERIENCE IMMERSIVE MUSIC ON ICONIC STAGES", "GO BEYOND THE MUSIC AND EXPLORE INFINITE ACTIVITIES", "A CAMPING EXPERIENCE LIKE NO PLACE ON EARTH", "MAKE EVERLASTING FRIENDS". Then two closing buttons: "HOW TO ROO (Learn the basics of bonnaroo)" and "EXPLORE TICKETS (Find tickets you'll love)".

**Lineup presentation.** The poster as one large image on a cream background, with three tabs above it: LINEUP, AFTER HOURS, WHERE?. No artist grid, no search. The activities page ("AROUND THE FARM") is stronger: a category dropdown and a search box above a three-column grid of cream cards. Each card has a photo, a name, a green category tag ("Outeroo Activities") and a paragraph. Items seen: Parades, Yoga-Roo, Roo Run, Soberoo, Planet Roo, Ferris Wheel, Village Market, The Fountain, Campground Plazas.

**Ticket CTA.** A pink "TICKETS" pill at the top right of the header on every page, desktop and mobile. Off sale, the tickets page is one teal block: "TICKETS. BE THE FIRST TO KNOW ABOUT THE LINEUP, TICKETS & MORE" with a "SIGN UP NOW" button. Vendor: not seen (nothing on sale).

**Motion.** Scroll-driven home page sections (evidence: they are blank in the still). Two video files in the JSON. A photo carousel that runs off both edges of the screen. Other motion: not seen.

**Typography.** "Poppins" in a very heavy weight for display (uppercase, tight), "Lexend Deca" for body, "Inter" for small footer text. Scale: page titles 72 px, statements 48 px, card titles 24 px, body 18 px, small 14 px. Body at 18 px is the most readable of the set.

**Color.** Charcoal `rgb(22, 22, 22)`, cream `rgb(248, 241, 212)` and `rgb(238, 226, 174)`, green `rgb(121, 197, 49)`, pink `rgb(243, 120, 140)`, purple `rgb(122, 95, 188)`, teal `rgb(126, 191, 188)`, orange `rgb(242, 105, 34)`. Each inner page gets its own header color: purple for Around the Farm, teal for Tickets, cream for Lineup.

**Mobile nav.** Logo and "Manchester, TN" on the first row. Hamburger at left and the pink "TICKETS" pill at right on the second row. Desktop also uses a hamburger, with no visible nav links.

**Information architecture (menu items from the JSON).** Home, Tickets, Lineup, Accommodations, Around the Farm, Browse FAQs, Buy Merch, Download App, View Maps. Footer columns: FESTIVAL, HELP, SOCIAL, BE THE FIRST TO KNOW. FAQs live on a separate help center (help.bonnaroo.com).

**Page weight.** Home 16.8 MB (127 requests, about 7 MB of it video and 8 MB images). Lineup 9.3 MB. Around the Farm 5.6 MB. Tickets 3.0 MB.

**Done well.**
- A human voice. The home page speaks as a team to a family, and signs off with "Love,".
- One sentence that says what the event is, where and when.
- Four short statements about the experience, only one of which is about music.
- "How to Roo" as a named first-timer path.
- A filterable, searchable grid for everything that is not a headliner.
- Warm cream and charcoal, with one bright color per page.

**Weak spots.** A hamburger on desktop hides the whole structure. The lineup is an image only. Scroll-driven sections add weight and can show as empty space.

**What to steal for Love Burn.**
- The plain definition sentence, high on the home page: what Love Burn is, when, where.
- The four-statement block, rewritten for a burn (art, camps, workshops, community).
- The "Around the Farm" grid with category filter and search. This is the right model for theme camps, art and workshops.
- A letter from the organizers for big news (dates, theme, sellouts). It suits a volunteer-run event.
- A named first-timer guide ("How to Burn").
- One header color per section of the site.

---

## 5. Dekmantel Festival (pick 1)

- URLs: https://dekmantelfestival.com/ , https://dekmantelfestival.com/faq , https://dekmantelfestival.com/volunteers
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/festivals/dekmantel-home-desktop.jpg), [home mobile](screenshots/festivals/dekmantel-home-mobile.jpg), [faq desktop](screenshots/festivals/dekmantel-faq-desktop.jpg), [faq mobile](screenshots/festivals/dekmantel-faq-mobile.jpg), [volunteers desktop](screenshots/festivals/dekmantel-volunteers-desktop.jpg), [volunteers mobile](screenshots/festivals/dekmantel-volunteers-mobile.jpg)

Capture note: a small cookie box sits at the lower left of each capture and overlaps a few FAQ rows.

**State today.** On sale. July 30 to August 1, 2027, Amsterdamse Bos. The home page announces the "At Dawn" morning program.

**Hero.** Background video (a slow look up through forest trees). Over it, a stack of lime green lettering shapes, each one warped like a sticker: the round logo, "AT", a huge wavy "Dawn", then "30.07-01.08", "2027", "11:00-14:00" and a small drawing. There is no button in the hero. The first CTA is a boxed "TICKETS" at the top right of the header. A large "TICKETS" button sits at the end of the text.

**Lineup presentation.** No grid and no poster. The program is written as four centered paragraphs. Artist names are set in the bold display face inside the sentences ("Detroit's CARL CRAIG leads this edition's opening ceremony...") and link to artist pages. The home page ends with three oval badges that spell "AMSTERDAMSE BOS".

**Ticket CTA.** Boxed "TICKETS" at the top right of the header on every page, on desktop and mobile. One more "TICKETS" button at the end of the home text. Vendor: the festival's own subdomain, `tickets.dekmantelfestival.com` (the platform behind it: not seen).

**Motion.** Hero video only (`website-video-cut-ending-web`, served as about 25 KB of media in the capture). Other motion: not seen.

**Typography.** Two custom display families and one text family: "Dekmantel BB Blur" (the soft, rounded heavy display face used for headings, nav, bold names and FAQ questions), "New Edge 666" (body) and "New Edge" (small text). The page title on inner pages ("FAQ") is a warped shape that fills the whole width. Scale: heading 60 px, body 26 px, nav 20 px, small 14 to 16 px. Body text at 26 px is by far the largest of the set.

**Color.** Two colors carry the whole site: charcoal `rgb(64, 64, 64)` and lime `rgb(181, 252, 135)`. The page background in the screenshots is a cool grey-blue, with a teal outline on buttons (exact values not in the extract). The footer is solid lime.

**Mobile nav.** Three items in one row: the logo, a boxed "MENU" text button and the boxed "TICKETS" button. A word, not a hamburger icon.

**Information architecture (top nav as shown).** About, Volunteers, FAQ, plus TICKETS. Four items in total. Footer: Press, Volunteers, Instagram, YouTube, Webshop, a design credit, and the legal links (Terms of Use, Privacy Policy, House rules, Code of Conduct).

**Page weight.** Home 1.2 MB (24 requests). FAQ 0.2 MB (16 requests). Volunteers 0.2 MB (16 requests). The lightest site in this study.

**Done well.**
- Identity through type alone. Two colors, two custom faces and one video make a site nobody could mistake for another.
- Four nav items. Everything else is in the FAQ.
- The FAQ is grouped under three dark bars (GENERAL, TICKETS, ACCOMODATION & CAMPING) with one-line questions and a plus sign. It answers hard questions directly, including one about who finances the festival.
- The Volunteers page has a clear structure: why join, THE ROLES (seven named teams, each with a one-line job), THE REWARDS, BRING YOUR FRIENDS (sign up as a team with a team name), COMMUNITY EVENTS, CONTACT, and one "Register now" link.
- "Code of Conduct" and "House rules" are standing links in the footer.
- Speed. Inner pages are 200 KB.

**Weak spots.** Centered 26 px paragraphs are tiring to read at length. No structured lineup yet.

**What to steal for Love Burn.**
- The proof that a small budget can look top tier: pick two colors, one expressive display face, one video, and stop.
- Volunteers in the top nav, and the Roles, Rewards, Bring your friends structure for the volunteer page.
- "MENU" as a word next to "TICKETS" on mobile.
- Page titles as big warped lettering. A good fit for burn art culture.
- Program written as a short story when there are no headliners: bold the names of camps and artworks inside sentences.
- Large body type.
- A tiny page weight target (under 1.5 MB for the home page).

---

## 6. Lightning in a Bottle (pick 2)

- URLs: https://www.libfestival.org/ , https://www.libfestival.org/participate , https://www.libfestival.org/passes
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/festivals/lib-home-desktop.jpg), [home mobile](screenshots/festivals/lib-home-mobile.jpg), [participate desktop](screenshots/festivals/lib-participate-desktop.jpg), [participate mobile](screenshots/festivals/lib-participate-mobile.jpg), [passes desktop](screenshots/festivals/lib-passes-desktop.jpg), [passes mobile](screenshots/festivals/lib-passes-mobile.jpg)

Capture note: some photo bands on the home page rendered as black in the still (lazy-loaded or video backgrounds).

**State today.** On sale. May 26 to 30, 2027, Buena Vista Lake, CA. Built on Squarespace (asset hosts in the page source).

**Hero.** Type plus poster on black. The header shows the wordmark with the dates under it. Then "2027 Passes On Sale Now", an outlined pill "GET PASSES NOW", and the lineup poster, drawn as a wall of VHS tape spines with one artist per tape. The JSON lists two video elements on the page (blob sources), which play in bands lower down.

**Lineup and program presentation.** The poster image on the home page. The home page body is six photo tiles with underlined labels: Passes, Camping + Add Ons, Lineup, then Info & FAQ, First Timer's Guide, Experience. Full-width photo bands sit between the rows. The lineup page itself was not captured.

**Participate page.** Headline "2027 Participant Applications", then "CO-CREATE LIB WITH US!" and a short invitation. Below it, a grid of ten cards on a blurred photo background. Each card has a title, a square photo, one or two sentences and a pill button. The cards: Lightning Team & Crew, Compass Presenters, Art & Interactive, Food Vendors, Marketplace Vendors, Learning Kitchen, Yoga & Movement, Kids & Families, Live Painting, Press. Most buttons say "GET INVOLVED". The crew card has two buttons: "CREW APPLICATION" (open) and a greyed "LIGHTNING TEAM COMING SOON" (not open yet).

**Ticket CTA.** An outlined pill "ON SALE NOW" at the top right of the header on desktop. "PASSES" is the second nav item. The home hero has "GET PASSES NOW". The passes page stacks three groups (General Admission, VIP, VIP+), each with a one-line description and colored cards: orange for GA, pink for VIP, blue for VIP+. Every card shows the pass name, "Prices Include All Fees", the live tier and price ("Tier 3 $429"), an "ON SALE NOW" button and a "SEE MORE" link. Above the cards: "All GA, VIP, and VIP+ Passes include free tent camping" and "6 Month Payment Plans available on all orders for a limited time only". Below: a comparison table with dots for what VIP and VIP+ include. The page closes with "Next: Explore Camping, Add-Ons, And Lodging Options". Vendor: Tixr (`tixr.com/groups/dolab/...`).

**Motion.** Video bands on the home page (two video elements). Other motion: not seen.

**Typography.** One family across the whole site: "printvetica" (a rough, printed-looking Helvetica). The wordmark is a separate serif logo image. Scale: page title 111 px on Participate, headings 38 px, card titles 30 px, body 18 to 21 px, nav 12.5 px with wide letter spacing.

**Color.** White `rgb(255, 255, 255)` text on black `rgb(0, 0, 0)`, with translucent black panels (`rgba(0, 0, 0, 0.43)`) over photos. Pass colors: orange `rgb(223, 96, 63)`, pink `rgb(223, 73, 110)`, blue `rgb(94, 148, 223)`. Photography carries the rest.

**Mobile nav.** Small logo left, hamburger right. The "ON SALE NOW" pill was not seen in the mobile header. The hero button is the first ticket action on a phone.

**Information architecture (top nav as shown).** LINEUP, PASSES, CAMPING + ADD-ONS, FIRST TIMER'S GUIDE, EXPERIENCE, INFO & FAQ, PARTICIPATE, MERCH. Dropdown items in the JSON: under Camping (Group Camping, Atlaswyld), under Info & FAQ (Camping Info, Festival Amenities, Attendee Services, Pro Packing List, Ethos & Sustainability, Health & Safety, ADA & Accessibility).

**Page weight.** Home 25.0 MB (148 requests, about 19 MB of it fetched media). Participate 8.9 MB. Passes 3.5 MB.

**Done well.**
- The nav reads like a first visit: what is on, how to get in, where to sleep, first timer's guide, what it feels like, questions, how to take part.
- "PARTICIPATE" is a top-level item and the page gives every kind of contributor a card and a button.
- Open and not-yet-open applications are shown side by side, so people know what is coming.
- Pass cards show the tier, the price and "Prices Include All Fees".
- The comparison table answers "what do I get" without prose.
- "Next:" links at the bottom of a page lead to the next step.
- A "Pro Packing List" and "Ethos & Sustainability" are standing pages.

**Weak spots.** Home page weight. No ticket button in the mobile header. Some empty black bands.

**What to steal for Love Burn.**
- The Participate hub. For Love Burn: Volunteer, Bring art, Register a theme camp, Teach a workshop, Perform, Art grants, Rangers, Press. One card each, one button each, with open and closed states and dates.
- "FIRST TIMER'S GUIDE" in the top nav.
- The pass card with the live tier and price, and one color per pass type.
- "Prices include all fees" stated on the card.
- The "Next:" step at the bottom of each page (Tickets, then Camping, then Packing list).
- The six-tile home page for the six most used destinations.
- An Ethos page linked from the info menu (for the principles).

---

## 7. Sónar (runner-up, short)

- URLs: https://sonar.es/en , https://sonar.es/en/programme/line-up , https://sonar.es/en/tickets
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/festivals/sonar-home-desktop.jpg), [home mobile](screenshots/festivals/sonar-home-mobile.jpg), [lineup desktop](screenshots/festivals/sonar-lineup-desktop.jpg), [lineup mobile](screenshots/festivals/sonar-lineup-mobile.jpg), [tickets desktop](screenshots/festivals/sonar-tickets-desktop.jpg), [tickets mobile](screenshots/festivals/sonar-tickets-mobile.jpg)

- **Hero.** A two-slide still image carousel (counter "2/2") inside the page margins, a green-tinted crowd photo. Under it, one row: "Tickets now on sale", "SonarPass and SonarPass+D now available at early-bird price", and a black "Buy now" button.
- **Header.** The logo block holds the facts: "Music, Innovation & Creativity" and "17.18.19 June 2027 Barcelona". Nav: Lineup 2027, Tickets, Sounds of Sónar, Sónar+D 2026, Partners, search. A small utility bar above: Sónar around the world, Sónar Week, Practical info 2026, News, About, EN.
- **Lineup.** Plain text at 24 to 29 px, names separated by thin vertical rules, each linking to its own page, ending with "& many more". On mobile it becomes one name per line. The lineup page is the same list with the line "Discover the first names of Sónar 2027."
- **Tickets.** Two cards (SonarPass, SonarPass VIP). Each has a short description, a "More info" link, four radio options with prices (for example "SonarPass 160€" and "SonarPass Flex 182,09€"), a note that taxes are included, and one "Buy ticket" button. The tickets page says prices "will increase progressively as the festival approaches". The flex option allows a refund until a stated date. Vendor: not seen (the button target was not in the link list).
- **Typography and color.** One family, "Helvetica Neue". Sizes 48, 40, 29, 24, 16, 12 px. Dark grey `rgb(23, 26, 29)` and mid grey `rgb(97, 99, 100)` text on white and pale grey `rgb(236, 237, 237)`. A mint logo block and one red accent `rgb(231, 62, 28)`.
- **Mobile nav.** Logo block left, hamburger right. No ticket button in the header.
- **Motion.** Image carousel. No video elements. Other motion: not seen.
- **Page weight.** Home 2.6 MB. Lineup 1.9 MB. Tickets 1.9 MB.
- **What to steal.** Dates and city inside the logo lockup, so they appear on every page. The lineup as large plain text. Radio options inside one ticket card to choose a variant before one buy button. A sentence that says prices rise over time, which fits timed rounds.

---

## Patterns across festivals

### Comparison table

| | III Points | Ultra | Art Basel MB | Bonnaroo | Dekmantel | Lightning in a Bottle | Sónar |
|---|---|---|---|---|---|---|---|
| State on 2026-12-07 | Post-event | On sale | Between editions | Off sale, year off | On sale | On sale | On sale |
| Hero | Video, big headline | Video in a card, poster beside it | Type only | Letter plus still photo | Video, warped lettering | Type plus poster on black | Still carousel |
| First CTA | "SIGN UP FOR TEXTS" | "BUY GA TICKETS" and "BUY VIP TICKETS" | None in hero (sub-tabs) | Header "TICKETS" pill | Header "TICKETS" | "GET PASSES NOW" | "Buy now" |
| Program format | A to Z text index with search, plus poster | Poster, then photo card grid with badges | A to Z text list, photo cards for sections | Poster image, filterable activity grid | Names in bold inside prose | Poster, photo tiles | Plain text list |
| Header ticket button | "SIGN UP" (off-season) | "BUY TICKETS", pink | Text link only | "TICKETS", pink | "TICKETS", boxed | "ON SALE NOW" (desktop) | Text link only |
| Ticket button in mobile header | Yes (as SIGN UP) | Yes | No | Yes | Yes | Not seen | No |
| Shows price tier or round | Not on sale | Yes, "TIER 3" bar | Not on sale | Not on sale | Not seen | Yes, "Tier 3 $429" | Early-bird note, prices rise |
| Vendor | Front Gate (support links) | Front Gate Tickets | Not seen | Not seen | Own ticket subdomain | Tixr | Not seen |
| Display font | Knockout 49, Eurostile Extended | Saira | Art Basel Headline Screen | Poppins (heavy) | Dekmantel BB Blur | printvetica | Helvetica Neue |
| Body font and size | Helvetica Neue, 15 px | Inter, 14 px | Art Basel Text, 16 px | Lexend Deca, 18 px | New Edge 666, 26 px | printvetica, 18 px | Helvetica Neue, 16 px |
| Palette | Paper, black, yellow, pink, green | Navy, black, cyan, pink | White, near-black, grey | Charcoal, cream, green, pink | Charcoal, lime | Black, white, three pass colors | White, grey, mint, red |
| Mobile nav | Hamburger plus SIGN UP | BUY TICKETS plus hamburger | Hamburger, icons, scrolling sub-tabs | Hamburger plus TICKETS | "MENU" word plus TICKETS | Hamburger | Hamburger |
| Top-level nav items | 7 | 8 | 8 global, 10 sub-tabs | 9 (in menu) | 3 | 8 | 5, plus 5 utility |
| Volunteer or participate in nav | No | No | No | No | Yes (Volunteers) | Yes (Participate) | No |
| First-timer guide | Guide page | Festival Info | Visitor Information | "How to Roo" | FAQ | First Timer's Guide | Practical info |
| Home page weight | 1.5 MB | 13.0 MB | 35.2 MB | 16.8 MB | 1.2 MB | 25.0 MB | 2.6 MB |

### The 10 strongest patterns, ranked

1. **A Participate hub with one card and one button per way to take part.** Source: Lightning in a Bottle, https://www.libfestival.org/participate . Ten cards, each with a photo, two lines and a button, with open and "coming soon" states shown side by side. This is the best fit for a volunteer-run burn, where taking part is the product.

2. **Ticket cards that show the live tier and price, in one color per ticket type.** Sources: Ultra, https://ultramusicfestival.com/tickets ("TIER 3, $479.16, BUY NOW") and Lightning in a Bottle, https://www.libfestival.org/passes ("Tier 3 $429", "Prices Include All Fees"). For Love Burn, swap tiers for rounds and add the date each round opens.

3. **An info guide ordered by time, with an FAQ inside each step.** Source: III Points, https://www.iiipoints.com/guide/ . "01 Before you go, 02 At the gate, 03 Inside, 04 Accessibility", each in its own color band. It replaces one long FAQ with the order people need things in.

4. **A filterable, searchable card grid for everything that is not a headliner.** Source: Bonnaroo, https://www.bonnaroo.com/beyond-the-music . Category dropdown, search box, cards with photo, name, tag and blurb. Use it for theme camps, art installations and workshops.

5. **Identity from two colors and one expressive typeface, on a tiny page.** Source: Dekmantel, https://dekmantelfestival.com/ . Charcoal `rgb(64, 64, 64)` and lime `rgb(181, 252, 135)`, a custom display face, one video, 1.2 MB. A small team can copy the method without the budget.

6. **A ticket button in the header on every page, kept outside the mobile menu.** Sources: Ultra, https://ultramusicfestival.com/ ("BUY TICKETS"), Bonnaroo, https://www.bonnaroo.com/ ("TICKETS"), Dekmantel, https://dekmantelfestival.com/ ("TICKETS"). The label changes with the season (see pattern 7).

7. **A designed off-sale state.** Sources: III Points, https://www.iiipoints.com/tickets/ ("2027 passes are coming. Sign up to hear first."), Art Basel, https://www.artbasel.com/miami-beach/buy-tickets ("Be first in line for tickets"), Bonnaroo, https://www.bonnaroo.com/tickets . The ticket page and the header button switch to a sign-up between sales. Love Burn needs this between every timed round.

8. **A text-first, searchable A to Z index.** Sources: III Points, https://www.iiipoints.com/lineup/ (search box with a live count), Art Basel, https://www.artbasel.com/miami-beach/exhibitors , Sónar, https://sonar.es/en/programme/line-up . Fast, readable on a phone, and it works for 200 camps as well as for 294 artists.

9. **A plain statement of what the event is, then a short set of experience statements.** Source: Bonnaroo, https://www.bonnaroo.com/ . "Bonnaroo is a magical world of music, fun, & friendship held each June on our 700-acre farm in Manchester, TN.", then four statements, then "How to Roo". Newcomers to a burn need this more than anyone.

10. **YES and NO packing columns.** Source: III Points, https://www.iiipoints.com/guide/ . A green column of allowed items and a red column of banned items, one item per row. Burn rules (no glass, leave no trace, what to bring to be self-reliant) fit this format well.

### Other patterns worth noting

- Stats strip of big numbers (III Points home: "5 city blocks, 13 stages, 293 artists, 2 nights").
- A volunteer page built as Roles, Rewards, Bring your friends, Community events (Dekmantel, https://dekmantelfestival.com/volunteers ).
- Dates and place as the first line of every page (Art Basel sub-header, Sónar logo lockup, Lightning in a Bottle header).
- A sub-tab bar for one edition that scrolls sideways on mobile (Art Basel).
- "Next:" step links at the bottom of a page (Lightning in a Bottle passes page).
- One header color per section (Bonnaroo).
- A letter from the team for major news (Bonnaroo home).
- Code of Conduct as a standing footer link (Dekmantel).

### What to avoid

- Very heavy home pages: Art Basel 35.2 MB, Lightning in a Bottle 25.0 MB, Bonnaroo 16.8 MB, Ultra 13.0 MB. Beach and campsite visitors will be on weak mobile data.
- Lineup or map as an image only (Bonnaroo lineup page). It cannot be searched or read by a screen reader.
- A hamburger on desktop that hides the whole structure (Bonnaroo).
- Scroll-driven sections that show empty space if the script stalls (Bonnaroo home).
- A home page made of carousel after carousel (Ultra).
- Small body text (Ultra 14 px, III Points 15 px).
- Cookie banners that cover the first screen on a phone (Art Basel).
