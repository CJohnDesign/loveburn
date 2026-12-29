# LB-R1 research summary

Read 2026-12-07. Detail and sources: [current-site.md](current-site.md), [event.md](event.md), [burns.md](burns.md), [festivals.md](festivals.md). Assets: `public/legacy/` with MANIFEST.md.

## The basics
- Live site: https://theloveburn.com (loveburn.org redirects there). Built on GoHighLevel. Tickets on TicketSpice at https://tickets.theloveburn.com/2027.
- Next event: February 11-14, 2027, Historic Virginia Key Beach Park, Miami. Theme "SHOWTIME!". About 7,000 to 8,000 people. Adult ticket today $560.25 with fees, before tax.
- Status: not a Burning Man regional. Their words: "Love Burn is no longer affiliated in any way with Burning Man Project as of 2024." It was official from 2015 to October 2024. Burning Man now calls it "an unofficial regional Burn".
- Run by The Love Burn, Inc., a Florida for-profit corporation (filed 2013), all-volunteer operations, financial reports published every year since 2014.

## Who the site serves
1. **First-timers** deciding whether to come. They need what it is, what it costs in total, what to bring, and that it is not a festival.
2. **Ticket buyers** in a timed round. They need today's price, the next date, and one path through tickets, parking, RV, kids.
3. **Theme camp organizers and artists.** They need deadlines, forms, status of their application, codes, placement, power and equipment rules.
4. **Volunteers.** Everyone owes 4 hours. They need departments, shifts, perks (20 hours discounted, 28 hours free next year).
5. **Returning burners** on site and on a phone: map, schedule, what is where, who to call.
6. **Outsiders checking trust:** the park, press, the wider burn community. They look for finances, conduct, leave no trace, who runs it.

## Top 10 problems of the current site
1. **Stale facts in the money path.** The ticket page hero says Early Bird ends December 1 at $499.95; the only ticket on sale is $560.25. Art page still says "February 5-8, 2026". Newsletters page was last updated 10/13/2025.
2. **No FAQ and no "new here" page.** Three menu items called FAQ go to the contact page. /faq and /about are 404.
3. **Menu labels lie.** "Workshop Registration" opens the theme essay, "Flame Effects Registration" opens a link list, "Animals" opens contact, "File A Report" opens the consent essay. Nine top items plus a second list of 22.
4. **The hero is a picture of text.** Headline, dates, place and the ticket button are pixels in a carousel image. Unreadable on a phone, invisible to search and screen readers.
5. **Content lives in other people's tools.** Art, camps and leads are Airtable iframes; shifts on SignUp.com; handbook a Drive PDF; required camp rules (SOPP) behind a Google login; maps on Google My Maps, which failed under load in 2024.
6. **Heavy.** Home is 12.1 MB, graphics page 16.8 MB, map 9.6 MB. Photos ship at up to 5,000px. People load this on a beach.
7. **Mobile is a long scroll with no handles.** Home 10,827px, survival guide 13,029px, no anchors or contents list. Map page scrolls sideways.
8. **Basic facts are hard to find.** Venue name and address, gate hours, total cost, how to get there, accessibility. Gate hours appear only on the ticket store.
9. **Visual noise and a trust problem.** Eight font families loaded, six in use, nav in default Times. Promo art that the community reads as AI-made: a 2026 Reddit thread, "the website ... it's loaded with AI art. At an arts festival?!". Real event photos are few and uncredited.
10. **Loose ends that cost trust.** Finance links for 2025 and 2026 open the 2023 and 2024 reports. Grant counts differ between pages. /ice redirects home. A stray completecoursecreator.com link and a "." link sit in every footer. The consent page still says "The national Burning Man community, of which we are a part". Empty sitemap.xml.

## 10 patterns to adopt
| # | Pattern | Source |
|---|---|---|
| 1 | Task-first home: the first screen is a short menu of jobs (get a ticket, bring art, start a camp, volunteer, I'm new) | AfrikaBurn https://www.afrikaburn.org/ , Blazing Swan https://blazingswan.com.au/ |
| 2 | One ticket page with every round as a card: status, price with fees, open date. A designed off-sale state between rounds | Burning Man https://burningman.org/black-rock-city/ticketing-information/ , Ultra https://ultramusicfestival.com/tickets , III Points https://www.iiipoints.com/tickets/ |
| 3 | A numbered "how to get a ticket" path that covers ticket, parking, RV, kids, low income in one place | Kiwiburn https://kiwiburn.com/the-event/getting-ready/tickets/ |
| 4 | Participate hub: one card and one button per way to take part, with open, closed and coming-soon states | Lightning in a Bottle https://www.libfestival.org/participate |
| 5 | Survival guide ordered by time (before you go, at the gate, inside, leaving) with a "read this if nothing else" box and YES/NO packing columns | III Points https://www.iiipoints.com/guide/ , Flipside https://www.burningflipside.com/event/survival-guide , Kiwiburn https://kiwiburn.com/ |
| 6 | Searchable, filterable card directory for art, theme camps and workshops, as real pages | Bonnaroo https://www.bonnaroo.com/beyond-the-music , III Points https://www.iiipoints.com/lineup/ |
| 7 | Volunteer hours ladder published as a table, on a volunteer page built as roles, rewards, sign up | Element 11 https://www.element11.org/attendance/tickets/ , Dekmantel https://dekmantelfestival.com/volunteers |
| 8 | Show where the money goes: stat band and "what your ticket pays for" | Lakes of Fire https://lakesoffire.org/ , Blazing Swan https://blazingswan.com.au/tickets-and-registration |
| 9 | Principles and consent as designed objects, not walls of text; consent in the footer of every page | Midburn https://www.midburn.org/en , Nowhere https://www.goingnowhere.org/ |
| 10 | A tight identity: two or three colors, one display face, real credited photos, small pages; ticket button always in the header | Dekmantel https://dekmantelfestival.com/ , AfrikaBurn (photo credits) https://www.afrikaburn.org/ |

## What Love Burn already has that most sites lack
A real voice ("NO VENDORS, NO ANIMALS, NO WHINERS"), finances published for every event since 2014, big numbers (429+ art proposals for 2027, 1,000+ projects funded, $1.4M art grant value in 2024), a yearly theme with its own art, and a skyline-on-the-bay setting nobody else has.

## Content gaps (must be written or sourced; nothing to copy)
- FAQ. First-timer page. Getting there: parking, shuttle, rideshare, airports. Accessibility page.
- A schedule: gate hours, burn nights, quiet hours, exodus.
- Sound policy, fire rules and leave no trace as pages (today: a PDF, a login-walled site, an unlinked site).
- 2027 map, 2027 camp and art lists as data (today: Airtable embeds; export needs the org).
- Photo credits for nearly every photo. More real photos of art and people.
- 2025 and 2026 financial reports (links broken).
- History page: themes by year are scattered; founding story only exists in press.
- One clear statement on the Burning Man split.

## Open questions for Chris
1. **Ticketing:** keep TicketSpice and link out (my default), or mock a native checkout in the concept?
2. **Directories:** the concept needs art and camp data. OK to seed from their public Airtable views as sample data, labeled as such? Nothing is asked of the org.
3. **Imagery:** the 2027 SHOWTIME graphics look machine-made and the community complains about that. Default: lead with real photos and type, use their logo, skip their posters. Agree?
4. **Photos:** only about 20 real event photos are public on the site, uncredited. Do you have your own Love Burn photos, or a photographer you can ask later?
5. **Burning Man wording:** default line is "independent, volunteer-run, not affiliated with Burning Man Project, inspired by the 10 Principles". OK?
6. **Scope of the YEA app side:** which matter most for the pitch: volunteer shifts, camp and art applications, ticket rounds, or the on-site guide?
7. **Sensitive material:** the 2024 split, ownership structure and price complaints are documented in event.md. Default: the concept site stays neutral and does not mention them. Agree?
8. **Who sees this first:** knowing the audience (Prosperity and Glen, the art director, the tech team) changes what the walkthrough should stress.
