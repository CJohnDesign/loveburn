# Love Burn | go-live runbook

**Update, 2026-12-30: the site is live on https://www.theloveburn.com.** Step 3 is no longer needed: the Vercel production deployment counts as live on its own (`lib/live.ts`), and `SITE_LIVE=0` turns that off. The concept line is gone from the footer, and the canonical address is the `www` one.

Card LB-5, written 2026-12-07. This is the exact switch from the current theloveburn.com to the new site. Nothing here has been done. Nothing goes to Love Burn until Chris says so.

The new site is a drop-in replacement: same facts, same forms, same links and files as theloveburn.com on 2026-12-07, in the new design. It needs no new facts and no decisions from the org. Proof: [PARITY.md](PARITY.md) and `node scripts/qa-parity.mjs`.

## What we need from Love Burn

### Required (3 things)

1. **A yes.** From whoever decides about the website.
2. **Ten minutes from whoever holds the GoDaddy login.** The domain is registered at GoDaddy (paid through 2031-11-06) and its DNS is on GoDaddy name servers (`ns73.domaincontrol.com`, `ns74.domaincontrol.com`). Two records change, listed below. They can make the change themselves from this page, or add Chris as a delegate on the GoDaddy account.
3. **Leave the GoHighLevel account exactly as it is.** Do not cancel it, unpublish the site or remove the domain there. It is the rollback, it runs their "Get Updates" sign-up form (the new News page frames that same form, so sign-ups keep landing in their list), it hosts the old newsletter (Starlog) pages, and it holds whatever contact lists and email sending they use.

That is the whole list. No content, no logins to Airtable, TicketSpice, SignUp.com, Google or PayPal, no new policies.

### Nice to have (not needed to switch)

- View access to their Google Analytics (`G-LL02X12BFG`) or Tag Manager (`GTM-ML6DBJF`), to confirm numbers keep arriving after the switch. The new site loads both, the same as today.
- Google Search Console access for theloveburn.com, to submit the new sitemap. Without it Google still finds the pages, only slower.
- Photographer names, so photos can carry credit.
- A named person who sends us changes (a ticket round, a form opening). See "What changes for them".
- Later: an org-owned Vercel account to move the project to. It runs fine on Chris's until then.

### What changes for them

- **Edits.** Today someone edits pages in the GoHighLevel builder. After the switch each page is one text file in the repo (`content/pages/`), and a change goes live a minute after it is pushed. Until they pick an editor, changes come to us. Their forms, directories, ticket store and files are untouched and they keep editing those where they do now (Airtable, TicketSpice, SignUp.com, Google, Drive).
- **Nothing else.** Tickets, email, forms, lists and the volunteer system stay where they are.

## What their DNS looks like today (read 2026-12-07 with `dig`)

| Name | Record | Value | What it is | At go-live |
|---|---|---|---|---|
| `theloveburn.com` | NS | `ns73.domaincontrol.com`, `ns74.domaincontrol.com` | GoDaddy DNS | stays |
| `theloveburn.com` | A | `34.68.234.4` | GoHighLevel / LeadConnector (Google Cloud) | **changes** |
| `www.theloveburn.com` | CNAME | `flash.funnels.msgsndr.com` | GoHighLevel | **changes** |
| `tickets.theloveburn.com` | CNAME | `proxy-fallback.webconnex.io` | TicketSpice (Webconnex, behind Cloudflare) | stays |
| `theloveburn.com` | MX | Google (`aspmx.l.google.com` and alternates) | Google Workspace mail | stays |
| `theloveburn.com` | TXT | SPF (`_spf.google.com`, `amazonses.com`, `secureserver.net`), Airtable and Google verification | mail and verification | stays |
| `_dmarc.theloveburn.com` | TXT | `v=DMARC1; p=quarantine` | mail | stays |
| `loveburn.org` | NS, A | GoDaddy (`ns57`/`ns58.domaincontrol.com`, forwarding) | forwards to theloveburn.com | stays |

No other subdomains answered (`link`, `mail`, `email`, `app`, `go`, `shop`, `forms` and others were checked). There is no CAA record, so Vercel can issue the certificate.

## What stays on their current hosts

- **tickets.theloveburn.com**: the TicketSpice store (`/2027`), pumpouts (`/pumpout27`). Different DNS record. Not touched.
- **GoHighLevel**: the old site (the rollback), the updates sign-up form (`api.leadconnectorhq.com/widget/form/...`, framed on `/news`), the Starlog newsletter pages (`services.leadconnectorhq.com/emails/...`), contact lists and email sending if they use them. The Love Burn PDFs and guides that GoHighLevel storage serves (waiver, DMV guide, finance reports, volunteer instructions, arrival guide) are copied into the new site (`public/files/`, list in `lib/files.json`), so those links no longer depend on that account.
- **Airtable**: every form and directory (art, camps, leads, child ticket, RV, low income, camp updates, DMV, feedback, news). The new pages link and embed the same public views.
- **Google**: Forms (ESD, fire circle, fire perimeter, flame effects), Drive (handbook, DMV guide, logos folder), My Maps, Sites (SOPP, MOOP map), Workspace mail.
- **SignUp.com** shifts, **PayPal** donations, **YouTube**, **Dust**.

## The switch

Do steps 1 to 4 any time before. Step 5 is the switch. About 30 minutes of work in all.

1. **Freeze check, same day.** Their site changes (a gate hours page appeared on 2026-12-07 while this was being built). Run `node scripts/crawl-theirs.mjs` then `node scripts/qa-parity.mjs`. Anything new shows as MISSING. Add it, push, rerun until it prints `0 missing`.
2. **Vercel, project `loveburn`: add the domains.** Settings, Domains: add `theloveburn.com` (primary) and `www.theloveburn.com` (redirect to the primary). Vercel shows the exact records it wants. Use the values it shows; today those are an A record for the apex (`76.76.21.21` or the newer per-project address) and `cname.vercel-dns.com` for `www`.
3. **Vercel: turn on the launch switch.** Settings, Environment Variables, Production: `SITE_LIVE` = `1`. Redeploy. This removes noindex and the concept footer line, serves `robots.txt` and `sitemap.xml` (40 pages), sets canonical URLs on `https://theloveburn.com`, real titles and the share image, and loads their Analytics and Tag Manager. It also turns off the phase 2 demo forms (`/start`). Check `https://loveburn.vercel.app/robots.txt` and `/sitemap.xml`.
4. **GoDaddy: lower the TTL** on the two records to 600 seconds, a day ahead, so the switch and any rollback take minutes.
5. **GoDaddy: change two records.**
   - `A` record `@`: from `34.68.234.4` to the address Vercel shows.
   - `CNAME` record `www`: from `flash.funnels.msgsndr.com` to `cname.vercel-dns.com`.
   - Touch nothing else. `tickets`, MX and TXT stay.
6. **Check, within 10 minutes.** Vercel shows both domains as valid with a certificate. Then: `node scripts/qa-parity.mjs https://theloveburn.com` (every old path answers, every target present), buy-flow click through to `tickets.theloveburn.com/2027`, open one Airtable form, the waiver PDF, the volunteer shifts.
7. **After a quiet week.** Raise the TTL back. In `next.config.mjs` change the old-path redirects from temporary to permanent (`permanent: true`). They are temporary on purpose until then: a permanent redirect is cached by browsers and would outlive a rollback.

## Rollback

Point DNS back. In GoDaddy set `A @` to `34.68.234.4` and `CNAME www` to `flash.funnels.msgsndr.com`. With the TTL at 600 seconds the old site is back for everyone in about 10 minutes. Nothing on the old site was changed, so there is nothing else to undo. This is why requirement 3 matters.

## What the switch does not include

Our own intake forms, the CRM and admin, sign-in, and the chat are built but are not part of the replacement. They are not linked from any public page, and with `SITE_LIVE=1` the demo forms and their save endpoint answer "not found". Turning any of them on is a later choice for the org. See [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md), "Not needed to go live".
