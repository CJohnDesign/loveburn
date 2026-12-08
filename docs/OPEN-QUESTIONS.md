# Love Burn | open questions

Cleaned in LB-4, updated in LB-5, 2026-12-07. One numbered list, each with what the site does now and what I recommend. Numbers keep their meaning across cards.

Nothing here was asked of the org. Nobody at Love Burn has been contacted.

## Needed to go live

Nothing from this list. Since LB-5 the site is a drop-in replacement for theloveburn.com as it stands: same facts, forms, links and files, no new facts and no decisions from the org. The switch needs three things from them (a yes, ten minutes in GoDaddy, leaving GoHighLevel as is). They are in [GO-LIVE.md](GO-LIVE.md). Proof of parity: [PARITY.md](PARITY.md).

## Not needed to go live

Everything below is for later, or is already closed. The public site no longer mentions any of these gaps: where their site is silent, ours is silent.

**Closed or changed by LB-5:**

- **2 (directories):** the art, camp, workshop and leads directories are their own public Airtable views, embedded on `/art`, `/camps`, `/workshops`, `/about` and `/volunteer`, the same ones their pages show.
- **9, 11, 15 (schedule, gate hours, shuttle):** Love Burn published 2027 check-in, placement, shuttle and gate hours on 2026-12-07 (`/gatehours`). They are on `/schedule`. Burn nights are still unannounced on their site, so ours does not mention them.
- **61, 62, 63 (our forms):** no public page links to `/start`, `/my` or the admin. Every public action goes where theirs goes today. With `SITE_LIVE=1` the demo forms and their save endpoint answer "not found". On the preview they still work by direct address, for the admin demo.
- **72 (copy cut):** done on all 39 inner pages.
- **Old paths:** all 66 redirect now, on the preview too.
- **Section B and E gaps:** the "Not published yet" notes are gone from the site. The questions stay here for a later version.
- **Still for Chris before anyone sees it:** 8 (who sees it first). 20 (logo and photos) answers itself if the org adopts the site.

## A. Decisions for Chris

1. **Ticketing: keep TicketSpice, or mock a native checkout?**
   Now: TicketSpice stays. Every button goes to `/tickets`, and only that page links out.
   Recommend: keep it. A burn does not need to own checkout, and a mock would be a promise we cannot keep.

2. **Seed the art and camp directories from their public Airtable views?**
   Now: `/art` and `/camps` hold no directory data and link out to their listings.
   Recommend: yes, as labeled sample data, before anyone at the org sees it. The directories are the pages their current site does worst, and empty ones undersell the concept.

3. **Use the 2027 posters?**
   Now: changed in LB-2b. The SHOWTIME! poster leads Home, with the words rebuilt as real text over the art. Poster and theme art also show on Tickets, Art grants and History.
   Recommend: keep. It is what makes the concept read as theirs.

4. **Do you have your own Love Burn photos, or a photographer to ask?**
   Now: 249 of their public images are saved and tagged. About 60 are placed. Most photos say "credit pending".
   Recommend: add your own before showing it. Ten good crowd and art photos with known credit would replace the weakest ones.

5. **Burning Man wording.**
   Now: "Love Burn is an independent, volunteer-run interactive art event. It is not affiliated with Burning Man Project. Inspired by the 10 Principles." In the footer of every page.
   Recommend: keep. It matches their own current wording.

6. **Which app piece matters most for the pitch?**
   Now: requests and applications are live. Shifts, Art grants and Newsletters are previews in the config.
   Recommend: lead with volunteer and camp intake. It replaces the most third-party forms.

7. **Stay neutral on the 2024 split, ownership and price complaints?**
   Now: two dated facts on `/about` and `/history`, no comment.
   Recommend: keep neutral.

8. **Who sees this first?**
   Now: unknown. The walkthrough is written for Chris, with the producers in mind.
   Recommend: one producer you know, in person or on a call, before any link is sent around.

59. **The agent chat is built and switched off.** No model key exists for this project.
   Now: the panel, the Ask button and the shortcuts are in. `/api/chat` answers "off" and calls nothing. The keyed path has never run.
   Recommend: leave it off for the first showing. If you want it on, add `ANTHROPIC_API_KEY` to the Vercel project and I test it before anyone sees it. That is spend, so it needs your yes.

60. **Sign-in has no mail sender.**
   Now: a link asked for on `/admin/login` goes to the Vercel log only. `node scripts/admin-link.mjs` prints one.
   Recommend: keep until the org is involved. A sender is outbound mail and needs your yes.

61. **The public forms save real submissions** from anyone with the preview URL.
   Now: rate limited, a hidden bot field, noindex, and each form says it does not reach Love Burn.
   Recommend: keep them live while only you have the link, so the admin demo shows real flow. Switch them to "Nothing was sent" before the link goes to more than a few people.

62. **Form questions are this concept's own.**
   Now: short forms. Their real volunteer, camp and art forms were not copied.
   Recommend: keep. The real questions come from each department lead.

63. **Art grants and theme camp registration are closed for 2027.**
   Now: both concept forms say so in the first line and stay open as a demo of the next round. (The theme camp note was added in LB-4.)
   Recommend: keep.

64. **Which departments get a login.**
   Now: seven lead roles seeded (Art, Placement and Gate, Volunteer HQ, Ticketing, DMV, Rangers, Consent).
   Recommend: keep until the org names its own.

## B. Facts research did not find

Each shows a neutral line on the site, or is left off. None is guessed. One recommendation covers 9 to 24 unless a line says otherwise: **bring this list to the org at the first conversation. Do not fill any of it from memory.**

9. **Burn nights and the daily schedule for 2027.** Now: "Burn nights and the full schedule are not published yet." Recommend: ask the org.
10. **The 2027 check-in address.** Their guide says "Pending a new update, Check In area: Arthur Lamb Road". Now: the park is named, no street address. Recommend: ask the org.
11. **Gate hours after Thursday 10 AM.** Now: only the opening time. Recommend: ask the org.
12. **Last day to transfer a ticket.** Source says "up to 7 days before the event". Now: left off the date list. Recommend: ask the org for the date instead of computing one.
13. **Whether the $560.25 round has an end date or a cap.** Now: "on sale now", read December 7, 2026. Recommend: re-read their store the day before any showing.
14. **What a 13-year-old pays.** The form says under 13 and 14 to 17. Now: not on Home. Recommend: ask the org. It is a real gap on their form.
15. **2027 parking, shuttle and rideshare plan.** Now: not on Home. Recommend: ask the org.
16. **An official attendance figure.** Handbook says 7,000, outside sources up to 8,000. Now: no number shown. Recommend: keep it off.
17. **The 2025 and 2026 financial reports.** Their links open the 2023 and 2024 files. Now: newest figure is from 2024 and says so. Recommend: tell the org their links are stale.
18. **Which grant counts are right.** Two of their pages disagree. Now: only the figures that do not conflict. Recommend: ask the Art lead.
19. **Photographer credit for most photos.** Now: "credit pending". Recommend: required before any public use. See 4 and 69.
20. **Permission to use the logo and photos.** Their logo page allows community use "on gifts and art projects only". Now: private concept only, stated in the footer. Recommend: ask for permission in the same conversation where you show it.
21. **Whether volunteer shifts are open to everyone today.** Now: "Open", with "You need a ticket first". Recommend: ask Volunteer HQ.
22. **The low income ticket window for 2027.** Now: their "August to October" wording. Recommend: ask the org.
23. **Accessibility detail** beyond "mobility scooters and wheelchairs are welcome". Now: the page says what is known and lists what is not. Recommend: ask the Accessibility Team. See 46.
24. **The 2027 map.** Their site says "COMING SOON". Now: `/map` shows five of their past maps and the aerial. Recommend: swap in the 2027 map when they publish it.

## C. Assumptions in the YEA config

25. **Role mapping:** producers Owner, department leads Admin, standing crew Staff, camp organizers and artists Contractor, ticket holders Customer. Recommend: keep until the org says otherwise.
26. **Stages.** Requests: New, Answered, Waiting on them, Done. Applications: Submitted, In review, Offered, Accepted, Placed, Declined, Withdrawn. Recommend: keep. They are easy to rename.
27. **Volunteer shifts stay on SignUp.com.** Recommend: keep. YEA has not proven shift scheduling yet.
28. **Donations stay on PayPal, tickets on TicketSpice.** Recommend: keep.
29. **The org is a for-profit Florida corporation,** so the nonprofit tax blocks are left out. Recommend: keep, and see 55.
30. **What they pay for each tool is unknown** except two lines in the 2024 report. Recommend: ask. A cost comparison is the strongest argument for the app side.

## D. Conflicts between their own pages

The site shows both values or the safer one. Recommend for all of 31 to 39: **hand the org this list. Each one is a small fix on their live site today, whatever they decide about a redesign.**

31. **Parking price rise:** January 6, 2027 at 1 PM on one page, January 1 on the store. Now: both, with "buy before January 1 to be safe".
32. **Child tickets:** `/links` says "(closed)", the request form is live with prices. Now: shown as open, conflict stated.
33. **Pumpouts:** the store says "opening soon", the pumpout page lists slots at $89.52. Now: prices shown, conflict noted.
34. **RV sizes leave gaps:** "under 24", "25 to 39", "longer than 40" feet. Now: their wording as printed.
35. **ESD medical volunteer form:** "Coming Soon" in one place, linked in another. Now: linked, with a note.
36. **Art grant counts for 2023:** 149 on one page, 149+ on another. Now: both.
37. **2018 dates:** January 26 to 28 in one press piece, January 25 to 28 in another. Now: both.
38. **Starlog 9 opens the same link as Starlog 8.** Now: listed without a link.
39. **Gate hours on `/consent` and `/contact` are from 2022 and 2023,** with an old address and old parking. Now: left out.

## E. More facts their site does not give

Recommend for 40 to 58: **ask the org, same list as section B. The site says "not published yet" until then.**

40. Whether the low income form is still read after October, the price, and what proof is asked. (`/tickets/low-income`)
41. Whether RV requests after November 30 are still read. (`/vehicles`)
42. The waiver text. Their `/waiver` redirects to a PDF we did not copy. (`/waiver`)
43. The SOPP. It sits behind a Google login and was not read. (`/sopp`)
44. The fire rules: fuel, gear, distances, sign-off. (`/fire`)
45. The 2027 sound policy, what Small, mid-size and Large mean, and what each warning asks of a camp. The only policy in print is labeled 2026. (`/sound`)
46. Accessibility detail: where the Mobility Check-in Station is, shuttle flags, accessible camping, toilets, surfaces, service animal paperwork, a named contact. (`/accessibility`)
47. Where Rangers, the COC station, Sanctuary, the Consent team and medical sit in 2027, and what happens to a report after it is filed. (`/consent`, `/report`)
48. How decisions get made, and when the Update Meetings are held. (`/about`, `/finances`)
49. What FAPS, FAST, PROBE, HOT and PA stand for. Now: FAPS, FAST and PROBE Explorers are listed under "Also in the directory" and not filed under a group. (`/about`, `/volunteer`)
50. When art proposals and camp registration open for 2028. (`/participate`, `/art-grants`, `/camps/organize`)
51. The 2027 date for camps to be off site, and camp check-out steps. (`/camps/organize`, `/leave-no-trace`)
52. Whether 2027 listings are live in the Dust app. (`/workshops`)
53. Whether zone numbers carry over to 2027. (`/map`, `/guide`)
54. 2017 event dates. (`/history`)
55. Whether donations are tax deductible. (`/donate`)
56. Reply hours for every address except tickets@. (`/contact`)
57. A real privacy policy. Theirs is a 2021 app template. Recommend: the org writes one before any launch. (`/privacy`)
58. No newsletter since the 2024 Starlogs. (`/news`)

## F. Found in LB-2b, LB-2c and LB-4

65. **64 of their 249 images look machine-made.** That is my read, their site does not say. Now: their theme art is shown as their published art, and no machine-made image is captioned as a photo of the event. Recommend: keep, and ask which are which before any public use.
66. **The Home hero is slightly soft on large desktop screens.** The art comes from a 1122 px poster. Recommend: ask the org for the print file.
67. **The 249 originals (306 MB) are on this Mac only,** in `public/legacy/site`, not in git. The index, web sizes and contact sheets are committed. Recommend: fine for a concept. If the work goes on, move them to storage.
68. **Two of their own links are dead today,** and the concept routes around both. Starlogs 5 to 8 on their newsletters page return 502 (the same letters load from another host, which the concept links). The Rangers' report site, tickets.loveburnrangers.org, does not resolve (the concept links their feedback form and says so). Recommend: tell the org. Both are quick fixes.
69. **Six names appear in photo captions:** Eddy Bullock, Chris Pelletier, Stacey McGuyver, Chris Gibbs, Beth Salaman and Mike Ceragioli. They come from captions baked into Love Burn's own images, not from page text. Recommend: confirm spelling with the org before any public use.
70. **The 2023 theme is spelled two ways.** Their own theme art says "Carnavale: Masquerade of Fools". The Burning Man page says "Carnevale". Now: the site uses their art's spelling. Recommend: keep.
71. **Not pulled:** the Airtable art directory on `/artists`, and their YouTube channel beyond the one embedded video. Recommend: pull the directory if you say yes to 2.
72. **31 inner pages keep their LB-2 words.** Only Home and seven inner pages had the copy cut by hand in LB-2b. The rest took the new layout, with detail folded. Recommend: cut the next five by hand before showing: `/participate`, `/art`, `/art-grants`, `/kids`, `/faq`.

## G. Built on purpose a certain way

No question here, only choices you may want to change.

- **Look:** black night ground, gold Rye lettering, Lobster for one script line per band, Besley for text. Their poster and photos full bleed. Rule: [DESIGN.md](DESIGN.md).
- **Hero line:** "You are not the audience. You are part of the show." It is their own 2027 poster line.
- **Links out:** only `/tickets` links to the ticket store. Request forms (child ticket, RV pass, DMV, shifts, low income) link to their official pages.
- **Names:** Prosperity, Quantum Glen and Jack Trash, who sign or are named on their pages, plus the six in 69.
- **No attendance figure** anywhere.
- **Phone nav:** a bottom dock with Menu and Get tickets.
- **Research links** in "Where this comes from" are named, not linked, because the repo is private.

## H. Not built

- **Settings, Inbox, Views, Goals and Board** are on in `yea.config.json` and have no screen. The nav lists only what works.
- **Site is a register, not an editor.** It tracks each page's owner, status and a note. The words live in `content/pages/`.
- **Department roles trim by module, not by record.** An art lead can read theme camp applications too.
- **Multi-step forms, resume links and file uploads.** Every form is one step.
- **Undo in the Log.** The log records before and after for every write. The button is not built.
- **Report and feedback forms** on the public site send nothing. A conduct report needs its own private path, decided with the org.
- **My burn** has a home and an account block. Only a seeded demo burner can sign in.
- **The change log keeps test rows.** Nothing can delete from the log, by design.
- **Old paths do not redirect yet.** [SITEMAP.md](SITEMAP.md) lists where each current URL would go. The redirects only matter on their domain.
