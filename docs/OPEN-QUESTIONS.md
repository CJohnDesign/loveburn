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
