# Love Burn website

The new Love Burn site. This page shows you how to put your own copy live on your own Vercel account, even if you have never written code. You will have Claude Code do almost all of it. You only click through a few sign-up pages in your browser.

- What it looks like today: https://loveburn.vercel.app
- One-page version of these steps: [docs/handoff/LoveBurn-put-it-live.pdf](docs/handoff/LoveBurn-put-it-live.pdf)
- Watch the whole flow first (under 2 minutes): https://loveburn.vercel.app/handoff/put-it-live.mp4

## Put it live yourself

About 30 to 45 minutes. Written for a Mac. Windows notes are marked **Windows**.

### 1. Make three accounts (browser)

1. **GitHub**, where the code lives: https://github.com/signup. Free.
2. **Vercel**, which hosts the site: https://vercel.com/signup. Pick **Continue with GitHub** so the two are linked.
   - Vercel asks Hobby or Pro. Pick **Hobby** (free) for this first copy. It is a private preview, so free is fine.
   - Before the real domain points at it, move to **Pro** ($20 a month). Vercel's terms allow Hobby for "personal or non-commercial use" only, and Hobby pauses the site for 30 days if it goes over its limits. See [What it costs](#what-it-costs).
   - Use an email the Love Burn team will always control (for example a shared web@ address), not a personal one, so the site never depends on one person.
   - Vercel lists no nonprofit discount (checked 2026-12-20). Asking their sales team costs nothing.
3. **Claude**, to run Claude Code: https://claude.ai. Claude Code needs a paid plan (Pro or Max).

### 2. Install Claude Code (one command)

Open the **Terminal** app (press Cmd+Space, type Terminal, press Enter). Paste this and press Enter:

```
curl -fsSL https://claude.ai/install.sh | bash
```

Then type `claude` and press Enter. Sign in when it asks.

**Windows:** open PowerShell and paste `irm https://claude.ai/install.ps1 | iex`.

### 3. Paste this prompt into Claude Code

Download it as a text file: https://loveburn.vercel.app/handoff/claude-code-prompt.txt. Open the file, copy everything, paste it into Claude Code and press Enter. It is the same text as here:

```
Help me put the Love Burn website live on my own Vercel account. I have never coded.
Read https://github.com/CJohnDesign/loveburn#readme and walk me through
"Put it live yourself" one step at a time.
Check what is already installed before installing anything: git, Node LTS, npm, pnpm, Vercel CLI.
Run every command yourself. Never ask me to type a command you can run.
Stop and wait for me only when I must click something in the browser
(sign-ups, logins, the Vercel deploy page). Tell me exactly what to click.
After each step, tell me in one line what just happened.
Deploy with the one-click link first. Use the Vercel CLI only if that fails.
At the end, open the live site and check that the home page, /tickets and /volunteer load.
Do not set SITE_LIVE and do not touch any domain or DNS.
```

Claude does everything from here. The rest of this page is what it will do, so you can follow along.

### 4. The tools Claude checks and installs

| Tool | What it is | Check | Install (Mac) | Windows |
|---|---|---|---|---|
| git | Copies the code | `git --version` | `xcode-select --install` (a pop-up, click Install) | https://git-scm.com/download/win |
| Node LTS + npm | Runs the site | `node -v` (22 or newer) | Installer from https://nodejs.org (the LTS button) | Same, the Windows installer |
| pnpm | Installs the site's parts | `pnpm -v` | `corepack enable` (if that is not found: `npm install -g corepack`, then `corepack enable`) | Same, in PowerShell |
| Vercel CLI | Talks to Vercel from Terminal | `vercel --version` | `npm install -g vercel`, then `vercel login` | Same |

### 5. Deploy (the main path)

Open this link while signed in to Vercel:

**https://vercel.com/new/clone?repository-url=https://github.com/CJohnDesign/loveburn**

1. Vercel asks where to make the copy. Pick your GitHub account. Keep the name `loveburn`. Click **Create**.
2. Leave every setting as it is. Do not add any environment variables. Click **Deploy**.
3. Wait about two minutes. You get a link like `https://loveburn-yourname.vercel.app`. That is your site.

From now on your copy lives in your own GitHub account, and every change pushed to it goes live by itself in about a minute.

Then Claude copies your new repo to your Mac, so you can see and change it:

```
git clone https://github.com/<your-github-name>/loveburn
cd loveburn
pnpm install
pnpm dev      # open http://localhost:3000
```

### 5b. Deploy from Terminal (the other path)

Only if the link above fails.

```
git clone https://github.com/CJohnDesign/loveburn
cd loveburn
pnpm install
pnpm build    # proves it builds on your Mac
vercel        # answer the questions, keep the defaults
vercel --prod
```

This makes a Vercel project but does not connect it to GitHub. To get automatic deploys later, put the code in your own GitHub repo and run `vercel git connect`.

### 6. Settings (environment variables)

**A clean copy needs none.** Every public page is built ahead of time and reads nothing secret. Checked 2026-12-20: a fresh clone with no `.env` file ran `pnpm install`, `pnpm build` (69 pages, no errors) and `pnpm start`, and all 40 public pages answered 200.

| Name | Needed? | What it does |
|---|---|---|
| `SITE_LIVE` | No | The production deployment is the live site by default: search engines allowed, sitemap, analytics. Branch previews are not. Set `0` to turn that off on production, or `1` to turn it on elsewhere. |
| `SITE_URL` | No | The site's address for search engines. Defaults to `https://theloveburn.com`. |
| `DATABASE_URL`, `TENANT_SLUG`, `APP_ORIGIN` | No | Only for the admin and demo forms behind the site. They are not part of the public site and stay off. |
| `ANTHROPIC_API_KEY` | No | A chat feature that is built and switched off. |

### 7. Check it

Open your link. Check the home page, `/tickets`, `/volunteer` and `/contact`.

## What it costs

For 100,000 visitors a month. Prices read from Vercel on 2026-12-20:

- https://vercel.com/pricing
- https://vercel.com/docs/plans/hobby and https://vercel.com/docs/plans/pro-plan
- https://vercel.com/docs/pricing/flat-rate-cdn
- https://vercel.com/docs/functions/usage-and-pricing and https://vercel.com/docs/routing-middleware
- https://vercel.com/legal/terms (section 4, Hobby)

**What one visit uses.** Measured on https://loveburn.vercel.app on 2026-12-22, a three-page visit (home, tickets, volunteer), desktop and phone:

- First page: 23 requests, about 0.5 MB on a phone and 0.75 MB on a desktop.
- The whole visit: about 40 requests, about 0.7 MB on a phone and 1.3 MB on a desktop.
- Menu links load when someone points at or touches them, not all at once.
- Pages are served ready-made. Code runs only for an address that does not match a page (such as an old link with capital letters), and when a page refreshes itself, at most once an hour.
- Embedded Airtable directories (`/camps`, `/art`) and the YouTube video load from those services and cost nothing on Vercel.

100,000 of those visits come to about:

| | Per month |
|---|---|
| Data sent | about 70 to 130 GB |
| CDN requests | about 4 million |
| Function calls | well under the included 1 million |

**Hobby (free): does not fit.** It includes 100 GB of data and 1 million CDN requests. 100,000 visitors is about 4 times the requests. Vercel would pause the site for 30 days. It is also for personal or non-commercial use only. Fine for a private preview, not for the real site.

**Pro: about $40 a month.**

- $20 a month for the plan and one seat. It includes $20 of usage credit. Extra people can join as free viewers.
- Pro includes 1 TB of data and 1 million CDN requests. At about 4 million requests Vercel moves the team to the 10 million tier: +$20 a month. (The tiers: 10M for $20, 50M for $100, 150M for $300.)

Set a spend limit in Vercel (Settings, Billing). New Pro teams start with a $200 on-demand budget.

## What we will do together, one on one

- **The domain.** Point theloveburn.com at your Vercel project. It is registered at GoDaddy. Two records change, and the rest (tickets, email) stays put. The steps and the rollback are in [docs/GO-LIVE.md](docs/GO-LIVE.md).
- **The launch switch.** Set `SITE_LIVE=1` on that same day, and move to Pro first.
- **Analytics.** Confirm your Google Analytics and Tag Manager keep counting after the switch.
- **Forms.** Your forms stay where they are (Airtable, GoHighLevel, Google, SignUp.com). We check each one on the new site.
- **Editing.** Each page is one text file in `content/pages/`. We go through how to change words and photos with Claude Code and push them live.

---

## Developer notes

Built on the YEA spec. Start with [docs/BRIEF.md](docs/BRIEF.md). Design rules: [docs/DESIGN.md](docs/DESIGN.md). Page list: [docs/SITEMAP.md](docs/SITEMAP.md). Before and after for every page: [docs/WALKTHROUGH.md](docs/WALKTHROUGH.md). Match against the old site: [docs/PARITY.md](docs/PARITY.md). Open questions: [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md).

- Page words: `content/pages/`, one typed file per page. Block types: `lib/content.ts`.
- Facts with sources: `lib/facts.ts`. Pages: `lib/sitemap.json`. Old paths that redirect: `lib/redirects.json`. Tokens: `theme.config.ts`.
- Launch switch: `lib/live.ts` and `SITE_LIVE`.

```
pnpm dev            # http://localhost:3000
pnpm build
pnpm images         # rebuild public/img from public/legacy
node scripts/qa.mjs           # every route, desktop and phone: status, links, axe, images
node scripts/qa-parity.mjs    # every old theloveburn.com path against this site
```

### The app behind the site (off the public path)

Forms (`/start/*`), a CRM and an admin (`/admin`, sign-in), and "My burn" (`/my`). None is linked from a public page, and with `SITE_LIVE=1` the demo forms and `/api/intake` answer "not found". They need a Postgres database (Neon) in `DATABASE_URL`; see `.env.example`. One permission check: `can()` in `lib/yea/can.ts`. Every write lands in `change_log` through a trigger.

```
pnpm migrate        # apply db/migrations (owner login)
pnpm seed           # DEMO users and records
node scripts/admin-link.mjs   # print a one-time admin sign-in link (no mail sender)
pnpm e2e            # browser test against the live preview
pnpm conformance    # the YEA conformance kit
```

`.env.local` (not in git) holds `OWNER_DATABASE_URL` and `DATABASE_URL`. Every seeded record is fake and marked DEMO.

## Adding a video to the survival guide

1. Put the framed video in the right frame: see the notes at the top of `scripts/guide-video/reframe.swift` (Mac only). It also saves the poster picture.
2. Save both in `public/videos/guide/` under one name, such as `water.mp4` and `water.webp` (9 by 16).
3. Add one line for it to the `acts` list in `content/pages/guide.ts`. The order there is the order people watch.

For raw phone footage with no title or captions (like Gio's), the steps are `transcribe.swift` (words and times, on this Mac), `captions.py` (the corrected script and line breaks), `titles.mjs` (title and caption pictures) and `talking-head.swift` (the finished video). They are the working files from December 2026, so names and folders inside them need changing for each new batch.
