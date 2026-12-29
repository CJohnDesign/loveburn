# How other burn websites are built

Survey for the Love Burn redesign concept. All pages read on 2026-12-07.

## Method and limits

- 32 public pages across 11 sites were loaded in headless Chrome at 1440 px (desktop) and 390 px (mobile). Each produced a full-page screenshot pair and a text and data extract (title, nav, headings, links, fonts, colors, page weight).
- Screenshots: `screenshots/burns/<slug>-desktop.jpg` and `<slug>-mobile.jpg`, 64 files. Very tall pages are cut off at the capture limit.
- Nothing was submitted, no account was made, no login-only page was opened. Ticket portals behind a login are "not seen".
- "Not seen" means the fact was not on the pages read. It does not mean the site lacks it.
- Page weight numbers are from one load each, with a cold cache. Treat them as rough.
- Platform is taken from the page's generator tag or asset hosts. Where neither was clear it says so.
- Font and color names come from computed styles in the extract.

### Sites covered

| # | Site | Home URL | Status |
|---|------|----------|--------|
| 1 | Burning Man Project | https://burningman.org/ | read |
| 2 | AfrikaBurn | https://www.afrikaburn.org/ | read |
| 3 | Nowhere | https://www.goingnowhere.org/ | read, content looks stale (see section) |
| 4 | Burning Flipside | https://www.burningflipside.com/ | read. The guessed domain burnflipside.com does not resolve. |
| 5 | Apogaea | https://apogaea.com/ | read |
| 6 | Lakes of Fire | https://lakesoffire.org/ | read |
| 7 | Transformus | https://transformus-burn.com/ | read. Event is on hiatus. transformus.com is only a two-link holding page. |
| 8 | Midburn | https://www.midburn.org/en | read, mostly Hebrew even on the /en path |
| 9 | Kiwiburn | https://kiwiburn.com/ | read |
| 10 | Blazing Swan (extra) | https://blazingswan.com.au/ | read |
| 11 | Element 11 (extra) | https://www.element11.org/ | read |

No site was blocked by a bot wall. AfrikaBurn, Transformus and Midburn refused a plain command-line fetch (HTTP 403) but loaded normally in the browser run. Blazing Swan and Element 11 were added as extras because Transformus (hiatus) and Midburn (thin English content) gave less to learn from.

Capture problems to know about:

- `blazingswan-home-desktop.jpg`: a "Join our mailing list" popup covers the hero, and the news section below the countdown rendered blank (lazy loaded).
- `midburn-home-desktop.jpg`: an accessibility toolbar overlay is open across the middle of the shot.
- `nowhere-home-desktop.jpg`: a cookie consent box covers part of the first content row.
- `afrikaburn-home-desktop.jpg`: a cookie bar crosses the hero tile grid.
- These are real page states, not blocks, so the files were kept.

---

## 1. Burning Man Project

- URLs read: https://burningman.org/ , https://burningman.org/black-rock-city/ticketing-information/ , https://burningman.org/about-us/participate/
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/burningman-home-desktop.jpg), [home mobile](screenshots/burns/burningman-home-mobile.jpg), [tickets desktop](screenshots/burns/burningman-tickets-desktop.jpg), [tickets mobile](screenshots/burns/burningman-tickets-mobile.jpg), [participate desktop](screenshots/burns/burningman-participate-desktop.jpg), [participate mobile](screenshots/burns/burningman-participate-mobile.jpg)
- Platform: generator tag reads "Site Kit by Google", a WordPress plugin, so WordPress is likely. Not confirmed beyond that.

**Information architecture.** Yellow strip on top: "Burning Man is fueled by philanthropy. Donate Today". Then logo, a wide search box, a Donate button. Main nav: About Us, Black Rock City, Global Events & Groups, Art & Innovation, News & Stories. Each has a dropdown. Footer: Help / FAQs, Marketplace, Support Us, Terms of Service, Privacy Policy, newsletter (The Jackrabbit Speaks).

**Tickets.** One page lists every sale as a card with a status line ("Closed: May 8, 2026") and a "More info" expander: OMG Sale, STEP, Ticket Aid, Resilience Program, Stewards Sale, Main Sale.

- Tiers shown for 2026: $550, $675, $775, $975, $1,500, $3,000. A table gives each price a one-line meaning. $775 is described as the cost per participant. Higher tiers fund aid tickets and art grants.
- Low income: Ticket Aid, $250 ticket and $75 vehicle pass, by application, rolling review.
- Resilience Program: $550 tickets for people hit by disaster or conflict, by application.
- Directed: Stewards Sale for theme camps, art, mutant vehicles and infrastructure groups. Group leads allocate tickets. Requires a Burner Profile.
- Transfer and resale: STEP (Secure Ticket Exchange Program), with a waitlist and a peer to peer option. Transferred tickets cannot be resold in STEP.
- Registration: Main Sale requires prior registration but no Burner Profile. OMG Sale needs no registration.
- Limits: two tickets and one vehicle pass ($165) per purchase. Payment plans offered on all tiers in the Main Sale.
- Ticket vendor name: not seen. Purchases run through "MyTickets".

**Survival guide.** Not captured in this run. Not seen.

**Participation asks.** The home hero button is "Find your way into Burning Man". The Participate page is a grid of ways in: Decompression, Community Forums, Regional Events, Burnersphere, Rising Sparks, Burn Everywhere, Black Rock City, each with one sentence and one button. Donation asks appear four times on that page. Volunteering has its own page under Black Rock City (linked, not read).

**10 Principles.** Not shown on the home page. They live at https://burningman.org/about-us/10-principles/ (linked, not read). The ticket price table ties two tiers to named principles (Gifting, Communal Effort).

**Art and camp signup, grants.** Home card "Let's Build BRC 2027 Together" points to office hours for Art, Placement and Mutant Vehicles. Honoraria art grants are named in the ticket FAQ. Camp and art pages exist under Black Rock City (linked, not read).

**Visual design.** Black background, peach accent (rgb 255,164,119), yellow utility strip. Headings in a slab serif (Bespoke Slab), body in Roboto. Full-width playa photo hero with no text on it, then a torn-paper edge into a peach band with the headline. Photo cards in threes. An "Upcoming Dates" list with date blocks and RSVP buttons. A news carousel. A countdown, "The Man Burns In", near the footer. Mobile keeps 3 nav links visible and the home page is about 5,900 px tall. Home weight about 7.4 MB.

**Done well.**

- Each sale is one card with a plain status. You can tell what is open in two seconds.
- The price table explains what each tier pays for. It makes a higher price feel like a gift, not a fee.
- The dated events list makes the site feel alive in December, nine months from the event.

**Steal for Love Burn.**

- A single ticket page of sale cards with open or closed status and dates.
- A tier table that says what each price funds.
- An "Upcoming dates" list with one action per row.

---

## 2. AfrikaBurn

- URLs read: https://www.afrikaburn.org/ , https://tickets.afrikaburn.org/ , https://www.afrikaburn.org/event/participation/
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/afrikaburn-home-desktop.jpg), [home mobile](screenshots/burns/afrikaburn-home-mobile.jpg), [tickets desktop](screenshots/burns/afrikaburn-tickets-desktop.jpg), [tickets mobile](screenshots/burns/afrikaburn-tickets-mobile.jpg), [participation desktop](screenshots/burns/afrikaburn-participation-desktop.jpg), [participation mobile](screenshots/burns/afrikaburn-participation-mobile.jpg)
- Platform: WordPress (generator tag). The ticket site is a separate subdomain, also WordPress-based by its generator tag.

**Information architecture.** Top strip: event dates, search, tagline "Invent the world anew". Main nav: The Event, The Organisation, The Movement, Land, News, Contact. Under The Event: About, Theme, Tickets, Preparation, Participation (with 13 children such as Artworks & Performances, DPW, Mutant Vehicles, Rangers, Register Your Project, Theme Camps), The Clan History, Event Archive. A breadcrumb reads "Lost? You are here: Home".

**Tickets.** A dedicated microsite, https://tickets.afrikaburn.org/ , about 13,900 px tall on desktop.

- Vendor: Quicket (named on the page for sales, transfers and resale).
- Tiers: New Horizon R5,499 (2,500 tickets, includes a R2,000 donation), Ground Up R3,499 (7,500 tickets, priced at cost).
- Low income, three steps: Ground Up Access R1,799 (500 tickets, income under R22,000 a month, bank statement needed), Subsidised R999, Anathi Programme R349 (means tested, may come with an Access Grant).
- Others: free Pensioner tickets for over 70s (sold out), free Kids tickets to age 13, Minor ticket R3,499 for ages 14 to 17, CareBear ticket for carers of disabled participants.
- Directed: DDT (Direct Distribution Ticket) through a project lead, sale window 17 Feb to 3 Mar 2027 (shown in a hand-drawn flowchart).
- Transfer and resale: tickets are non-refundable but can be transferred or resold inside Quicket. Resale opens after other sales close on 15 March 2027. A new barcode is issued on each transfer.
- Early access: people who sign up as a "Dust Devil" monthly donor for 12 months get early access to sales.
- No vehicle pass this year. The page explains why and says the price shown is the price paid, with no add-on fees.
- Registration: the FAQ has a question "Do I need a Burner Bio to buy a ticket?". The answer was collapsed, so the rule is not seen.

**Survival guide.** The nav item "Preparation" links to a wiki, https://quaggapedia.afrikaburn.com/ (linked, not read). Older PDF guides exist on the site per search results. Current format: not seen.

**Participation asks.** Very prominent. The home hero is six photo tiles: Buy a Ticket, Register a Project, Become a Dust Devil, Our Newsletter, Participate Now, What's On?. The Participation page lists about 20 volunteer teams by name (Rangers, Sanctuary, DPW, Greeters, MOOP, Recycling and more) with sign-up links, a Volunteer Handbook link, and a year-round volunteering block.

**Principles.** Eleven, not ten. The home page has a "Guiding Principles" block that explains the added 11th, "Each One Teach One" (added 2011), and says they are ideals, not rules. Full list at https://www.afrikaburn.org/our-horizon/our-guiding-principles/ (linked, not read).

**Art and camp signup, grants.** "Register a Project" is a home hero tile for artworks, mutant vehicles, theme camps and performances. Footer links to an Art-Making Grant Policy. The Instagram feed on the home page mentions an Art-Making Grant deadline. Grant amounts: not seen.

**Visual design.** A geometric pattern header in teal, orange, green and pink triangles, with the logo set in the same pattern. Montserrat throughout, bold uppercase headings in teal. Paper-texture beige section backgrounds. Every photo carries a credit line with artwork name and photographer. Countdown in the hero ("The Clan burns in"). The ticket site switches style completely: hand-drawn marker boxes, arrows and flowcharts on white. Mobile nav collapses (0 links visible), and the home page runs to about 14,700 px on mobile. Home weight about 6.1 MB with 230 requests, heavy.

**Done well.**

- The six-tile hero turns the home page into a task menu.
- The ticket flowcharts answer "which ticket am I?" with humor and no jargon.
- A four-step price ladder for access, each with a clear income rule and window.
- Photo and artwork credits on every image. It honors artists and fits a gifting culture.
- Plain talk about fees: "The price you see is the price you pay."

**Steal for Love Burn.**

- A task-tile hero: tickets, register art or camp, volunteer, newsletter.
- A "which ticket is for me" decision flow.
- Photo and artist credits as a fixed design element.
- A donor program that earns early ticket access.

---

## 3. Nowhere

- URLs read: https://www.goingnowhere.org/ , https://www.goingnowhere.org/event/tickets/ , https://www.goingnowhere.org/event/survival-guides/
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/nowhere-home-desktop.jpg), [home mobile](screenshots/burns/nowhere-home-mobile.jpg), [tickets desktop](screenshots/burns/nowhere-tickets-desktop.jpg), [tickets mobile](screenshots/burns/nowhere-tickets-mobile.jpg), [survival desktop](screenshots/burns/nowhere-survival-desktop.jpg), [survival mobile](screenshots/burns/nowhere-survival-mobile.jpg)
- Platform: WordPress (generator tag).
- Freshness warning: the home page carries "A note to our community" saying Going Nowhere SL will not produce Nowhere again. The latest news post shown is dated June 19, 2024. The newsletter form shows a raw shortcode, `[gravityform id="1" title="false"]`. Treat prices and dates below as last published, not current.

**Information architecture.** Split nav around a centered compass logo: Home, About NOrg, Event on the left. Participate, FAQ, Contact, search on the right. Event holds Tickets, Principles, Survival Guides. Participate holds Art, Artomobiles, Barrios, Innovation, Middle of Nowhere, Performance, Volunteering.

**Tickets.** Page subtitle: "Because this party ain't free".

- Vendor: links on the site go to Quicket event pages (2024 and 2025).
- Prices shown as six tiles: General €275, Low Income €100, Under 14 €2.50, 14 to 18 €85, Local €195, VIP €300, €400, €500.
- VIP means "Voluntary Inflated Price". The page asks "Do you get anything in return?" and answers "No." The extra funds low income tickets and art.
- Low income: by application, approved applicants get a code.
- Carer and interpreter tickets are covered in the FAQ.
- No free tickets for anyone, including volunteers, artists and organizers. Stated in bold.
- Transfer: a STEP system runs once the event sells out, for General tickets only.
- A "Why is my ticket so expensive?" block explains costs and links to the accounts.
- Registration or profile requirement: not seen. The FAQ lists legal name, email and a card.

**Survival guide.** Page subtitle: "Read this thing! Do it. We believe in you." One button to the "Nowhere 2025 Survival Guide" (format behind the button not opened). The page says the guide is also emailed to ticket holders a few weeks before the event. Below it sits an "Emotional Survival Guide" in accordion sections: Your body, Getting help, Inclusion, Boundaries and consent, Relationships, The introvert's guide to Nowhere, After Nowhere. Then a block on what to do after a consent violation.

**Participation asks.** Hero button is "Get Involved". A "Participation Spotlight" row: Art, Barrios (theme camps), Volunteer on Site. Volunteer shifts run in their own tool, FIST (https://fist.goingnowhere.org/ , not opened). "Join NOrg" says there are 14 departments needing year-round volunteers.

**10 Principles.** A home block, "The Principles", sits next to "Consent" and "About NOrg" as three equal cards. Full page at https://www.goingnowhere.org/event/principles/ (linked, not read).

**Art and camp signup, grants.** The Art card says "you can get an art grant to make it happen". Barrios can be started or joined. Forms and amounts: not seen.

**Visual design.** White page, sand and rust palette (tan buttons, rust headings), Raleway type. Hero is a wide photo of desert hills with "NOWHERE" and the line "Not just a Burning Man regional event". A photo grid titled "Some images: get stoked!". Footer ends in an image of crumbling dirt. Mobile nav collapses. Home weight about 7.3 MB, mostly images.

**Done well.**

- Voice. Short, funny headings that still tell you what to do.
- The six price tiles are the clearest price display in this survey.
- The Emotional Survival Guide treats mental preparation as seriously as water and shade.
- Consent gets equal billing with the Principles on the home page.

**Steal for Love Burn.**

- Price tiles with one number each.
- "Voluntary Inflated Price" framing for pay-more tickets.
- An emotional and consent section inside the survival guide.
- A "why does it cost this" block next to prices.

---

## 4. Burning Flipside

- URLs read: https://www.burningflipside.com/ , https://www.burningflipside.com/event/tickets , https://www.burningflipside.com/event/survival-guide
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/flipside-home-desktop.jpg), [home mobile](screenshots/burns/flipside-home-mobile.jpg), [tickets desktop](screenshots/burns/flipside-tickets-desktop.jpg), [tickets mobile](screenshots/burns/flipside-tickets-mobile.jpg), [survival desktop](screenshots/burns/flipside-survival-desktop.jpg), [survival mobile](screenshots/burns/flipside-survival-mobile.jpg)
- Platform: WordPress (generator tag). Lightest home page in the survey, about 0.8 MB and 30 requests.

**Information architecture.** A thin black strip switches between three systems: Profiles, WWW, Secure. Main nav: About, The Event, The Organization, Art, Year Round, Contact, and a red "Volunteer!" button. The site tagline changes to the year's theme ("The Musical"). Sidebar: search, Donate and Volunteer buttons, "Handy links" (Calendar, Year-round schedule, Ticket FAQ, Signup for emails, Contact us).

**Tickets.**

- Vendor: none. Flipside runs its own system at secure.burningflipside.com (not opened).
- Three routes: Main Sale, the STicket design competition, and the aftermarket. No gate sales.
- Main Sale is a three-week request window (January 5 to 26, 2026, extended to January 28). You register a request online, then either mail a printed form with a money order or wait for a credit card link by email.
- Prices: mail-in is cheaper. Credit card price is $197 for adult and teen and $47 for kids. Teen mail-in $175, kid mail-in $40, child 0 to 6 free. The adult mail-in figure did not come through in the extract.
- Limit: 6 per request (2 adult, 2 teen, 2 kid, 2 child).
- If requests exceed supply, a random "soft deselection" lottery applies.
- Transfer: a two-step process using ticket codes. Each ticket has an 8-character short code a buyer can use to verify the ticket, and a long code or word code that transfers it. The page says "Real burners share short codes."
- Resale should be at purchase price.
- Directed: "Official Aftermarket" tickets sold at the discretion of Area Facilitators and the Board.
- Low income program: not seen.
- The page defines each request status (Pending, Received, Ticketed, Lottery, Returned, Canceled) in plain, funny language.
- Requires an account on the secure site.

**Survival guide.** One long web page, about 16,600 px tall on desktop and 25,700 px on mobile, roughly 40,000 characters. It opens with a boxed list titled "If you only read one page, this is the one": 17 one-line rules. Then a table of contents with 13 sections, each heading carrying a "back to top" link. The first line says "There will be a test. Seriously." Flipside lists three principles of its own here (Self-Expression, Accountability, Cooperation).

**Participation asks.** The first content block on the home page is "Come Be Part of the Play": "Flipside runs on volunteers", with links to departments and sign-up. "Volunteer!" appears in the nav, the sidebar and the footer menu. Volunteer Departments has its own page under The Organization.

**Principles.** Flipside uses its own short set, not the ten. Nav: About, Our Principles (https://www.burningflipside.com/about/our-principles , linked, not read).

**Art and camp signup, grants.** Nav has Effigy proposal guidelines, Art Cars, Burnable art, Theme camps, and "Art projects seeking support". Art funding runs through a donation fund, Ignition Philter, with a logo in the sidebar and a prompt to add a donation during ticket registration.

**Visual design.** Plain. White content card on a pale grey page, black nav bar, dark red (rgb 153,0,0) links and buttons, system sans-serif. Hero is a four-slide photo carousel of past effigies with builder and photographer credits. Two-column layout with a sidebar. News is a text list, no thumbnails. Mobile nav collapses.

**Done well.**

- The "one page" rule box at the top of the survival guide. It respects people who will not read 40,000 characters.
- Ticket status definitions remove support email before it happens.
- Verifiable short codes are a simple anti-scam tool.
- Volunteer is the single highlighted nav item.
- Fast. The whole home page weighs less than one hero image elsewhere.

**Steal for Love Burn.**

- A "read this if nothing else" box at the top of the survival guide.
- A highlighted Volunteer item in the nav.
- A ticket status glossary.
- A donation to the art fund offered inside the ticket flow.

---

## 5. Apogaea

- URLs read: https://apogaea.com/ , https://apogaea.com/tickets/ , https://apogaea.com/survival-guide-event-checklist/
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/apogaea-home-desktop.jpg), [home mobile](screenshots/burns/apogaea-home-mobile.jpg), [tickets desktop](screenshots/burns/apogaea-tickets-desktop.jpg), [tickets mobile](screenshots/burns/apogaea-tickets-mobile.jpg), [survival desktop](screenshots/burns/apogaea-survival-desktop.jpg), [survival mobile](screenshots/burns/apogaea-survival-mobile.jpg)
- Platform: WordPress with WP Rocket caching (generator tag names WP Rocket). Footer credits a volunteer for design and upkeep.

**Information architecture.** Main nav: Event Info & Tickets, Volunteers, Registration, Art & Artists, About Apo, Contact Us, search. Event Info & Tickets holds Venue and Gate, Get Tickets, Parking & Camping, Survival Guide & Event Checklist, WWWW guide, Temple & Effigy, Fire and Sound policies, the event radio. Art & Artists holds This Year's Art, media by year, three grant types, installations, performance, mutant vehicles, and CATS (Creative Art Team Support). Footer has three short columns: Get Involved (Volunteer, Apply for an Art Grant, Bring a Theme Camp), Info, Follow.

**Tickets.**

- Vendor: Volunteeripate (apogaea.volunteeripate.com), with Stripe fees (2.9% plus $0.30) and state tax added.
- Tiers (2026): Tier 1 $280, Tier 2 $305, Tier 3 $330, OMG $330, Patron $550. Each tier shows its on-sale date or "SOLD OUT!". Patron is new and exists "to help offset the cost of Scholarship tickets".
- Low income: Scholarship tickets from $110, by application, with a required six hours of volunteering.
- Youth 13 to 17 $110, children 12 and under free but registered.
- Volunteer and leadership pricing is published in the open: Granted Artists and Theme Camp Leads $280, Sparks $195, Ignition $135, Mission Control and Ground Control leads $105.
- Guaranteed ticket next year for people who meet a volunteer bar, for example one shift with BAMF or Rangers, one shift between midnight and 8 am, or 8 or more hours with another department.
- Directed tickets for registered theme camps by email request. Granted artists get one or two reserved full-price tickets.
- Transfer: tickets can be sold, exchanged or transferred. No refunds unless the event does not happen.
- Every participant signs a liability waiver in Volunteeripate, so an account is required.

**Survival guide.** A yearly PDF ("The Apogaea 2026 Survival Guide is OUT!", download link) plus a web checklist on the same page: must-bring items, "strongly suggest" items. An archive of past guides back to 2010 is linked by year. The page says there is a quiz at the gate and invites people to help write the guide. On mobile this page scrolls sideways (598 px content in a 390 px viewport).

**Participation asks.** "Volunteers" is a top-level nav item with no dropdown. Volunteer hours convert to ticket access, which is stated on the ticket page. The home page itself has no volunteer block above the footer.

**10 Principles.** Listed by name in one sentence in the home page "about" text, and linked from About Apo and the footer (https://apogaea.com/about/10-principles/ , linked, not read).

**Art and camp signup, grants.** Strongest grant presence in the survey. Nav lists three programs: BIG MONEY Art Grants, Seed Grants, Cash For Gas (propane grants). The top news item is "Big $$$ Art Grant Round NOW OPEN thru JAN 1". "Registration" in the nav covers camp, art and event registration and theme camp requirements. Applications run in Volunteeripate. The home text says the org awards "tens of thousands of dollars" a year.

**Visual design.** Dark brown and black header and footer, cream content area, gold and magenta accents. Hero is illustrated theme art (robots, owl, fire, stars) with the H1 over it in a slab serif (Roboto Slab). The theme banner uses Cinzel. Body is Open Sans. News is four small cards. The page is short, about 2,500 px on desktop. Mobile nav collapses. Home weight about 2.4 MB.

**Done well.**

- Every price, including volunteer and leadership prices, on one page. Nothing is hidden.
- Clear volunteer-to-ticket rules.
- Grants have funny, memorable names and sit one click from the home page.
- Theme art, not stock photography, sets the mood.
- A year-by-year archive of guides and media.

**Steal for Love Burn.**

- Publish all ticket classes, including directed and volunteer ones.
- State the volunteer hours that earn a guaranteed ticket.
- Name the grant programs and put the open round on the home page.
- A short footer "Get Involved" column with three links.

---

## 6. Lakes of Fire

- URLs read: https://lakesoffire.org/ , https://lakesoffire.org/departments/ticketing/ , https://lakesoffire.org/the-event/survival-guide/ . Read as text only, no screenshot: https://lakesoffire.org/the-event/ticketing/ , https://lakesoffire.org/departments/ticketing/need-based-ticket-program/ , https://lakesoffire.org/departments/ticketing/volunteer-ticket-program/
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/lakesoffire-home-desktop.jpg), [home mobile](screenshots/burns/lakesoffire-home-mobile.jpg), [ticketing dept desktop](screenshots/burns/lakesoffire-tickets-desktop.jpg), [ticketing dept mobile](screenshots/burns/lakesoffire-tickets-mobile.jpg), [survival desktop](screenshots/burns/lakesoffire-survival-desktop.jpg), [survival mobile](screenshots/burns/lakesoffire-survival-mobile.jpg)
- Platform: WordPress, Bizberg theme (generator tag and footer credit).
- Site health note: the home page text extract contains a block of French-language casino link text after the "Get Involved" section. It is not visible in the screenshot. It looks like injected spam content. Worth knowing as a cautionary example of an unpatched volunteer-run WordPress site.

**Information architecture.** Top strip with social icons and a contact email. Main nav: Home, News & Key Dates, Know Before You Go, Code of Conduct, Get Involved, Departments, The Event, and an orange button "New Land FAQ". The Departments menu is the deepest in the survey: Leadership, Safety, Administration, Infrastructure, Communications, Logistics groups, each listing its teams (Rangers, Gate, DPW, Greeters, Arthub, DMV, Placement, Sound and more). Each department has its own page with its leads. Footer: Newsletter Sign Up, Ticketing, Key Dates & Forms, Survival Guide.

**Tickets.**

- Vendor: Volunteeripate. It handles the lottery, payment, the ticket, waivers and volunteer shifts in one account.
- Price: $195 full, $97.50 half price, plus a small vendor fee. The page says prices have been held for two years.
- General sale is a lottery. You opt in at any time. Winners get one week to buy, then the offer passes on.
- Volunteer Ticket Program: 8 or more recorded hours the previous year earns access to a full-price ticket. 16 or more hours earns a discount-price ticket. Volunteers buy in April before the lottery.
- Directed Theme Camp tickets by application, sold April 10 to 30.
- Low income: Need Based Ticket program. A discount applied at checkout. No income cap and no financial documents required. The page gives a lifestyle rule of thumb instead.
- A "fire sale" of unclaimed tickets usually happens near the event.
- Ticket Transfers has its own page (linked, not read).
- Deadline extensions are offered if you email before your deadline.
- The department page read for the screenshot is short: bios of the two ticketing leads and a pointer to the process page.

**Survival guide.** One very long web page: about 18,200 px on desktop and 32,400 px on mobile. It opens with "This is for those who want to survive.", then What is Lakes of Fire, then all ten principles in full, then the rest. It lives under Know Before You Go and The Event. PDF version: not seen.

**Participation asks.** Home page ends with a "Get Involved" band and one button, "Leadership Interest Form". The ask is for leads, not only shift workers. Get Involved in the nav holds Donate, Volunteer FAQ, Volunteer Sign-Ups, Volunteer Department Descriptions, and a leadership exchange program.

**10 Principles.** Linked in the home intro text, a nav item under Know Before You Go, and printed in full inside the survival guide.

**Art and camp signup, grants.** A stat band on the home page: 2,500 tickets, $75,000 art funding, $4,000 local school arts funding. Arthub department pages cover Art Grants and Art Honoraria, with recipient lists for 2024 and 2025. Key Dates & Forms is the single page for all applications (linked, not read).

**Visual design.** Coral to pink gradient bands with white type, white content sections, orange buttons. Hero is a night photo of a lit art piece with the event name over it, and a coral announcement box overlapping the hero's bottom edge. Six font families are loaded (Open Sans, Nunito Sans, Lato, Montserrat, Be Vietnam Pro, Poppins), which reads as inconsistent. News cards reuse the same "Lakes Letter" banner image. Mobile keeps 1 nav link visible. Home weight about 2.9 MB.

**Done well.**

- The three-number stat band. It shows where ticket money goes in one glance.
- Need based tickets without paperwork.
- Department pages with named leads make the org feel reachable.
- One "Key Dates & Forms" page as the hub for every deadline.

**Steal for Love Burn.**

- A stat band: tickets, art funding, community giving.
- A single dates and forms hub.
- A trust-based low income program, explained in plain words.
- A department directory with real names.

---

## 7. Transformus

- URLs read: https://transformus-burn.com/ , https://transformus-burn.com/tickets/ , https://transformus-burn.com/volunteer/
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/transformus-home-desktop.jpg), [home mobile](screenshots/burns/transformus-home-mobile.jpg), [tickets desktop](screenshots/burns/transformus-tickets-desktop.jpg), [tickets mobile](screenshots/burns/transformus-tickets-mobile.jpg), [volunteer desktop](screenshots/burns/transformus-volunteer-desktop.jpg), [volunteer mobile](screenshots/burns/transformus-volunteer-mobile.jpg)
- Platform: WordPress (generator tag).
- Status: the event is on hiatus. The home page says so and a footer band reads "Traditionally the 3rd weekend in July. Won't happen in 2026". https://transformus.com/ is a separate two-link holding page for the parent group.

**Information architecture.** Main nav: Home, About, Tickets, Event, Mysteria, Volunteer, Contact, Login. About holds a full Transparency branch: Minutes, Negotiation Report, Afterburn Reports, Leadership, Bylaws, Census, Financials. Event holds Gate Hours & Survival Guide, Map and Directions, First Time Guide, Burn This Booklet, Policies. Mysteria (the city) holds the map, theme camps, accessibility, vehicles, Art & Fire. Footer has four columns: Get In Touch, Additional Resources, Transparency, About Us.

**Tickets.** The Tickets page is only a list of child links: Buy Tickets, Waiver Form, Transferring Tickets, Ice Pre-Sales, Ticket Guide & FAQ. No prices or dates, which fits the hiatus. Vendor, tiers, low income: not seen. "Ignition Assistance" appears in the nav and footer (not read).

**Survival guide.** Three linked items: Gate Hours & Survival Guide, First Time Guide, Burn This Booklet. None read. Format not seen.

**Participation asks.** Volunteer is a top-level nav item with Teams, Volunteer Sign Up and Volunteer FAQs. The page itself is only those three links. The home page asks for people to join a land search committee.

**Principles.** Nav: About, Guiding Principles (linked, not read).

**Art and camp signup, grants.** Nav lists Theme Camp Registration & Info, Theme Camp List, Mutant Vehicles Registration, Art Grants, Effigy & Temple Burn, and Ticket & Sticker Design Contests. None read.

**Visual design.** Near-black navy background, pale khaki text, forest green nav highlight and footer, Epilogue type. No hero image. The home page is a long text letter: a cancelled gathering notice, then the "Transformus 2024 Wrap Up" with a day-by-day account of what went wrong, then a community-made dumpster fire graphic and one bonfire photo. On mobile the nav stays expanded (8 links visible).

**Done well.**

- Radical transparency. The board publishes a detailed, dated account of a bad year on the home page.
- A Transparency menu with minutes, financials, census and afterburn reports.
- The site tells visitors plainly that the event will not happen this year.

**Steal for Love Burn.**

- A Transparency section: financials, minutes, afterburn reports, census.
- An honest status line when something changes.
- Avoid: a wall of text as the home page, and section pages that are only link lists.

---

## 8. Midburn

- URLs read: https://www.midburn.org/en , https://www.midburn.org/en/participation , https://www.midburn.org/en/principles
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/midburn-home-desktop.jpg), [home mobile](screenshots/burns/midburn-home-mobile.jpg), [participation desktop](screenshots/burns/midburn-participation-desktop.jpg), [participation mobile](screenshots/burns/midburn-participation-mobile.jpg), [principles desktop](screenshots/burns/midburn-principles-desktop.jpg), [principles mobile](screenshots/burns/midburn-principles-mobile.jpg)
- Platform: Wix (generator tag "Wix.com Website Builder").
- Language: the /en home page is still in Hebrew. The participation page is Hebrew first with an English block below. The principles page is in English. An older English ticketing post found by search (https://www.midburn.org/en/post/ticketing) now returns 404.

**Information architecture.** The smallest nav in the survey. The header has the logo, two links (participation, newsletter signup) and a search icon. Everything else is in the page body or footer. Footer links include a photography policy, accessibility statement, a procedure on sexual harassment and violence, 2026 purchase terms, and privacy.

**Tickets.** No ticket page was found in the nav. The footer links a PDF, "Midburn tickets purchase 2026 terms and conditions". Vendor, tiers, low income, transfer rules: not seen.

**Survival guide.** Not seen.

**Participation asks.** Participation is one of only two header links. The page opens with a long Hebrew text, then English blocks: "Production departments" with a Join button and a note that the department sign-up form is open, and "Content Participation: Art and theme camps".

**10 Principles.** The strongest visual treatment in the survey. The home page has a round brown stamp reading "the ten principles", a quote from the principles, and a grid of ten line-art icons, one per principle, each a different mandala-like mark. The principles page gives each one its full text.

**Art and camp signup, grants.** Art and theme camps are named as "content participation" on the participation page. Forms and grants: not seen.

**Visual design.** Sand and brown desert palette with a warm gradient sky background. Hero is a black box with a flip-style countdown ("Effigy burns in", showing all zeros on the read date) above a large date banner for the 2026 event. Below it sits an illustrated treasure-map timeline of key dates: OMG sale, map release, build, city opening, effigy burn, teardown. Then the principles icon grid, then a film with a drone still of vehicles in the desert. Hebrew display type, right to left. An accessibility toolbar widget is built in. Mobile view is 320 px wide with 34 small-text elements flagged, so it is hard to read on a phone.

**Done well.**

- The ten principle icons. They make the principles a brand asset.
- The illustrated map timeline of the event cycle.
- A built-in accessibility toolbar and a published accessibility statement.
- Safety and harassment procedures linked from every page footer.

**Steal for Love Burn.**

- A custom icon for each principle, used across the site.
- An illustrated timeline of the season's key dates.
- Conduct and consent procedures in the global footer.
- Avoid: a countdown left at zero after the event, and a language switch that does not switch.

---

## 9. Kiwiburn

- URLs read: https://kiwiburn.com/ , https://kiwiburn.com/the-event/getting-ready/tickets/ , https://kiwiburn.com/the-event/getting-ready/survival-guide/
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/kiwiburn-home-desktop.jpg), [home mobile](screenshots/burns/kiwiburn-home-mobile.jpg), [tickets desktop](screenshots/burns/kiwiburn-tickets-desktop.jpg), [tickets mobile](screenshots/burns/kiwiburn-tickets-mobile.jpg), [survival desktop](screenshots/burns/kiwiburn-survival-desktop.jpg), [survival mobile](screenshots/burns/kiwiburn-survival-mobile.jpg)
- Platform: generator tag reads "Kiwiburn 2020 Theme v.1.0", a custom theme. The underlying CMS is not confirmed.

**Information architecture.** Two rows. A utility row: "Next event: 27 Jan to 1 Feb 2027", Tickets, Volunteer, Theme Camps, Latest News, Kiwiburn Portal. A main row of four items, each with a small subtitle under it: The Event (Information & Tips), Participate (Get Involved), Community (News, Updates & Info), About. The Event splits into Culture, Getting Ready and At the Burn. Participate splits into Volunteer, Art, Theme Camps and Events. Footer: countdown, recent news, latest blog posts, quick links (Portal, Tickets, Volunteer, Survival guide).

**Tickets.**

- System: Kiwiburn's own Portal (https://app.kiwiburn.com/ , not opened) and a "Kiwiburn ticketing app". Third-party vendor: not seen.
- Price: $260 for 2027 plus minor fees. One adult price. Child tickets are a separate tab (not read).
- Most tickets are reserved for volunteers, theme camps and art grant teams. Leads allocate them through a leads portal. The page says volunteering is the recommended way to get a ticket.
- General sale is a lottery that sorts applicants into the STEP queue.
- Four numbered steps: 1 create a Burner Profile, 2 complete the Annual Community Survey (anonymous, in a separate system), 3 register for the lottery, 4 buy. Winners have 7 days, later 24 hours.
- STEP handles resale to the next person in the queue. Private transfers go through the ticketing app. Resale above face value voids the ticket.
- Volunteer tickets are not free. "EVERYONE buys a ticket!"
- Low income program: not seen on this page.
- The page explains what personal data is kept where, and who can see it.
- Key dates are a short list from 1 July to the event.

**Survival guide.** A web page, about 3,100 px on desktop, built from collapsed sections: Our Ten Guiding Principles, Before the Burn, Arriving at the Burn, During the Burn, Leaving the Burn, Final Warnings. Then safety PDFs to print for your camp (Kitchen Safety, Fire Spinning, Burn Barrels), an "inflight safety movie", a What to Bring list on its own page, a printable support services poster, the site map and the event guide. A related blog post, "First Burn? What on Earth Have You Signed Up For?", is featured on the home page.

**Participation asks.** Volunteer is in the utility row on every page. "Get Involved" is one of three hero buttons. The ticket page makes volunteering the main route to a ticket.

**10 Principles.** A band on the home page titled "Kiwiburn is built on the ten principles of Burning Man" with a ten-step slider showing one principle and its text at a time. Also the first section of the survival guide and a page under Culture.

**Art and camp signup, grants.** Under Participate: Register Your Art, Art Setup Guide, Mobile Art Vehicles, Grants, Apply to Build (effigy or temple), Poster Competition, Theme Camps, Sound Camps, Theme Camp Setup Guide, Host an Event. Registration runs in the Portal and is unlocked by the annual survey. Grant amounts: not seen.

**Visual design.** Black header and hero, white body, a warm gradient from crimson through orange to purple used on buttons and bands. Hero is the year's theme poster art ("Moss & Microchips") with dates set on it. Lato headings in orange, Roboto body. A full-width photo of the temple burning, with design and photo credit. News cards with shadows. A color-block countdown in the footer ("The Effigy Burns in"). Mobile nav collapses, and no small text was flagged. Home weight about 5.4 MB.

**Done well.**

- The utility row puts the date and the four top tasks on every page.
- Nav subtitles tell you what is behind each word.
- The ticket page is a numbered path, and it is honest that volunteers and camps come first.
- One profile carries forward each year and unlocks art, camp and ticket forms.
- The annual community survey is a gate to tickets, so the org gets census data.
- The survival guide follows the timeline of the trip: before, arriving, during, leaving.

**Steal for Love Burn.**

- A persistent utility row: next event date, Tickets, Volunteer, Camps, Portal.
- Nav labels with one-line subtitles.
- A numbered "how to get a ticket" path.
- A survival guide ordered by journey stage, with printable camp posters.
- The theme poster as the hero.

---

## 10. Blazing Swan (extra)

- URLs read: https://blazingswan.com.au/ , https://blazingswan.com.au/tickets-and-registration , https://blazingswan.com.au/survival-guide
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/blazingswan-home-desktop.jpg), [home mobile](screenshots/burns/blazingswan-home-mobile.jpg), [tickets desktop](screenshots/burns/blazingswan-tickets-desktop.jpg), [tickets mobile](screenshots/burns/blazingswan-tickets-mobile.jpg), [survival desktop](screenshots/burns/blazingswan-survival-desktop.jpg), [survival mobile](screenshots/burns/blazingswan-survival-mobile.jpg)
- Platform: Squarespace (assets load from squarespace.com hosts).

**Information architecture.** An announcement bar: "Tickets to Blazing Swan 2027 have now sold out. Don't miss out on volunteering opportunities". Main nav: Attend, Participate, Volunteer, Prepare, Community, About, Archives, Contact, and a "Buy Tickets" button. Attend holds Our 11 Principles, First Time Attenders, What is Blazing Swan?, Event Overview, Please Don't Bring, Tickets and Registration, Ticket FAQs, dates, Survival Guide, map, theme. Volunteer lists every crew by name (Rangers, Consent Crew, Sanctuary, First Aid, DPW, Gate and Greeters, Accessibility Crew, MOOP Troupe and more). Archives holds past committees, temples and effigies, camps, artists, maps and themes.

**Tickets.**

- Vendor: Humanitix, including an official resale page.
- General Admission is tiered by time: the earlier you buy, the cheaper. Prices are not on this page.
- Volunteer tickets: some roles may qualify for discounts. Family and child tickets vary by year. Concession and local (Kulin) tickets "where available".
- Everyone needs a ticket, including volunteers and artists. No single-day tickets.
- Ticket must match photo ID. Transfers go through the approved process and may carry a fee. Face value only.
- A "What your ticket includes" list names what the money pays for.
- A "Before you buy" block sends first timers to four pages to read first.
- Registration or profile requirement: not seen.

**Survival guide.** Built as an online course. A "Start course" button, a progress meter at 0%, and chapters of short lessons: 1.1 Overview & Basics (7 lessons), 1.2 Get Prepared (16), 1.3 Blaze Basics (7), 1.4 Get Involved (2), 2.1 Arrival & Setup (4), 2.2 Health & Hygiene (8), 2.3 Safety & Security (15), 2.4 Specialist Guides (4, including Accessibility and Family). Each lesson is a card. The page says the guide is still being built and links older PDF guides (2020, 2024, a 2025 Accessibility Guide, a Family guide). Many lesson cards show stock placeholder photos of desks and microphones, and several card titles did not render in the screenshot. Desktop page height about 12,200 px, mobile about 25,000 px.

**Participation asks.** Five orange buttons under the hero: First Time Attendees, Buy Tickets, Sell Tickets, Volunteer, Latest News. The sold-out bar redirects people to volunteering. Volunteer is a top-level nav item.

**Principles.** Eleven. "Our 11 Principles" appears in four separate menus (Attend, Prepare, Community, About) and is a lesson in the survival guide. The theme text on the home page asks people to "live our 11 Principles".

**Art and camp signup, grants.** Nav: Art, Art application, Theme Camps, Theme Camp Survival Guide, Mutant Vehicles, Theme Camp Directory. A news item notes 2027 art applications round 3 closing. The ticket page says tickets fund "Art and Theme Camp grants". Amounts: not seen.

**Visual design.** Black, charcoal and white with one orange accent (rgb 244,136,71). Raleway body, Space Grotesk headings. Hero is a dark photo of a burn with white headline text. Sections are divided by wavy edges. A countdown ("Gates open in…") sits in a pale box. A month calendar of key dates and events is embedded low on the page. An Acknowledgement of Country sits in the footer. A mailing list popup opens on load. Mobile nav collapses. Home weight about 5 MB.

**Done well.**

- The sold-out bar that turns a dead end into a volunteer ask.
- The five task buttons, including "Sell Tickets" and "First Time Attendees".
- The survival guide as chapters with a progress meter. It makes a long read feel finishable.
- Specialist guides for families, accessibility, theme camps and volunteers.
- An Archives menu that keeps past art, camps and themes alive.

**Steal for Love Burn.**

- A status bar that changes with the ticket state and always offers a next step.
- A first-timer entry point in the hero.
- A chaptered survival guide with progress, plus family and accessibility guides.
- An archive of past themes, art and camps.
- Avoid: a popup over the hero on first load, and placeholder stock images on guide cards.

---

## 11. Element 11 (extra)

- URLs read: https://www.element11.org/ , https://www.element11.org/attendance/tickets/
- Date read: 2026-12-07
- Screenshots: [home desktop](screenshots/burns/element11-home-desktop.jpg), [home mobile](screenshots/burns/element11-home-mobile.jpg), [tickets desktop](screenshots/burns/element11-tickets-desktop.jpg), [tickets mobile](screenshots/burns/element11-tickets-mobile.jpg)
- Platform: WordPress, "Hermes" theme by Themes Harbor (generator tag and footer credit).

**Information architecture.** Main nav: Welcome, Attendance, Participation, Involvement, Community, History, Information, Donate. Welcome holds About, Mission, 10 Principles, Code of Conduct. Attendance holds Tickets, Survival Guide, What Where When Guide, FAQ & Policies, maps, Census. Participation holds Artists, Theme Camps, Mutant Vehicles, Volunteer. Involvement holds Center Camp, Rangers, Sanctuary. Community holds Board, Bylaws, Org Chart. History holds AfterBurn Reports, Timeline, Photo Gallery, Films.

**Tickets.**

- Vendor: Humanitix is named as the recommended resale platform.
- Directed Group Sales (DGS) for theme camps, artists, performers and volunteers, by application, with a purchase code.
- FOMO tickets: a guaranteed ticket before the main sale at a premium price. The premium funds the Income Assistance Program.
- Income Assistance tickets: by confidential application, one per person, with a purchase code.
- Volunteer tickets, priced by hours given the year before: 5 to 9 hours a guaranteed ticket at regular price ($275), 10 to 19 hours 25% off, 20 to 34 hours 50% off, 35 or more hours a free ticket and free vehicle pass.
- Main sale: all regular tickets released at once, no application.
- OMG sale: last chance, made up of unclaimed directed, FOMO, assistance and volunteer tickets.
- Child tickets 4 to 17 at reduced cost, 3 and under free but ticketed.
- Vehicle pass required. Ice is pre-sold on the same page.
- A fraud section warns that tickets sold above face value can be voided.
- The page intro still says "Element 11 2025 tickets" while headings say 2026.
- Registration or profile requirement: not seen.

**Survival guide.** A yearly page exists at https://www.element11.org/attendance/survival-guide-2026/ (linked, not read). Format not seen.

**Participation asks.** The home page carries a "Thank you, volunteers!" block that says every volunteer has been emailed their hours and the discount code they earned for 2027. Theme art contest, burnable art (effigy and temple) applications and art grant applications each have a home block with a date and a button.

**10 Principles.** Under Welcome in the nav (linked, not read). Named in one line of the home "about" text. No visual treatment on the home page.

**Art and camp signup, grants.** Home blocks: Theme Art Contest (open), Burnable Art Applications (apply by December 27), Art Grant Applications (opening December 16). Participation pages for Artists, Theme Camps and Mutant Vehicles (linked, not read). Grant amounts: not seen.

**Visual design.** Light cream page with a dark top bar. PT Serif body and PT Sans headings, dark brown text. Hero is a sunset photo of an art structure with the logo and "WELCOME HOME". Below that the page is a stack of rounded boxes: a second "Welcome Home" banner, the theme and dates over a cloud photo, a three-post news row, two brown pill buttons, then alternating image and text blocks whose images are social-style graphics with heavy outlined type. Two empty boxes near the bottom are embedded calendars that did not render. A newsletter form ("The Salt Shaker") closes the page. Mobile nav collapses. Home weight about 1.9 MB.

**Done well.**

- The volunteer hours ladder. Clear, generous and public.
- The FOMO ticket: people who want certainty pay extra, and that money funds assistance.
- Open applications are on the home page with dates.
- Thanking volunteers on the home page, with a concrete reward.

**Steal for Love Burn.**

- A volunteer hours to ticket discount ladder.
- A premium early ticket that funds the low income program.
- A home row of "open now" applications with deadlines.
- Avoid: stale year references on the ticket page and embeds that load empty.

---

## Patterns across burns

### Comparison table

| Site | Platform | Top-level nav items | Ticket system | Low income program | Directed or volunteer tickets | Resale or transfer | Survival guide format | Principles on home page | Hero | Countdown | Home weight |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Burning Man | WordPress likely | 5 | Own (MyTickets), vendor not seen | Ticket Aid $250, Resilience | Stewards Sale | STEP | not seen | No | Photo, no text | Yes | 7.4 MB |
| AfrikaBurn | WordPress | 6 | Quicket | 3 levels: R1,799, R999, R349 | DDT via project lead | Quicket resale | Wiki link, not read | Text block, 11 principles | 6 task tiles on pattern | Yes | 6.1 MB |
| Nowhere | WordPress | 6 | Quicket links | €100 by application | None, no free tickets | STEP after sell-out | Guide link plus emotional guide | One of 3 cards | Desert hills photo | No | 7.3 MB |
| Flipside | WordPress | 7 | Own, mail-in or card | not seen | Official Aftermarket | Code-based transfer | One long web page, rules box on top | No (own 3 principles) | Photo carousel | No | 0.8 MB |
| Apogaea | WordPress | 6 | Volunteeripate | Scholarship from $110 | Published volunteer and lead prices | Transfer allowed | PDF plus web checklist | Named in text | Theme illustration | No | 2.4 MB |
| Lakes of Fire | WordPress | 8 | Volunteeripate, lottery | Need Based, no paperwork | Volunteer and camp tickets | Transfer page, not read | One very long web page | Link only | Art photo plus notice box | No | 2.9 MB |
| Transformus | WordPress | 8 | not seen (hiatus) | Ignition Assistance, not read | not seen | Page exists, not read | 3 guides linked, not read | No | None, text letter | No | 1.1 MB |
| Midburn | Wix | 2 | not seen | not seen | not seen | not seen | not seen | Icon grid of 10 | Countdown plus date banner | Yes (at zero) | 2.1 MB |
| Kiwiburn | Custom theme | 4 plus utility row | Own Portal and app, lottery | not seen | Most tickets reserved for volunteers, camps, art | STEP queue | Web page by journey stage, PDFs, video | Slider of 10 | Theme poster | Yes (footer) | 5.4 MB |
| Blazing Swan | Squarespace | 8 plus button | Humanitix | Concession "where available" | Volunteer discounts for some roles | Humanitix resale | Course with chapters and progress | Named in theme text, 11 principles | Burn photo plus 5 buttons | Yes | 5.0 MB |
| Element 11 | WordPress | 8 | Humanitix resale named | Income Assistance | DGS, volunteer hours ladder | Humanitix resale | Yearly page, not read | Named in text | Art photo, "Welcome Home" | No | 1.9 MB |

Things most sites share:

- WordPress is the default: 7 confirmed of 11, plus one likely.
- Everyone needs a ticket, volunteers included. Five sites say it in bold.
- A pay-more tier funds a pay-less tier on Burning Man, AfrikaBurn, Nowhere, Apogaea and Element 11.
- Volunteering earns ticket access, not a free ticket, on Apogaea, Lakes of Fire, Kiwiburn and Element 11 (Element 11's top rung is the one free ticket seen).
- Volunteeripate (2 sites), Quicket (2) and Humanitix (2) are the outside ticket tools seen. Three sites run their own.
- Mobile nav collapses on 8 of 11 home pages.
- Countdowns appear on 5 of 11.
- Weak spots repeat too: stale dates, empty embeds, link-list pages, heavy images, popups on load.

### The 10 strongest patterns, ranked

1. **Task-first home page.** The first screen is a menu of jobs: buy a ticket, register a project, volunteer, newsletter. Sources: AfrikaBurn's six hero tiles, https://www.afrikaburn.org/ . Blazing Swan's five buttons, https://blazingswan.com.au/ . Kiwiburn's utility row, https://kiwiburn.com/ .
2. **A price ladder where paying more funds paying less, explained in one line per tier.** Sources: Burning Man's tier table, https://burningman.org/black-rock-city/ticketing-information/ . Nowhere's "Voluntary Inflated Price", https://www.goingnowhere.org/event/tickets/ . AfrikaBurn's New Horizon and three access levels, https://tickets.afrikaburn.org/ . Element 11's FOMO ticket, https://www.element11.org/attendance/tickets/ .
3. **Volunteer hours convert to ticket access, with the numbers published.** Sources: Element 11's hours ladder, https://www.element11.org/attendance/tickets/ . Lakes of Fire's 8 and 16 hour rule, https://lakesoffire.org/departments/ticketing/volunteer-ticket-program/ . Apogaea's guaranteed ticket rules, https://apogaea.com/tickets/ . Kiwiburn's reserve tickets, https://kiwiburn.com/the-event/getting-ready/tickets/ .
4. **One ticket page that shows every sale with a status and a date.** Sources: Burning Man's sale cards, https://burningman.org/black-rock-city/ticketing-information/ . Apogaea's tier list with "SOLD OUT!" and on-sale dates, https://apogaea.com/tickets/ .
5. **A numbered "how to get a ticket" path tied to one profile.** Source: Kiwiburn's four steps and Burner Profile, https://kiwiburn.com/the-event/getting-ready/tickets/ . Related: AfrikaBurn's "which ticket" flowcharts, https://tickets.afrikaburn.org/ .
6. **A survival guide people can finish.** Three good shapes: Flipside's "if you only read one page" rules box on top of a long page, https://www.burningflipside.com/event/survival-guide . Blazing Swan's chapters with a progress meter, https://blazingswan.com.au/survival-guide . Kiwiburn's journey order (before, arriving, during, leaving) with printable camp posters, https://kiwiburn.com/the-event/getting-ready/survival-guide/ .
7. **Official resale with a queue, face value only.** Sources: Burning Man STEP, https://burningman.org/black-rock-city/ticketing-information/ . Kiwiburn STEP queue, https://kiwiburn.com/the-event/getting-ready/tickets/ . AfrikaBurn's Quicket resale with reissued barcodes, https://tickets.afrikaburn.org/ . Flipside's verifiable short codes, https://www.burningflipside.com/event/tickets .
8. **Principles as a designed object, not a text page.** Sources: Midburn's ten icons, https://www.midburn.org/en . Kiwiburn's slider, https://kiwiburn.com/ . AfrikaBurn's home block on the 11th principle, https://www.afrikaburn.org/ .
9. **Show where the money goes.** Sources: Lakes of Fire's stat band (2,500 tickets, $75,000 art funding, $4,000 school arts), https://lakesoffire.org/ . Blazing Swan's "What your ticket includes" list, https://blazingswan.com.au/tickets-and-registration . Nowhere's "Why is my ticket so expensive?", https://www.goingnowhere.org/event/tickets/ . Transformus's Transparency menu, https://transformus-burn.com/ .
10. **Emotional safety and consent as first-class content.** Sources: Nowhere's Emotional Survival Guide and consent block, https://www.goingnowhere.org/event/survival-guides/ . Nowhere's home page Consent card, https://www.goingnowhere.org/ . Midburn's harassment procedure in the footer, https://www.midburn.org/en . Blazing Swan's Consent lesson and Consent Crew, https://blazingswan.com.au/survival-guide .

Also worth a look, just outside the top ten:

- Theme art as the hero (Kiwiburn, Apogaea), with photo and artist credits on every image (AfrikaBurn, Kiwiburn, Flipside).
- Named, funny grant programs with the open round on the home page (Apogaea, Element 11).
- A status bar that changes with the ticket state and offers a next step (Blazing Swan).
- A dated "what's on" list that keeps the site alive off-season (Burning Man).
- An archive of past themes, art and camps (Blazing Swan, Apogaea).
