# LoveBurn site redesign | brief

Source: Chris, Telegram, 2026-12-07. Read this before any LoveBurn card.

## What Chris asked for
Chris is part of LoveBurn, the Miami burn held on the bay. He heard they need a new website and wants to take the first steps on a redesign himself. In his words: research the current site and everything about the event, look at other burn sites and at big festival sites (III Points, Ultra, Art Basel, Bonnaroo) for inspiration, study our own design work (Life On Planets, the new PostScarcity site), then "put together a new project for the LoveBurn and redesign the entire site soup to nuts. Use the yea spec."

LoveBurn is no longer an official Burning Man regional. Do not call it one. Confirm its current status and wording from its own site.

## Hard rules
- This is unsolicited, speculative work. NOTHING goes to the LoveBurn org or anyone outside: no email, no form submission, no contact, no post. Chris decides when and how it is shown.
- Preview only: Vercel project `loveburn`, default vercel.app URL, `noindex` on every page, no custom domain, no claim of being the official site (a small "Redesign concept, not the official site" line in the footer).
- Facts (dates, place, ticket prices, principles, names, policies) come only from research, each with a source URL in docs/research/. Unknown or stale: write it in docs/OPEN-QUESTIONS.md and show a neutral placeholder. Never invent event facts, quotes, people or numbers.
- Imagery: their real logo and photos pulled from their public site are fine for this concept, kept under public/legacy/ with a manifest of source URLs and photographer credit where shown. Never pass a generated image off as a photo of the event. Generated art only for abstract texture or illustration, and keep fal spend small (a few dollars at most).
- Git: every commit authored AND committed as CJohnDesign <cjohndesign@gmail.com>. Check `git log -1 --format='%an <%ae> | %cn <%ce>'` before every push. Never override ~/.gitconfig. Stage only your own paths, never `git add -A`.
- Repo: ~/dev/loveburn (GitHub CJohnDesign/loveburn, private). Work on main in this checkout unless your card says otherwise. If you make a worktree or copy, delete it when done.
- Neon, if a database is needed: one new project `loveburn` in org-lucky-lab-95666444, compute 0.25 to 1 CU, history 6 hours. No page view, cron or health check may query it on a timer; public pages read cached data. Rule in ~/hermes-fleet/urza/AGENTS.md ("Neon rule").
- No spend beyond that. Anything needing money, a credential Chris holds, or outbound: block the card, say why.
- Shim turns end at 600 seconds: work in small steps and commit as you go.
- Writing on the site and in docs: plain, direct, no em dashes, no AI vocabulary. LoveBurn's own voice (warm, playful, community-run) leads on the site; learn it from their copy.
- Every card report ends with direct links: files, live URLs, screenshots.

## The spec
YEA reference: ~/dev/yea. Follow its README top to bottom as the build instructions (interview, modules, roles, stack, build order, `yea.lock.json` with the commit you built from). Start from playbooks/nonprofit.md and adapt for a volunteer-run festival. Answer the interview from the research; anything research cannot answer goes in docs/OPEN-QUESTIONS.md with the assumption you built on. Ship the smallest YEA first: the public site plus a CRM, then the modules a burn needs (see card briefs).

## Our design references
- Life On Planets: ~/dev/lop
- PostScarcity site: ~/dev/postscarcity-ai, live https://postscarcity.ai
- Client UX bar: polish, feedback on every tap, visuals over text, desktop and mobile both.

## Docs the cards produce
- docs/research/ (LB-R1): current-site.md, event.md, burns.md, festivals.md, SUMMARY.md, screenshots/
- docs/DESIGN-PRINCIPLES.md (LB-R2)
- docs/DESIGN.md, docs/SITEMAP.md, docs/OPEN-QUESTIONS.md, yea.config.json (LB-1)
