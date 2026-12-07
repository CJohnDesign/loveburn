# YEA interview | answered from research, not by the org

Card LB-1, 2026-12-07. The YEA README (section 1) says to interview the owner. Nobody at Love Burn was asked anything: this is unsolicited concept work (docs/BRIEF.md). Each answer below comes from public research in `docs/research/`, and every gap is an assumption listed in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md). Built from YEA commit `e2a3f4c` (`yea.lock.json`), starting from `playbooks/nonprofit.md`.

## 1. What do you do?
We run Love Burn, a four-day participatory arts event on Virginia Key in Miami, built and staffed by volunteers. (https://theloveburn.com/)

## 2. What industry are you in?
Their words: an "Interactive Art Community Event". Not a festival. (site header, https://theloveburn.com/)

## 3. Tell me about the business in two sentences.
About 7,000 people buy a ticket in timed rounds, bring everything they need, and each give at least 4 hours; ticket money pays for art grants, the venue, permits, power and safety. A good year is a sold-out event, a few hundred funded art projects, full volunteer shifts and a clean beach afterward. (LB27 Volunteer Handbook; https://theloveburn.com/fulldisclosure; research/event.md)

## 4. What is your website URL?
https://theloveburn.com (loveburn.org redirects to it). Read in full: research/current-site.md. Voice, colors and logo pulled from it: docs/DESIGN.md.

## 5. Who will use the app?
| People | What they do | YEA type | Label |
|---|---|---|---|
| The producers and the founder | Own the event and the money | Owner | Producers |
| Department leads (about 30 departments in the handbook: Art, Placement, Gate, Rangers, Volunteer HQ, Ticketing and more) | Run a department, answer its inbox, approve its applications | Admin | Department leads |
| Shift volunteers with a standing role | Work a queue: answer questions, check people in | Staff | Crew |
| Theme camp organizers and funded artists | See and update only their own camp or project | Contractor | Camp organizers and artists |
| Ticket holders | See their own shifts, requests and forms | Customer | Burners |
| The agent | Acts as whoever opened the chat. Never approves, never sends | Agent | Agent |

Names are not copied into this repo (research/event.md lists where the org publishes them).

## 6. What do you pay for today?
Seen in use on the public site. Costs are not public except two lines in the 2024 report: "Website & Apps" $7,909.05 and "Ticketing" $99,777.03.

| Tool | Used for | YEA module | Plan |
|---|---|---|---|
| GoHighLevel | The website | Site | Replace |
| Airtable | Art and camp directories, proposals, child, RV and low income requests, feedback, the leads chart | Pipeline (Applications), Leads (Requests), People, Site directories | Replace, after an export the org would have to give |
| Google Forms | Flame effects, fire circle, fire perimeter, medical volunteers | Intake | Replace |
| SignUp.com | Volunteer shifts | Jobs (Shifts) | Preview first. YEA marks volunteer scheduling "not proven yet" |
| Google Drive and Google Sites | Handbook PDF, SOPP, MOOP map check-out | Site pages | Replace |
| Google My Maps | Site maps | Site | Replace with a page; keep the map file |
| TicketSpice | Ticket sales, transfers, parking and RV passes | none | **Keep.** Payments rail. Link out |
| PayPal | Donations | none | **Keep.** Giving rail. Link out |
| Dust app | Camps, events and maps on site | none | Keep. Link out |
| Facebook, Instagram, YouTube, WhatsApp, Discord | Community | none | Keep |

## Follow-up: what is the job nobody has time for?
Keeping facts true. On the day of research the ticket page hero still sold an Early Bird price that had ended, the art page gave last year's dates, and two pages disagreed on grant counts (research/current-site.md, "Broken or stale"). So the agent's first job: when a date, price or round changes in one place, find every page that repeats it and queue the fix for a lead's yes. The concept already takes the first step: every fact on the site is read from one file, `lib/facts.ts`.

## The nav this produces
Shown as a list, as the README asks. Config: `yea.config.json`.

- Home
- Inbox
- **People:** Requests, Burners, Applications
- **Know:** Views, Goals
- **Run:** Leads and crew, Agents, Board, Log, Settings
- Customer side: Site, Forms, My burn (portal)

Growth modes: **Site and requests** (today's build), **Run the burn** (adds Shifts, Art grants and Newsletters as previews), **Everything** (adds Approved words, Photos and graphics, Waivers and Search as previews). Industry modules: Jobs as "Shifts" and Programs as "Art grants", two at most, as the spec allows.

## Stack
The YEA default: Next.js App Router on Vercel, TypeScript. No database in LB-1 (the home page and the planned pages are static). LB-3 adds Postgres on Neon under the brief's limits, magic-link sign-in, and SendGrid, with nothing sending in the concept. Tickets stay on TicketSpice and donations on PayPal: YEA never touches a card.

## Not done from section 0 of the README
Accounts in the business's own name. This concept runs on Chris's GitHub and Vercel accounts because the org has not been approached. It moves to theirs if they ever take it.
