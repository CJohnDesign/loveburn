# Love Burn | open questions and assumptions

Card LB-1, 2026-12-07. Everything research could not answer, and what the build assumed instead. Nothing here was asked of the org. Questions 1 to 8 are for Chris and repeat the list in [research/SUMMARY.md](research/SUMMARY.md) with the default the build took.

## For Chris

| # | Question | Built on this assumption |
|---|---|---|
| 1 | Ticketing: keep TicketSpice and link out, or mock a native checkout? | Keep TicketSpice. Every button goes to an internal `/tickets` page, and only that page links out |
| 2 | OK to seed art and camp directories from their public Airtable views as labeled sample data? | Not done yet. LB-1 shows no directory data. LB-2 needs the answer |
| 3 | Lead with real photos and type, use their logo, skip the 2027 posters? | Yes. No poster is shown. Their logo marks and wordmark are used untouched |
| 4 | Do you have your own Love Burn photos, or a photographer to ask later? | Only the 20 public photos are used, each marked "credit pending" |
| 5 | Burning Man wording | "Love Burn is an independent, volunteer-run interactive art event. It is not affiliated with Burning Man Project. Inspired by the 10 Principles." In the footer of every page |
| 6 | Which app-side piece matters most for the pitch? | `yea.config.json` puts requests and applications on, and shows Shifts, Art grants and Newsletters as previews |
| 7 | Stay neutral on the 2024 split, ownership and price complaints? | Yes. The site states the status in one line and nothing more |
| 8 | Who sees this first? | Unknown. The walkthrough (LB-4) is written for the producers |

## Facts the site needs and research did not find

Each one shows a neutral line on the site, or is left off. None is guessed.

| # | Unknown | Where it would show | What the site does now |
|---|---|---|---|
| 9 | Burn nights (effigy, temple) and the daily schedule for 2027 | Home key dates, `/schedule` | "Burn nights and the full schedule are not published yet." |
| 10 | The 2027 check-in address. Their guide says "Pending a new update, Check In area: Arthur Lamb Road" | `/getting-there` | Home names the park only, no street address |
| 11 | Gate hours after Thursday 10 AM | `/schedule`, `/guide` | Only the opening time is shown |
| 12 | The last day to transfer a ticket. Source says "up to 7 days before the event" with no date | Home key dates, `/tickets` | Left off the date list rather than computing a date |
| 13 | Whether the $560.25 round has an end date or a cap | Home, `/tickets` | Shown as "on sale now", read December 7, 2026 |
| 14 | What a 13-year-old pays (the form says under 13 and 14 to 17) | `/kids` | Not on Home |
| 15 | 2027 parking, shuttle and rideshare plan. The shuttle map is "coming soon" | `/getting-there` | Not on Home |
| 16 | An official attendance figure. The handbook says "7,000 people"; outside sources say up to 8,000 | Home, `/about` | No attendance number is shown |
| 17 | The 2025 and 2026 financial reports. Their links open the 2023 and 2024 files | Home numbers, `/finances` | The newest figure used is from the 2024 report, and says so |
| 18 | Which grant counts are right. Two of their pages disagree for 2025 and 2026, and 2027 says both "277+ offered" and "229+ granted" | `/art-grants` | Home uses only the two figures that do not conflict: 429+ proposals for 2027, and 1,000 projects granted out of more than 1,584 proposals |
| 19 | Photographer credit for nearly every photo | Every photo | "Credit pending" on each. Needed before any public use |
| 20 | Permission to use the logo and photos. Their logo page allows community use "on gifts and art projects only" | Whole site | Used for this private concept only. Stated in the footer |
| 21 | Whether volunteer shifts are open to everyone today. SignUp.com showed live fill counts on December 7 | Home job list | "Open", with "You need a ticket first" |
| 22 | The low income ticket window for 2027. Source says registration runs "from August to October" | `/tickets/low-income` | Not on Home |
| 23 | Accessibility details beyond "mobility scooters and wheelchairs are welcome" and the handbook's Accessibility Team | `/accessibility` | Page is planned, empty until sourced |
| 24 | The 2027 map | `/map` | Page is planned. Their site says "COMING SOON" |

## Assumptions in the YEA config

| # | Assumption | Why |
|---|---|---|
| 25 | Role mapping: producers are Owner, department leads Admin, standing crew Staff, camp organizers and artists Contractor, ticket holders Customer | From the handbook's department list. The org's real permission lines are unknown |
| 26 | Requests stages: New, Answered, Waiting on them, Done. Application stages: Submitted, In review, Offered, Accepted, Placed, Declined, Withdrawn | Inferred from their pages ("Offer Notice", placement). Their Airtable stages are not public |
| 27 | Volunteer shifts stay on SignUp.com until the Shifts preview is proven | YEA lists volunteer scheduling as not proven yet |
| 28 | Donations stay on PayPal, tickets on TicketSpice | Payment rails are kept, per YEA |
| 29 | The org is a for-profit Florida corporation, so the nonprofit playbook's tax-status and EIN blocks are left out | research/event.md, part 2, section 2 |
| 30 | What they pay for each tool is unknown except two lines in the 2024 report | docs/interview.md, question 6 |

## Decisions made in LB-1 that Chris may want to change

- **Hero line:** "You are part of the show." It is the second half of their own poster line for 2027.
- **Hero photo:** fireworks over the bay with two people in hats. It is the only public photo that shows the water.
- **Display face:** Bricolage Grotesque, condensed and heavy. The Western wordmark stays as their logo in the footer and is not imitated in type.
- **Planned pages:** every page in the sitemap that is not built yet shows a "next up" state instead of a 404.
- **Phone nav:** a bottom dock with Menu and Get tickets.

## Added in LB-2 (every public page), 2026-12-07

Card LB-2 built all 39 inner pages from `content/pages/`. The copy was rewritten from Love Burn's own page text, saved in [research/pages/](research/pages/). Each row below is a gap or a conflict found while writing. The page shows a "Not published yet" line or both values, never a guess.

### Conflicts between their own pages

| # | Conflict | Where it shows | What the site does |
|---|---|---|---|
| 31 | Parking price rise: the ticket questions page says Wednesday, January 6, 2027 at 1 PM Eastern. The ticket store says January 1 | `/vehicles`, `/schedule`, `/faq`, Home key dates | Both dates stated, with "buy before January 1 to be safe". Home still lists January 6 |
| 32 | Child tickets: `/links` says "(closed)" while the request form is live with prices | `/kids` | Shown as open, conflict stated |
| 33 | Pumpouts: the store says "opening soon" while the pumpout page lists slots at $89.52 | `/vehicles` | Prices shown, conflict noted |
| 34 | RV sizes leave gaps: "under 24", "25 to 39", "longer than 40" feet | `/vehicles` | Their wording kept as printed |
| 35 | ESD medical volunteer form is "Coming Soon" in one place and linked in another | `/volunteer` | Linked, with a note |
| 36 | Art grant counts also differ for 2023 (149 vs 149+). See 18 | `/art-grants`, `/finances` | Table shows both pages' values |
| 37 | 2018 dates: January 26 to 28 in one press piece, January 25 to 28 in another | `/history` | Both stated |
| 38 | Starlog 9 opens the same link as Starlog 8 | `/news` | Starlog 9 listed without a link |
| 39 | Gate hours on `/consent` and `/contact` are from 2022 and 2023, with an old GPS address (Miami Seaquarium) and old parking (Miami Marine Stadium) | `/schedule`, `/getting-there` | Left out. `/schedule` shows the 2023 celebration pattern in a table labeled as 2023 only |

### Facts the pages need and their site does not give

| # | Unknown | Where it would show |
|---|---|---|
| 40 | Whether the low income form is still read after October, the price, and what proof is asked | `/tickets/low-income` |
| 41 | Whether RV requests after November 30 are still read | `/vehicles` |
| 42 | The waiver text. `/waiver` on their site redirects to a PDF we did not copy | `/waiver` |
| 43 | The SOPP. It sits behind a Google login and was not read | `/sopp` |
| 44 | The fire rules: fuel, gear, distances, sign-off | `/fire` |
| 45 | The 2027 sound policy and what Small, mid-size and Large mean. The only policy in print is labeled 2026 | `/sound`, `/volunteer/handbook` |
| 46 | Accessibility detail: where the Mobility Check-in Station is, how shuttle flags work, accessible camping, toilets, surfaces, service animal paperwork and fee, a named contact | `/accessibility` |
| 47 | Where Rangers, the COC station, Sanctuary, the Consent team and medical sit in 2027, and what happens to a report after it is filed | `/consent`, `/report` |
| 48 | How decisions get made, and when the Update Meetings are held | `/about`, `/finances` |
| 49 | What FAPS, FAST, PROBE, HOT and PA stand for | `/about`, `/volunteer` |
| 50 | When art proposals and camp registration open for 2028 | `/participate`, `/art-grants`, `/camps/organize` |
| 51 | The 2027 date for camps to be off site, and camp check-out steps | `/camps/organize`, `/leave-no-trace` |
| 52 | Whether 2027 listings are live in the Dust app | `/workshops` |
| 53 | Whether zone numbers carry over to 2027 (clothing optional 5 to 8, Quartermaster in Zone 4) | `/map`, `/guide` |
| 54 | 2017 event dates | `/history` |
| 55 | Whether donations are tax deductible | `/donate` |
| 56 | Reply hours for every address except tickets@ | `/contact` |
| 57 | A real privacy policy. Theirs is a 2021 app template | `/privacy` |
| 58 | No newsletter since the 2024 Starlogs | `/news` |

### Decisions made in LB-2 that Chris may want to change

- **Forms send nothing.** Report, Contact, Feedback and the news sign-up validate, show a pending state, then say "Nothing was sent" and point to Love Burn's real route. A real inbox waits for the YEA requests module.
- **Art and camp directories hold no data** (question 2 is still open). Both pages link out to the official Airtable listings.
- **Links out.** Only `/tickets` links to the ticket store. Request forms (child ticket, RV pass, DMV, shifts, low income) link to the official pages.
- **Three volunteer photos were dropped.** They are promo cards with text baked into the image.
- **No attendance figure and no people's names** beyond Prosperity, Quantum Glen and Jack Trash, who sign or are named on Love Burn's own pages.
- **The 2024 change of status is two dated facts** on `/about` and `/history` (official from 2015, not affiliated since October 2024), with no commentary.

## Added in LB-3 (the app behind the site), 2026-12-07

### For Chris

| # | Question | What I built on |
|---|---|---|
| 59 | **The agent chat is built and switched off.** No model key exists for this project on this Mac: the fleet runs on the Claude Max login, which is not an API key, and no `ANTHROPIC_API_KEY` is in the urza env. | The panel, the round button, Cmd/Ctrl+J, Esc, pick mode, chips and page context are in. `/api/chat` answers "off" and calls nothing. Set `ANTHROPIC_API_KEY` on the Vercel project and it turns on, read-only, with no tools. That keyed path has never run, so treat it as untested. Writing through the agent (tools, approvals, Undo) is not built. |
| 60 | **Sign-in has no mail sender, on purpose.** A link asked for on `/admin/login` is written to the Vercel log only. | Get a link with `node scripts/admin-link.mjs <email>`. Before the org ever uses this, it needs a sender (SendGrid in the config) and Chris's yes. |
| 61 | **The public forms are live and save real submissions** from anyone who finds the preview URL. Each form says it does not reach Love Burn. | Rate limited per network, a hidden field for bots, noindex. If Chris would rather they save nothing until the org sees it, set the forms back to the "Nothing was sent" state. |
| 62 | **Form questions are this concept's own.** Love Burn's real volunteer, camp and art forms sit on other services and were not copied. | Short forms a lead could work from. The real questions come from each department. |
| 63 | **Art grants are closed for 2027** on the official site. | The concept form says so in its first line and stays open as a demo of the next round. |
| 64 | **Which departments get a login.** | Seven lead roles seeded from departments that own a form or an address on their site (Art, Placement & Gate, Volunteer HQ, Ticketing, DMV) plus Rangers and Consent. The other handbook departments are in the department list but have no role yet. |

### Not built in LB-3

- **Settings, Inbox, Views, Goals and Board** are enabled in `yea.config.json` and have no screen yet. The nav lists only what works.
- **Site is a register, not an editor.** It tracks each page's owner, status and a note. The words still live in `content/pages/`.
- **Department roles trim by module and verb, not by record.** An art lead can read theme camp applications too. "Only my department" is a filter on Requests, not a wall.
- **Multi-step forms, resume links and file uploads** from the intake spec. Every form is one step.
- **Undo in the Log.** The log records before and after for every write. The Undo button is not built.
- **Report and feedback forms** on the public site still send nothing. A conduct report needs its own private path, decided with the org.
- **My burn** has a home and an account block. A burner record is linked to a login by matching email, and only a seeded demo burner can sign in.
- **The change log keeps test rows.** The e2e script deletes its ZZTEST records, and the log keeps the fact that they existed, because nothing can delete from the log.
