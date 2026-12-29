# Love Burn | parity with theloveburn.com

Card LB-5, 2026-12-07. One row per thing on their site today, where it lives on the new site, and its status. Their site was read again on 2026-12-07 (`node scripts/crawl-theirs.mjs`, results in `docs/research/crawl/`). The check that proves the tables: `node scripts/qa-parity.mjs` (results in `docs/qa/lb5-parity.json`).

## Counts

| What | Total | Present | Changed or left out on purpose | Missing |
|---|---|---|---|---|
| Their paths (pages and redirects) that answer on the new site | 66 | 66 | 0 | 0 |
| Their outbound targets (links, redirect targets, forms, embeds, videos, files) | 137 | 132 | 5 | 0 |
| Items page by page (text blocks that carry a fact, forms, embeds, files, videos, galleries) | 273 | 251 | 22 | 0 |

**Missing: 0.**

Status words: **present** = same fact or same target on the new site. **present (copy hosted here)** = their file is served from the new site (`public/files/`, sources in `lib/files.json`), so it no longer depends on their GoHighLevel storage. **changed on purpose** and **left out on purpose** always carry the reason.

## What changed on purpose, in short

- **Redirect-only paths open a page first.** `/tickets`, `/waiver`, `/feedback`, `/children`, `/rv`, `/signup`, `/handbook` and the like used to jump straight to TicketSpice, a PDF, Airtable or SignUp.com. Now each lands on a short page whose main button goes to that same target.
- **`/art`** was a shortcut to the art proposal page. It is now the art directory. The proposal page is `/art-grants`.
- **Stale 2022 and 2023 gate hours** on their `/consent` and `/contact` are not repeated. Both pages point to `/schedule`, which carries their new 2027 hours.
- **Starlogs 5 to 9** use a link host that answers 502 on their site today. The same letters are linked from the host that works.
- **Tracking junk dropped from two links** (`fbclid` on the fire circle form and the Android app link). Same destinations.
- **Their ice link** dead-ends at their home page. Ours says "opening soon", as their ticket page does.
- **Five targets left out:** two stray footer links, one 404, the Instagram feed frame (the profile is linked), the ice link.
- **Pages their site lacks** (`/new-here`, `/participate`, `/getting-there`, `/faq`, `/accessibility`, `/sound`, `/fire`, `/report`, `/history`) hold only lines taken from their pages. No form on any of them.
- **Conflicts between their own pages are shown both ways**, as on their site: Early Bird text against the ticket on sale, the parking price date, child tickets "(closed)" against the open form, pumpouts, the art grant counts, the ESD form "Coming Soon" against its live link.

## 1. Every path on their site

| Their path | What it does today | Lands on | Answer |
|---|---|---|---|
| `/` | 200 | `/` | 200 |
| `/tickets` | 301 -> https://tickets.theloveburn.com/2027 | `/tickets` | 200 |
| `/ticketquestions` | 200 | `/tickets` | 200 |
| `/theme` | 200 | `/theme` | 200 |
| `/artsubmissions` | 200 | `/art-grants` | 200 |
| `/artproposals` | 200 | `/art-grants` | 200 |
| `/art` | 301 -> https://theloveburn.com/artproposals | `/art` | 200 |
| `/artists` | 200 | `/art` | 200 |
| `/artsheet` | 301 -> https://airtable.com/appZEXWPCFtaKm6NA/shrmC2c2rhYNK4v0V | `/art` | 200 |
| `/themecamps` | 200 | `/camps` | 200 |
| `/themecamp2026` | 200 | `/camps/organize` | 200 |
| `/themecamps2026` | 301 -> https://theloveburn.com/themecamp2026 | `/camps/organize` | 200 |
| `/themecampupdates` | 200 | `/camps/organize` | 200 |
| `/tcupdate` | 301 -> https://airtable.com/appPFpEUsroLJZiWX/pag3DaYcRKlEtyEhn/form | `/camps/organize` | 200 |
| `/heavyequipment` | 200 | `/camps/organize` | 200 |
| `/dmv` | 200 | `/mutant-vehicles` | 200 |
| `/dmvguide` | 200 | `/mutant-vehicles` | 200 |
| `/dmvapplication` | 200 | `/mutant-vehicles` | 200 |
| `/workshops` | 200 | `/workshops` | 200 |
| `/music` | 200 | `/history` | 200 |
| `/volunteer` | 200 | `/volunteer` | 200 |
| `/signup` | 301 -> https://signup.com/group/41483544022 | `/volunteer` | 200 |
| `/handbook` | 301 -> https://drive.google.com/file/d/1P3_-HH-SxEIuaMP_w3bfo0CDAnOjk4Kw/view?usp=sharing | `/volunteer/handbook` | 200 |
| `/esd` | 301 -> https://docs.google.com/forms/d/e/1FAIpQLSfwsRWHr-gARUnRSFpf_9M4H1ip3S-J1NlR997qDRwxsxiSTw/viewform | `/volunteer` | 200 |
| `/volunteer-team` | 200 | `/about` | 200 |
| `/survivalguide` | 200 | `/guide` | 200 |
| `/principles` | 200 | `/principles` | 200 |
| `/consent` | 200 | `/consent` | 200 |
| `/children` | 301 -> https://airtable.com/appJecLYmP14QT8pS/shr6A84s5Pni9sTa3 | `/kids` | 200 |
| `/discountapp` | 200 | `/tickets/low-income` | 200 |
| `/rv` | 301 -> https://airtable.com/appJecLYmP14QT8pS/shr7fCQA1foUKr1gT | `/vehicles` | 200 |
| `/pumpouts` | 301 -> https://tickets.theloveburn.com/pumpout27 | `/vehicles` | 200 |
| `/ice` | 301 -> https://tickets.theloveburn.com/ice27 | `/guide` | 200 |
| `/map` | 200 | `/map` | 200 |
| `/zonemap` | 301 -> https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/69235aead94c466cf8c72281.png | `/map` | 200 |
| `/2026map` | 301 -> https://www.google.com/maps/d/u/0/edit?mid=1vxScg_HJkn9lQFnljYaUjMY092cigAI&usp=sharing | `/map` | 200 |
| `/earthmap` | 301 -> https://www.google.com/maps/d/edit?mid=1JlzBspUpqaBXdOvTPSMEqLmY4a6al8U&usp=sharing | `/map` | 200 |
| `/fulldisclosure` | 200 | `/finances` | 200 |
| `/donation-998281` | 200 | `/donate` | 200 |
| `/contact` | 200 | `/contact` | 200 |
| `/links` | 200 | `/links` | 200 |
| `/logos` | 200 | `/media` | 200 |
| `/graphics` | 200 | `/media` | 200 |
| `/newsletters` | 200 | `/news` | 200 |
| `/newsletter-submissions` | 200 | `/news` | 200 |
| `/videos` | 200 | `/media` | 200 |
| `/feedback` | 301 -> https://airtable.com/appLcEusZjNNvB0mi/shrIP4597hYhHed1Q | `/feedback` | 200 |
| `/firecircle` | 301 -> https://docs.google.com/forms/d/e/1FAIpQLSeyN53YCLPNP0m4hUSQbjEklcilx8cHAgqyUPNGcXLAaMkoqA/viewform?fbclid=IwZXh0bgNhZW0CMTAAYnJpZBExVnpvNHZFRm | `/fire` | 200 |
| `/fireperimeter` | 301 -> https://docs.google.com/forms/d/e/1FAIpQLSe8FaBF3UPDekk7R38NadSNDwHBTSkfijjzGw09t4uXn_CC0A/viewform | `/fire` | 200 |
| `/sopp` | 301 -> https://theloveburn.com/themecamp2026 | `/sopp` | 200 |
| `/waiver` | 301 -> https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/66fc90f80d8afbaa3d3bebac.pdf | `/waiver` | 200 |
| `/lnt` | 301 -> https://sites.google.com/view/moop-map-check-out/home | `/leave-no-trace` | 200 |
| `/privacy_policy` | 200 | `/privacy` | 200 |
| `/faq` | 404 | `/faq` | 200 |
| `/about` | 404 | `/about` | 200 |
| `/archive` | 404 | `/history` | 200 |
| `/2026` | 404 | `/history` | 200 |
| `/sound` | 404 | `/sound` | 200 |
| `/accessibility` | 404 | `/accessibility` | 200 |
| `/gatehours` | 200 | `/schedule` | 200 |
| `/ThemeCamps` | 200 | `/camps` | 200 |
| `/dmvapp` | 301 -> https://airtable.com/appcWoxRFXu1uoCwY/pag2nt1aZA9vkbtOu/form | `/mutant-vehicles` | 200 |
| `/DMV` | 200 | `/mutant-vehicles` | 200 |
| `/workshopsubmission` | 404 | `/workshops` | 200 |
| `/RV` | 301 -> https://airtable.com/appJecLYmP14QT8pS/shr7fCQA1foUKr1gT | `/vehicles` | 200 |
| `/SOPP` | 301 -> https://theloveburn.com/themecamp2026 | `/sopp` | 200 |

## 2. Every outbound target on their site

"Every page" means the target sits in their menu or footer.

| Target | Kind | On their pages | On ours | Status |
|---|---|---|---|---|
| http://ones.so/ | link | / /videos |  | left out on purpose: stray "." link in their footer |
| https://app.completecoursecreator.com/ | link | every page |  | left out on purpose: stray GoHighLevel login link in their footer, not Love Burn content |
| https://theloveburn.com/workshopsubmission | link | /music |  | left out on purpose: 404 on their site today |
| https://tickets.theloveburn.com/ice27 | redirect | /ice |  | left out on purpose: their ice link dead-ends at their home page; ours says "opening soon" as their ticket page does |
| https://www.instagram.com/theloveburn/embed/?cr=1&v=14&wp=540&rd=https%3A%2F%2Ftheloveburn.com&rp=%2Fnewsle... | embed | /newsletters |  | left out on purpose: Instagram feed frame; the same profile is linked |
| https://airtable.com/appBVGHrE40qo2kh5/shrOxv5r8eO4hVVsI | link | /music | /history | present |
| https://airtable.com/appJecLYmP14QT8pS/shr6A84s5Pni9sTa3 | redirect | /children | /kids /links | present |
| https://airtable.com/appJecLYmP14QT8pS/shr7fCQA1foUKr1gT | redirect | /rv /RV | /vehicles /mutant-vehicles /links | present |
| https://airtable.com/appJecLYmP14QT8pS/shrbfmG6xHwe93zVd | link | /discountapp | /tickets/low-income | present |
| https://airtable.com/appPFpEUsroLJZiWX/pag3DaYcRKlEtyEhn/form | link | /themecampupdates /tcupdate | /camps/organize | present |
| https://airtable.com/appPFpEUsroLJZiWX/pagLWYyown8JH8Vwh/form | link | /themecampupdates | /camps/organize | present |
| https://airtable.com/appZEXWPCFtaKm6NA/pag1ytRqyhwaXdZTE/form | link | /artproposals | /art-grants /links | present |
| https://airtable.com/appZEXWPCFtaKm6NA/shr1OeKiEhpUKIwkf | link | /artsubmissions | /art-grants | present |
| https://airtable.com/appZEXWPCFtaKm6NA/shrmC2c2rhYNK4v0V | redirect | /artsheet | /art /art-grants | present |
| https://airtable.com/appcWoxRFXu1uoCwY/shrRsLyMdH7CK4qj8 | link | /links | /camps/organize /links | present |
| https://airtable.com/appymoMM8GAdlplDS/shrCcg8XlDX1jitCk/tblkSTcICj8wfcYWj?backgroundColor=cyan&viewControl... | link | /workshops | /workshops | present |
| https://airtable.com/appymoMM8GAdlplDS/shrtU2NJP5CbeeNog | link | /music | /history | present |
| https://airtable.com/embed/app295LFBgSXYdxuQ/pagq09hpV66wRQKuc/form | embed | /volunteer | /volunteer | present |
| https://airtable.com/embed/appLcEusZjNNvB0mi/shrIP4597hYhHed1Q | embed | /newsletter-submissions /feedback | /news /feedback | present |
| https://airtable.com/embed/appPFpEUsroLJZiWX/shr7zB5ch5Gp7TZsz?viewControls=on | embed | /themecamps /themecamp2026 /ThemeCamps | /camps /camps/organize | present |
| https://airtable.com/embed/appPFpEUsroLJZiWX/shrmiTuHTK1LEIFQj?viewControls=on | embed | /themecamp2026 | /camps/organize | present |
| https://airtable.com/embed/appZEXWPCFtaKm6NA/shr2eIKY9OLiaDAMa?viewControls=on | embed | /artists | /art | present |
| https://airtable.com/embed/appcWoxRFXu1uoCwY/pag2nt1aZA9vkbtOu/form | embed | /dmvapplication /dmvapp | /mutant-vehicles | present |
| https://airtable.com/embed/appymoMM8GAdlplDS/shrCcg8XlDX1jitCk?backgroundColor=cyan&viewControls=on | embed | /theme /workshops | /theme | present |
| https://airtable.com/embed/appymoMM8GAdlplDS/shrL5fyowTQ7LzWxZ?backgroundColor=cyan&viewControls=on | embed | /theme /workshops | /theme /workshops | present |
| https://airtable.com/embed/appymoMM8GAdlplDS/shrlutwNgZeM3to7D?backgroundColor=cyan&viewControls=on | embed | /theme /workshops | /theme /workshops | present |
| https://airtable.com/embed/appymoMM8GAdlplDS/shrmQDr19qdKK4Stu?backgroundColor=cyan&viewControls=on | embed | /theme | /theme | present |
| https://airtable.com/embed/shrvRDugnDzc6bYmm?backgroundColor=blue | embed | /volunteer /volunteer-team | /volunteer /about | present |
| https://api.leadconnectorhq.com/widget/form/c0fksYxLa8lvzvY1Gjzp | form | /newsletters | /news | present |
| https://apps.apple.com/us/app/love-burn-miami/id1448575957 | link | every page | /links | present |
| https://beta.services.msgsndr.com/emails/builder/preview/FTZ1auS7AdgWCswfa3l8/64c2ed7625516e0ecf5fef57 | link | /newsletters | /news | present |
| https://beta.services.msgsndr.com/emails/builder/preview/FTZ1auS7AdgWCswfa3l8/64c403f45395f37b89fc071b | link | /newsletters | /news | present |
| https://beta.services.msgsndr.com/emails/builder/preview/FTZ1auS7AdgWCswfa3l8/64c537a45395f37187fc3104 | link | /newsletters | /news | present |
| https://beta.services.msgsndr.com/emails/builder/preview/FTZ1auS7AdgWCswfa3l8/64c5473a1ebb2d72351152b8 | link | /newsletters | /news | present |
| https://burningman.org/about/10-principles/ | link | /principles | /principles | present |
| https://docs.google.com/document/d/e/2PACX-1vSHDsMktDvZ_zXE_6rBkbWTmkLCISkBSVjL-jhmPF2bkGXGD9cyYotTB8I0j6WF... | link | /survivalguide | /guide | present |
| https://docs.google.com/forms/d/e/1FAIpQLSe8FaBF3UPDekk7R38NadSNDwHBTSkfijjzGw09t4uXn_CC0A/viewform | redirect | /fireperimeter | /fire /links | present |
| https://docs.google.com/forms/d/e/1FAIpQLSeyN53YCLPNP0m4hUSQbjEklcilx8cHAgqyUPNGcXLAaMkoqA/viewform?fbclid=... | redirect | /firecircle | /fire /links | present |
| https://docs.google.com/forms/d/e/1FAIpQLSfwsRWHr-gARUnRSFpf_9M4H1ip3S-J1NlR997qDRwxsxiSTw/viewform?usp=sen... | link | /volunteer /esd | /volunteer | present |
| https://drive.google.com/drive/folders/1hsz9Uc2NQb2iI4kpAkWxBs3NnJB9YyT2?usp=sharing | link | /logos /graphics | /media | present |
| https://drive.google.com/file/d/122q3ToAZJw1MxvR1ILmsTGRaEei59Wuj/view?usp=sharing | link | /dmv /dmvguide /DMV | /mutant-vehicles | present |
| https://drive.google.com/file/d/13Kl4xLchmX47i6QT4zXoG_0lA7ptCMxc/view?usp=sharing | link | /volunteer | /volunteer | present |
| https://drive.google.com/file/d/1P3_-HH-SxEIuaMP_w3bfo0CDAnOjk4Kw/view?usp=sharing | redirect | /handbook | /volunteer /volunteer/handbook | present |
| https://dust.events/ | link | every page | /map /camps /workshops /links | present |
| https://earth.google.com/web/data=MigKJgokCiAxUEZxeExTcHRhSXJTYnZrc3NBMGlRRGJaOW90QTY4RSAC | link | /map | /map | present |
| https://earth.google.com/web/data=MjUKMwoxCiAxVlNfTGNjS1A1MFFrdzIyUG5BUHhvRFQ5c0RFS1BCbxILCgllMzU0N2JlXzAgAg | link | /map | /map | present |
| https://edit.dust.events/loveburn/camps | link | /workshops | /workshops /camps/organize | present |
| https://edit.dust.events/loveburn/events | link | /workshops /music | /workshops /camps/organize /history | present |
| https://facebook.com/theloveburn | link | every page | /new-here /links /news /media /contact | present |
| https://forms.gle/o5Pi9EDYLVqkJaer5 | link | every page | /fire /links | present |
| https://forms.gle/rw3mFteDeaUq97so8 | link | /volunteer | /volunteer | present |
| https://loveburn.ticketspice.com/loveburn | link | /themecamp2026 /contact | /camps/organize /contact | present |
| https://play.google.com/store/apps/details?id=com.app.loveburn&fbclid=IwAR3VOt4gXoqZrfe9nd6wjeNibFj5jyjK8hc... | link | every page | /links | present |
| https://services.leadconnectorhq.com/emails/builder/preview/FTZ1auS7AdgWCswfa3l8/64c2a15c8cb5de21d12a7019 | link | /newsletters | /news | present |
| https://services.leadconnectorhq.com/emails/builder/preview/FTZ1auS7AdgWCswfa3l8/64c2c72bdcc05e2a1f7d18e0 | link | /newsletters | /news | present |
| https://services.leadconnectorhq.com/emails/builder/preview/FTZ1auS7AdgWCswfa3l8/64c2d928dcc05e163d7d218c | link | /newsletters | /news | present |
| https://services.leadconnectorhq.com/emails/builder/preview/FTZ1auS7AdgWCswfa3l8/64c2f7860d2f567e77dcf672 | link | /newsletters | /news | present |
| https://signup.com/go/aiDcCuM | link | /principles /fulldisclosure | /principles /finances | present |
| https://signup.com/group/41483544022 | redirect | /signup | /volunteer /links | present |
| https://sites.google.com/theloveburn.com/loveburnsopp/sopp | link | /themecamp2026 /heavyequipment | /camps/organize /sopp /links | present |
| https://sites.google.com/view/moop-map-check-out/home | redirect | /lnt | /leave-no-trace | present |
| https://tickets.theloveburn.com/2027 | link | every page | /new-here /schedule /workshops /tickets /vehicles | present |
| https://tickets.theloveburn.com/pumpout27 | redirect | /pumpouts | /map /vehicles | present |
| https://www.ada.gov/service_animals_2010.htm | link | /newsletters | /news | present |
| https://www.facebook.com/groups/8330977950325827/ | link | every page | /new-here /links | present |
| https://www.facebook.com/groups/loveburngroup/ | link | every page | /new-here /camps /participate /faq /links | present |
| https://www.google.com/maps/d/edit?mid=1JlzBspUpqaBXdOvTPSMEqLmY4a6al8U&usp=sharing | redirect | /earthmap | /map | present |
| https://www.google.com/maps/d/embed?mid=1vxScg_HJkn9lQFnljYaUjMY092cigAI&ehbc=2E312F | embed | /map /2026map | /map | present |
| https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJW3QVPLe12YgR0KU7s72boRI | link | /survivalguide | /guide /getting-there | present |
| https://www.instagram.com/theloveburn/ | link | every page | /links /news /contact | present |
| https://www.mrscottland.com/ | link | /graphics | /media | present |
| https://www.paypal.com/paypalme/loveburn | link | /donation-998281 | /donate | present |
| https://www.youtube.com/watch?v=6ETquq0kips | video | /volunteer /videos | /volunteer /media | present |
| https://www.youtube.com/watch?v=BxfcV_l5dj8 | video | /newsletters | /news | present |
| https://www.youtube.com/watch?v=CcH8wCUG0Ek | video | /newsletters | /news | present |
| https://www.youtube.com/watch?v=D4_nDOOZT_o | video | /videos | /media | present |
| https://www.youtube.com/watch?v=DxieMPvZuSk | video | /videos | /media | present |
| https://www.youtube.com/watch?v=Exobo1GmYjs | video | /consent | /consent | present |
| https://www.youtube.com/watch?v=LACJo8uUkbw | video | /principles | /principles | present |
| https://www.youtube.com/watch?v=M06QNlY8IcA | video | /principles | /principles | present |
| https://www.youtube.com/watch?v=M_yBYiPMBMg | video | / /videos | / /media | present |
| https://www.youtube.com/watch?v=OsoECD85zJc | video | /videos | /media | present |
| https://www.youtube.com/watch?v=Qqr6Igp5zmc | video | /newsletters | /news | present |
| https://www.youtube.com/watch?v=RGT4_OaSJEU | video | /videos | /media | present |
| https://www.youtube.com/watch?v=Tpotg8u-wrA | video | /survivalguide | /guide | present |
| https://www.youtube.com/watch?v=WALbrflh6_0 | video | /themecamp2026 | /camps/organize | present |
| https://www.youtube.com/watch?v=Wz7py2V2h68 | video | /videos | /media | present |
| https://www.youtube.com/watch?v=Zpr6w5N2Ouc | video | /videos | /media | present |
| https://www.youtube.com/watch?v=f23H2u5D7cE | video | /principles | /principles | present |
| https://www.youtube.com/watch?v=h9fZwBP3VrI | video | /videos | /media | present |
| https://www.youtube.com/watch?v=hsW6Bshsti4 | video | /videos | /media | present |
| https://www.youtube.com/watch?v=kq3DXCWvmOA | video | /videos | /media | present |
| https://www.youtube.com/watch?v=lKtPcon8QAw | video | /videos | /media | present |
| https://www.youtube.com/watch?v=poPhv_FruBA | video | /newsletters | /news | present |
| https://www.youtube.com/watch?v=rbZUW7awZ6Q | video | /artsubmissions /videos | /art-grants /media | present |
| https://www.youtube.com/watch?v=udnhnqVy4JU | video | /videos | /media | present |
| https://www.youtube.com/watch?v=uyLBU0mlB_o | video | /videos | /media | present |
| https://www.youtube.com/watch?v=zOYXhOXOVNg | video | /videos | /media | present |
| https://yastronaut.com/ | link | /graphics | /media | present |
| https://youtu.be/dBZbyWwp5DY | link | /graphics | /media | present |
| https://youtube.com/c/loveburn | link | every page | /art /links /principles /history /news | present |
| mailto:tickets@theloveburn.com | link | /ticketquestions /links | / /new-here /theme /schedule /map | present |
| mailto:volunteers@theloveburn.com | link | every page | / /new-here /theme /schedule /map | present |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/63dbdb36077c9a5a0a47b377.png | link | /map | /map | present (copy hosted here) `/files/maps/2023-google-map.png` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/63dbdcf3bf2b74acb3847c85.png | link | /map | /map | present (copy hosted here) `/files/maps/2023-shuttle-map.png` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/65b3fc27e8c6bc510d58ddca.jpeg | link | /map | /map | present (copy hosted here) `/files/maps/2024-shuttle-map.jpeg` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/68012ff8fd03232443e8407e.png | link | /graphics | /media | present (copy hosted here) `/files/graphics/broken-toys-mark-teal.png` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/683dcf9c279297ca2d7a00bc.jpeg | link | /graphics | /media | present (copy hosted here) `/files/graphics/broken-toys-beach.jpeg` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/683dcf9cfa096afcb0ff5d34.jpeg | link | /graphics | /media | present (copy hosted here) `/files/graphics/broken-toys-mark.jpeg` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/684098d53eb519521a2b47d2.png | link | /graphics | /media | present (copy hosted here) `/files/graphics/namas-toy-bunny.png` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/6840b191426125718723c65e.png | link | /graphics | /media | present (copy hosted here) `/files/graphics/namas-toy-pair.png` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/684790fecd3c6f0e87ab87f9.jpeg | link | /graphics | /media | present (copy hosted here) `/files/graphics/broken-toys-banner-dates.jpeg` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/687d4245838c60301eb49e32.jpeg | link | /graphics | /media | present (copy hosted here) `/files/graphics/broken-toys-logo-blue.jpeg` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/687d429f4d6fb7b316b8c139.png | link | /graphics | /media | present (copy hosted here) `/files/graphics/love-burn-toy-blocks.png` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/687d432c4d6fb7365db8c1bc.png | link | /graphics | /media | present (copy hosted here) `/files/graphics/broken-toys-logo-black.png` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/687d457b617dab0824dc3b8f.png | link | /graphics | /media | present (copy hosted here) `/files/graphics/love-burn-script.png` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/687d45c0585699265bcecde3.jpeg | link | /graphics | /media | present (copy hosted here) `/files/graphics/broken-toys-beach-banner.jpeg` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/687d45e54d6fb78327b8c5eb.jpeg | link | /graphics | /media | present (copy hosted here) `/files/graphics/broken-toys-characters.jpeg` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/687d484954a1881bf4556393.png | link | /graphics | /media | present (copy hosted here) `/files/graphics/broken-toys-banner-wide.png` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/69235aea2463d741c24a8f2b.png | link | /map | /map | present (copy hosted here) `/files/maps/2026-context-map.png` |
| https://assets.cdn.filesafe.space/FTZ1auS7AdgWCswfa3l8/media/69235aead94c466cf8c72281.png | redirect | /zonemap | /map | present (copy hosted here) `/files/maps/2026-zone-map.png` |
| https://files.leadconnectorhq.com/file/6b16f2fd69ff568166569d62/draft-love-burn-2027-arrival-guide.png | file | /gatehours | /schedule /getting-there | present (copy hosted here) `/files/love-burn-2027-arrival-guide.png` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/6390e80a5c70341e14ff3d67.pdf | link | /fulldisclosure | /finances | present (copy hosted here) `/files/finances-2022.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/6390e82cf267e23cc941a357.pdf | link | /fulldisclosure | /finances | present (copy hosted here) `/files/finances-2020.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/6390e84e5c703409acff3d89.pdf | link | /fulldisclosure | /finances | present (copy hosted here) `/files/finances-2018.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/6390e868f267e200be41a381.pdf | link | /fulldisclosure | /finances | present (copy hosted here) `/files/finances-2017.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/6390e87b93f0ab0ec9d64c13.pdf | link | /fulldisclosure | /finances | present (copy hosted here) `/files/finances-2016.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/6390e88c93f0abb6a1d64c29.pdf | link | /fulldisclosure | /finances | present (copy hosted here) `/files/finances-2015.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/6390e89993f0ab74bcd64c2d.pdf | link | /fulldisclosure | /finances | present (copy hosted here) `/files/finances-2014-budget.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/6390e8ae93f0ab06a1d64c53.pdf | link | /fulldisclosure | /finances | present (copy hosted here) `/files/finances-2019.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/6390e96ef267e2997941a482.pdf | link | /fulldisclosure | /finances | present (copy hosted here) `/files/finances-2015-fundraiser.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/65c530a58e19e12250c023a6.jpeg | link | /map | /map | present (copy hosted here) `/files/maps/2024-graphics-map.jpeg` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/66fb11c92087e52ccdd5e2b5.pdf | link | /fulldisclosure | /art /art-grants /finances | present (copy hosted here) `/files/finances-2024.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/66fb11c9cce691f3501b314d.pdf | link | /fulldisclosure | /finances | present (copy hosted here) `/files/finances-2023.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/66fc90f80d8afbaa3d3bebac.pdf | redirect | /waiver | /waiver | present (copy hosted here) `/files/love-burn-waiver.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/68db1e4181411518a6dcc61e.pdf | link | /dmv /DMV | /mutant-vehicles | present (copy hosted here) `/files/love-burn-dmv-guide.pdf` |
| https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/69646c3fc7683ba3f7bd30a1.jpg | link | /volunteer | /volunteer | present (copy hosted here) `/files/volunteer-signup-instructions.jpg` |

## 3. Page by page

| Their page | Item | Where on ours | Status | Note |
|---|---|---|---|---|
| / | Hero carousel: headline, dates, place and the ticket button drawn inside images | /#hero | changed on purpose | Same words as real text over their 2027 poster art, so a phone and a screen reader can read them |
| / | What is Love Burn, mission | /, /new-here#what, /about#what | present | |
| / | SHOWTIME theme essay signed Jack Trash, Love Burn Art Director | /theme | present | Home shows the theme line and links to the full essay |
| / | Tiles: Get Updates, Submit Art, Theme Camps, Volunteer, Tickets | / (tiles and nav), /news#updates, /art-grants, /camps, /volunteer, /tickets | present | |
| / | "This is NOT a festival", NO VENDORS, NO ANIMALS, NO WHINERS, tickets required, no refunds | /, /new-here#not | present | |
| / | Volunteers thank-you, everyone is asked to volunteer 4 hours | /volunteer#why | present | |
| / | "No longer affiliated with Burning Man Project as of 2024" notice | footer of every page, /about#status | present | |
| / | Love Burn 2025 after movie (video) | /#movie-title, /media#videos | present | Loads when scrolled to |
| / | Photo strip | / (their photos, full bleed) | present | |
| every page | Top line: Feb 11-14, 2027, Miami, Florida | nav bar on every page | present | |
| every page | Menu: 9 top items and a second list of 22 | five groups, every page in the menu and footer | changed on purpose | Every destination is kept (see the targets table). Labels now go where they say |
| every page | Footer: CONTACT mailto volunteers@, ARCHIVE to videos, "Questions??? Email tickets@theloveburn.com", copyright 2014-2026, trademark line | footer of every page | present | |
| every page | Footer strays: completecoursecreator.com login link, a "." link to ones.so | none | changed on purpose | Not Love Burn content |
| every page | Messenger chat plugin code | none | changed on purpose | Meta shut that plugin down; it does nothing on their site today |
| every page | Google Analytics G-LL02X12BFG and Tag Manager GTM-ML6DBJF | components/analytics.tsx | present | Loaded only with SITE_LIVE=1, so the preview sends nothing to their accounts |
| every page | One meta description reused on every page, empty sitemap.xml and robots.txt | per-page titles and descriptions, sitemap of 40 pages | changed on purpose | Applies with SITE_LIVE=1 |
| /contact | "What is Love Burn": beachfront camping event by Burners for Burners | /new-here#what | present | |
| /contact | Mission line; volunteer-run; NOT a festival; NO VENDORS | /new-here#what, /new-here#not | present | |
| /contact | Tickets required, no tickets at door, no refunds | /new-here#not | present | |
| /contact | Event dates Feb 11-14, 2027; pack up and load by 5 PM Monday | /new-here#first-day, /schedule#exodus | present | |
| /contact | Join Our FB Community (facebook.com/theloveburn) | /new-here#camp | present | |
| /contact | Join Our FB Group (facebook.com/groups/loveburngroup) | /new-here#camp, /camps#join | present | |
| menu (every page) | FB Burgin Group for Newbies (facebook.com/groups/8330977950325827) | /new-here#camp | present | |
| /contact | 2023 celebration times (still in the page markup) | /schedule#daily | present | Shown as a 2023 table, labeled 2023 |
| / and /principles | "No longer affiliated in any way with Burning Man Project as of 2024" | /new-here#what, /history#start | present | |
| /theme | Full SHOWTIME essay by Jack Trash | /theme#essay | present | Whole essay now on the page, folded; pull quotes open above it |
| /theme | Larger share of art grants to performance and live acts | /theme#performance | present | |
| /theme | "Need some help?" tickets@theloveburn.com | /theme#essay | present | |
| /theme | Airtable embed: Theme Camp Schedules (shrmQDr19qdKK4Stu) | /theme#schedules | present | Lazy embed, folded |
| /theme | Airtable embed: Workshops Gallery (shrCcg8XlDX1jitCk) | /theme#schedules, /workshops#lists | present | |
| /theme | Airtable embed: Music & Dance (shrlutwNgZeM3to7D) | /theme#schedules, /workshops#lists | present | |
| /theme | Airtable embed: Music & Dance Calendar (shrL5fyowTQ7LzWxZ) | /theme#schedules, /workshops#lists | present | |
| /gatehours | Page: Gate, Placement, Shuttle and Wristband Check In Hours, updated 12/7/2026 | /schedule#gate-hours | present | New on their site today. /gatehours redirects to /schedule |
| /gatehours | "Open File of Gate Hours" (arrival guide PNG) | /schedule#gate-hours | present | Copy hosted at /files/love-burn-2027-arrival-guide.png; hours also typed out as tables |
| /gatehours | Early access hours Feb 7 to 10 (from the guide image) | /schedule#early | present | |
| /gatehours | Event day hours Thu to Sun: check-in, placement, shuttle, gate | /schedule#gate-hours | present | |
| /gatehours | Exodus Mon Feb 15 and Tue Feb 16 | /schedule#exodus | present | |
| /gatehours | No new vehicles after Placement closes | /schedule#gate-hours | present | |
| /gatehours | Notes for theme campers, open campers, everyone arriving late (D Lot, 8:30 AM, NIPS) | /schedule#late | present | |
| /gatehours | "Please VOLUNTEER more", 14,000 volunteer hours | /schedule#gate-hours | present | |
| ticket store | General entry Thu Feb 11 10 AM; off site Mon Feb 15 5 PM | /schedule head and #gate-hours | present | Store says 10 AM, gate hours guide says check-in from 8 AM. Both shown |
| /ticketquestions vs store | Parking price rise: Jan 6 1 PM vs Jan 1 | /schedule#timeline | present | Conflict shown as both |
| /map | "2027 Maps - COMING SOON", Google map and shuttle map coming soon | /map#2027 | present | |
| /map | PAST 2026 Graphic Map with Key, side 1 and side 2 (images) | /map gallery | present | Shown from this site, tap for full size |
| /map | PAST 2026 Event Site Map v3 (Google My Maps embed, mid 1vxScg...) | /map#2026 | present | Lazy embed |
| /map, /2026map | Link TheLoveBurn.com/2026Map (Google My Maps) | /map#2026 (embed "open" link) | present | /2026map redirects to /map |
| /map, /zonemap | 2026 Zone Map and "ZONE MAP DOWNLOAD" (PNG) | /map gallery, /map#2026 | present | Download points at our copy /legacy/site/7029f8ca163e.png |
| /map | PAST 2026 Context Map (PNG link) | /map gallery, /map#2026 | present | Our copy /legacy/site/9d5a73ba001c.png |
| /map | Google EARTH link (earth.google.com ...Mig...) | /map#2026 | present | |
| /earthmap | Redirect to Google My Maps mid 1JlzBspU... | /map#2026 | present | |
| /map | Thanks to Placement Council (BW, KG, JM, SC, GG) | /map#2026 | present | |
| /map | PAST 2025 Graphics Map, 2025 Google Map | /map gallery, /map#past | present | Their page shows 2025 as images with no link; graphics map shown. No separate 2025 Google map image in our library |
| /map | 2024 Graphics Map (JPEG) | /map#past | present | Our copy /legacy/site/dd1a352240df.jpg |
| /map | 2024 Shuttle Map (JPEG) | /map#past | present | Links their file host; not copied locally yet |
| /map | 2023 Google Earth Map thanks to Terravision | /map#past | present | |
| /map | 2023 Google Map (PNG) | /map#past | present | Our copy /legacy/site/0061b326d709.png |
| /map | 2023 Shuttle Map (PNG) | /map#past | present | Links their file host; not copied locally yet |
| /artists | "Art coming to Love Burn 2027", how to filter, ticket funds art, descriptions left intact | /art#directory | present | |
| /artists | Airtable embed: Art Web Gallery 2027 (shr2eIKY9OLiaDAMa) | /art#directory | present | Lazy embed, second section |
| /artists | Videos link (youtube.com/@Loveburn) | /art#directory | present | |
| /artsheet | Redirect to Airtable "TC List of Art" (shrmC2c2rhYNK4v0V) | /art#directory button "2027 art spreadsheet" | present | /artsheet redirects to /art |
| /themecamps | "Theme Camp Submissions are now CLOSED", pending Placement review, check twice, email Placement@ | /camps#directory | present | |
| /themecamps | Airtable embed: 27 Theme Camp Spreadsheet (shr7zB5ch5Gp7TZsz) | /camps#directory | present | Lazy embed |
| /workshops | DUST is the app for events and camp listings | /workshops#dust | present | |
| /workshops | TC Listing in DUST (edit.dust.events/loveburn/camps) | /workshops#dust | present | |
| /workshops | TC Events in DUST (edit.dust.events/loveburn/events) | /workshops#dust, /history#music | present | |
| /workshops | "Workshops" link to Airtable Workshops Gallery table view | /workshops#lists (embed "open" link) | present | |
| /workshops | Three Airtable embeds (Workshops Gallery, Music & Dance, Calendar) | /workshops#lists | present | Folded, lazy |
| /workshops | Non-TC events: "Workshops or Music" -> /music | /workshops#teach -> /history#music | present | |
| /workshops | "Want to bring a Performance Art Piece? Submit Art Proposal" -> /artproposals | /workshops#teach -> /art-grants | present | |
| /workshops | FAQ: How much do classes cost? Nada. | /workshops#cost | present | |
| /workshops | FAQ: Have something to teach? | /workshops#teach | present | |
| /workshops | FAQ: Do teachers, musicians get paid? incl. art grants line | /workshops#paid | present | |
| /workshops | Tickets: everyone buys a ticket, what costs money | /workshops#tickets | present | |
| /music | "Share your music played at Love Burn 2025", Share Your Set List (Airtable form embed appBVGHrE40qo2kh5/shrOxv5r8eO4hVVsI) | /history#music | present | /music redirects to /history. Still says 2025, as theirs |
| /music | "Tell Us about Your Workshops & Music" (Airtable shrtU2NJP5CbeeNog) | /history#music | present | |
| /music | "Share Your Theme Camp Schedule" (edit.dust.events/loveburn/events) | /history#music | present | |
| /music | Link to /workshopsubmission | none | changed on purpose | 404 on their site today |
| /graphics, /fulldisclosure | Themes by year 2023 to 2027, 2021 no event | /history#start | present | |
| /tickets (redirect) | TicketSpice store link tickets.theloveburn.com/2027 | /tickets (head button and #now) | present | same target |
| /tickets (store) | OMG adult ticket $560.25, car parking $165.64, max per order | /tickets#now | present | |
| /tickets (store) | Hero still shows Early Bird $426 + fees = $499.95, ended Dec 1 | /tickets#now (closed card) | present | conflict with the OMG price kept, both shown |
| /tickets (store) | Rules: no gate sales, no refunds, transfers up to 7 days before, name changes, wristband, ID and waiver | /tickets#rules | present | |
| /tickets (store) | Pumpouts and ice "(opening soon)" | /vehicles#pumpouts, /vehicles#ice | present | ice has no link: their /ice dead-ends at their home page |
| /ticketquestions | Round dates, price build-up, DTC redeem by Dec 6, OMG priced by tickets remaining | /tickets#now, #rules, #more | present | shortened |
| /ticketquestions | Links: Art Project, Art Car, RV, Theme Camp | /tickets#more | present | point to /art-grants, /mutant-vehicles, /vehicles, /camps/organize |
| /ticketquestions | mailto tickets@theloveburn.com, hours 11 AM to 11 PM | /tickets#help, /faq#still-stuck, /kids#help, /vehicles#help | present | |
| /ticketquestions | Link to principles | /tickets#help | present | internal /principles |
| /ticketquestions | Scam warning | /tickets#rules | present | |
| /ticketquestions | DTC and Artist Sponsor codes | /tickets#more | present | |
| /ticketquestions | What the ticket pays for | /tickets#money | present | |
| /ticketquestions | Long essay "Do You Really Have to Go To Love Burn?" | /waiver, /faq, /getting-there (quoted parts) | changed on purpose | cut to the facts and a few quotes; full essay not reprinted |
| /ticketquestions | Parking and RV pass prices by size, January price rise (Jan 6 vs store Jan 1) | /vehicles#prices | present | both dates shown |
| /ticketquestions | Airports 14 and 30 miles, no airport shuttle, carpool | /getting-there#flying, #driving | present | |
| /ticketquestions | Work Access Pass, builders arrive Wed Feb 10 | /getting-there#when | present | |
| /ticketquestions | Discount ticket text, 8 hours, August to October | /tickets/low-income#what, #when | present | |
| /ticketquestions | Waiver consent text, "We are not babysitters" | /waiver#what, #no | present | |
| /discountapp | Airtable form embed appJecLYmP14QT8pS/shrbfmG6xHwe93zVd | /tickets/low-income#when | present | same embed, lazy loaded |
| /discountapp | Link to the same form, "fill out the form only one time" | /tickets/low-income head button and #when | present | |
| /children (redirect) | Airtable child ticket form appJecLYmP14QT8pS/shr6A84s5Pni9sTa3 | /kids head button and #how | present | page with the rules plus the same form link, instead of a bare redirect |
| /children | Prices $50 under 13, $100 for 14 to 17, double after Jan 1, rules for minors | /kids#ticket, #rules | present | |
| /links | "Children Tickets (closed)" while the form is open | /kids#how note | present | conflict kept, both shown |
| /rv (redirect) | Airtable RV pass form appJecLYmP14QT8pS/shr7fCQA1foUKr1gT | /vehicles head button and #rv | present | page plus the same form link |
| /rv | Priority list, no hookups, Arthur Lamb Road, apply by Nov 30, no questions on social media | /vehicles#rv | present | |
| /pumpouts (redirect) | tickets.theloveburn.com/pumpout27 | /vehicles#pumpouts | present | same target, with prices, days, zones |
| /ice (redirect) | tickets.theloveburn.com/ice27, which bounces to their home page | /vehicles#ice | changed on purpose | no link, says "opening soon" as their ticket page does |
| /waiver (redirect) | Waiver PDF | /waiver head button and #how | present | copy hosted here: /files/love-burn-waiver.pdf |
| /survivalguide | GPS check-in address, Arthur Lamb Road, "pending a new update" | /getting-there#where | present | quoted |
| /survivalguide | Google Maps place link | /getting-there#where | present | same URL |
| /survivalguide | Bikes, bike share, scooters, lithium note, D-Lot towing | /getting-there#wheels, #driving | present | |
| /survivalguide | Mobility scooters and wheelchairs welcome, service dogs with paperwork | /accessibility | present | |
| /survivalguide | Earplugs on the packing list | /sound#sleep | present | |
| /gatehours | Arrive before Placement closes, late arrival D Lot rules, NIPS | /getting-there#when, #driving | present | full hours table is on /schedule (other batch) |
| /gatehours | Arrival guide image file | /getting-there#when | present | copy hosted here: /files/love-burn-2027-arrival-guide.png |
| /handbook (Drive PDF) | Sound policy: quiet 3 AM to 10 AM, 50 dB at 25 ft, two warnings | /sound#policy | present | labeled 2026 as in the handbook |
| /handbook (Drive PDF) | Accessibility Team: Mobility Check-in Station, shuttle flags, accessible camping | /accessibility#known | present | |
| /themecampupdates | "can NOT change from a Small Sound Camp to Large Sound" | /sound#classes | present | |
| /consent | Sound policy breach is grounds for removal | /sound#policy | present | |
| /faq (404) | none | /faq | changed on purpose | new page, every answer drawn from ticketquestions, store, survivalguide, dmv, children, gatehours |
| /accessibility (404), /sound (404) | none | /accessibility, /sound | changed on purpose | new short pages, only their published lines |
| /volunteer | "We Love Volunteers", shifts open for ticket holders, ticket in hand, no sales at gate | /volunteer (lede, #signup, #ticket) | present | |
| /volunteer | Three sign-up steps (register, SHIFTHAPPENS email, pick shifts), ticket number starts 01H | /volunteer#signup | present | Steps load late on their page; still in their HTML today |
| /volunteer, /signup, /vol | Volunteer Sign Up button -> https://signup.com/group/41483544022 | /volunteer head button and #signup | present | Links straight to SignUp.com |
| /volunteer, /handbook | Volunteer Handbook button -> Drive PDF 1P3_-HH-SxEIuaMP_w3bfo0CDAnOjk4Kw | /volunteer#signup, /volunteer/handbook | present | |
| /volunteer | Ticket Info button | /volunteer#signup -> /tickets | present | |
| /volunteer, /esd | "ESD & Medical Volunteers Only, Coming Soon" -> Google Form 1FAIpQLSfwsRWHr... | /volunteer#medical | present | Same "coming soon" wording kept on the button |
| /volunteer | "ESD & Medical Volunteers Only" -> https://forms.gle/rw3mFteDeaUq97so8 | /volunteer#medical | present | |
| /volunteer | "Questions? email volunteers@" link -> Drive file 13Kl4xLchmX47i6QT4zXoG_0lA7ptCMxc | /volunteer#signup callout | present | Both the mail address and the Drive file |
| /volunteer | Instructions image "Click Image to Download Instructions" | /volunteer#signup -> /files/volunteer-signup-instructions.jpg | present | Copy hosted here |
| /volunteer | Airtable volunteer form embed app295LFBgSXYdxuQ/pagq09hpV66wRQKuc/form | /volunteer#interest | present | Lazy embed, folded |
| /volunteer | "Meet The Hearts Behind Love Burn" leads chart embed shrvRDugnDzc6bYmm | /volunteer#leads | present | Lazy embed, folded; also due on /about |
| /volunteer | Video 6ETquq0kips (Love Burn Aftermovie 2023) | /volunteer#video | present | |
| /volunteer | Three volunteer photo cards | /volunteer hero, section images | present | |
| /volunteer | "Want To Be An Apprentice???" heading | none | changed on purpose | Bare heading with no text or link on their page |
| /handbook | LB27 Volunteer Handbook PDF (12 pages, updated 11/16/2026) | /volunteer/handbook head button and #welcome | present | Page keeps a few handbook lines: perks, rule one, directory, sound policy as printed |
| /artsubmissions | "Art Applications Now CLOSED", 429+ proposals, committee reviewed | /art-grants lede, #dates | present | |
| /artsubmissions | Yearly counts 2022 to 2027 (incl. both "229+ Granted" and "Offered 277+ Grants") | /art-grants#counts | present | Shown beside the finances page counts; conflicts left as printed |
| /artsubmissions | "Let's create even more art and magic for February 5-8, 2026!" | none | changed on purpose | Stale line naming last year's dates |
| /artsubmissions | Special Notice (no offer valid until official Offer Notice) | /art-grants#rule | present | Quoted whole |
| /artsubmissions | "2027 Art Spreadsheet" -> /artsheet (Airtable shrmC2c2rhYNK4v0V) | /art-grants#see | present | Direct Airtable link |
| /artsubmissions | Love Burn Art Gallery link + embed shr1OeKiEhpUKIwkf | /art-grants#see | present | Lazy embed |
| /artsubmissions | Video rbZUW7awZ6Q | /art-grants#see | present | |
| /artsubmissions, /artproposals | art@theloveburn.com | /art-grants#dates, #see | present | |
| /artproposals | "2027 ART PROPOSALS CLOSED" + Airtable form pag1ytRqyhwaXdZTE | /art-grants#dates | present | Button labeled CLOSED, same form URL |
| /themecamp2026 | Registration SUBMISSIONS CLOSED September 30, 2026; updates only, no new registrations | /camps/organize lede, #updates | present | |
| /themecamp2026 | What are Theme Camps, TCO definition | /camps/organize#what | present | |
| /themecamp2026 | Note about DTCs | /camps/organize#tickets | present | Quoted whole |
| /themecamp2026, /contact | "Redeem DGS Now" -> https://loveburn.ticketspice.com/loveburn | /camps/organize#tickets | present | |
| /themecamp2026, /tcupdate, /themecampupdates | "Theme Camp Updates Only" form pag3DaYcRKlEtyEhn | /camps/organize head button, #updates | present | |
| /themecampupdates | "Theme Camp Registration Form" pagLWYyown8JH8Vwh | /camps/organize#updates note | present | Linked, with "submissions closed" beside it |
| /themecampupdates | Five update questions; what Placement cannot change; small to large sound; late members to Open Camping | /camps/organize#updates | present | |
| /themecamp2026 | ZONE Map link (/zonemap) | /camps/organize#updates -> /map | present | Map page owns the image |
| /themecamp2026, /heavyequipment, /sopp | SOPP Google Site link | /camps/organize#updates, #build, #heavy; /sopp | present | |
| /themecamp2026 | "Was your theme camp submitted? Check here" + 2 Airtable embeds (shr7zB5ch5Gp7TZsz, shrmiTuHTK1LEIFQj) | /camps/organize#list | present | Lazy embeds, folded. Which of the two is the "list" and which the "spreadsheet" is my guess from page order |
| /themecamp2026 | Video WALbrflh6_0 | /camps/organize#list | present | Title could not be read (YouTube refused); labeled "Theme camp video" |
| /heavyequipment | "Form coming soon", what the form does, no guarantee | /camps/organize#heavy | present | Same "coming soon" |
| /links | Service Provider Alliance Temporary Pass Request (Airtable shrRsLyMdH7CK4qj8) | /camps/organize#build | present | Also belongs on /links |
| /workshops | TC listing and TC events in Dust (edit.dust.events) | /camps/organize#build | present | Also on /workshops |
| /ticketquestions | Builders and Work Access Pass, DTC rules, Early Bird redeem date | /camps/organize#build, #tickets | present | |
| /sopp | Redirect (today: to their camp page, where the SOPP link is) | /sopp | changed on purpose | Short page: what it is, who reads it, the Google Site link |
| /dmv | Mission, what a mutant vehicle is, no on-site registration, impound | /mutant-vehicles#what | present | |
| /dmv | ">> 2027 Applications Now Open <<", October 2026 to Jan 11, 2027 | /mutant-vehicles lede, #steps | present | |
| /dmv | Golf carts, deliveries, deadline | /mutant-vehicles#golf-carts | present | |
| /dmv | Onewheels, bikes, e-bikes, 5 MPH | /mutant-vehicles#small-wheels | present | |
| /dmv, /dmvguide | DMV guide on Drive 122q3ToAZJw1MxvR1ILmsTGRaEei59Wuj | /mutant-vehicles#steps | present | |
| /dmv | "Download the PDF Guide" (GoHighLevel storage PDF) | /mutant-vehicles#steps -> /files/love-burn-dmv-guide.pdf | present | Copy hosted here |
| /dmv | "RV & Large Vehicle Pass: Yes, I need an RV Pass" -> Airtable shr7fCQA1foUKr1gT | /mutant-vehicles#small-wheels | present | |
| /dmvguide | 4-stage process, LBDMV hours (Wed 6-9pm, Thu 12-8pm, Fri 12-5pm), application notes, mutation minimum | /mutant-vehicles#steps, #apply | present | |
| /dmvapplication, /dmvapp | Airtable DMV application embed + "open in Airtable directly" | /mutant-vehicles#apply | present | Lazy embed, folded; direct link below it |
| /dmv | dmv@theloveburn.com | /mutant-vehicles head, #help | present | |
| /dmv | Art car photos with credits | /mutant-vehicles gallery, #gallery | present | |
| /firecircle | Google Form (Theme Camp Fire Circle Registration) | /fire#register | present | fbclid tracking query dropped |
| /fireperimeter | Google Form (Fire Performer & Fire Safety Volunteer Signup) | /fire#register, #volunteer | present | |
| menu | "Submit Flame & Fire Effects" https://forms.gle/o5Pi9EDYLVqkJaer5 | /fire#register | present | |
| menu | "Flame Effects Registration" -> /links | /fire | changed on purpose | Their label lands on a general link list; ours lands on the fire page with the three forms |
| /links | "These links help you bring your fire magic to the island" | /fire lede | present | |
| /consent | Fire lines in the code of conduct | /fire#rules | present | |
| (none) | Take part index | /participate | changed on purpose | No such page on theirs. Every row restates a state shown on one of their pages; contacts and WhatsApp line from /links |
| /survivalguide | Intro, "excuse (enjoy) any sarcasm" | /guide#first | present | shortened |
| /survivalguide | Link: Review Survival Guide (Google Doc) | /guide#first | present | same URL |
| /survivalguide | Video: Love Burner Survival Guide (Tpotg8u-wrA) | /guide#video | present | lazy frame |
| /survivalguide | FAQ reminder | /guide#before | present | links /faq |
| /survivalguide | When, time off, map link | /guide#before | present | map link goes to /map |
| /survivalguide | Tickets, waiver, ID, lock screen photo, bar code name match | /guide#first, #before | present | |
| /survivalguide | Children: ticket and legal ID, birth certificate, responsible parenting | /guide#gate, #inside | present | |
| /survivalguide | Clothing optional zones 5 to 8, no public intercourse | /guide#pack, #inside | present | |
| /survivalguide | GPS: Arthur Lamb Road, Miami FL 33149, "pending a new update", Google Maps place link | /guide#gate | present | same Maps URL |
| /survivalguide | Volunteer button and text | /guide#first, #before | present | goes to /volunteer |
| /survivalguide | Label everything | /guide#before | present | |
| /survivalguide | Transportation: bikes, bike share, scooters, lithium note, art cars via DMV | /guide#inside, #pack | present | DMV link goes to /mutant-vehicles |
| /survivalguide | Packing list (sleep, cover up, feed, protection, hygiene, dark, misc, safety) | /guide#pack | present | grouped in five bring/leave pairs, fewer words |
| /survivalguide | Face masks and PPE, CDC guidelines | /guide#inside | present | |
| /survivalguide | No pets, service dogs with paperwork | /guide#first, #pack | present | |
| /survivalguide | Lost and found (lost, found, theme camp found items, shipping at your cost) | /guide#inside, #leaving | present | |
| /survivalguide | Towed vehicles go to D-Lot with a fee | /guide#leaving | present | |
| /ice, ticket store | Ice: "CASH for ICE"; ice orders "opening soon" | /guide#inside | present | their /ice link dead-ends at their home page, so no link; says "opening soon" as theirs does |
| /lnt | Redirect to Google Site "MOOP map check out" | /leave-no-trace head button and #camps | present | same URL |
| /principles, store, /ticketquestions, /survivalguide, /consent | Leave no trace lines (no trash cans, wipes, land damage list, wildlife) | /leave-no-trace | present | quotes |
| /links | Find your playground: art proposals, theme camps, FB group for campmates, theme | /links#playground | present | art link goes to the Airtable proposal form (their /artproposals target) |
| /links | Tickets, RV passes, DMV, Children tickets (closed), consent | /links#tickets | present | final targets: ticket store, RV Airtable form, child Airtable form. "(closed)" label kept while the form is open, as on theirs |
| /links | Volunteer text, team list, Sign up to volunteer | /links#belong | present | SignUp.com group URL |
| /links | Fire circle registration, fire performer and safety signup | /links#create | present | Google Forms, fbclid tracking dropped from the fire circle URL |
| /links (menu) | Submit Flame & Fire Effects (forms.gle/o5Pi9EDYLVqkJaer5) | /links#create | present | |
| /links | Read SOPP | /links#create | present | goes to the SOPP Google Site (their /SOPP now redirects to the camp page that links it) |
| /links | Deliveries: Service Provider Alliance Temporary Pass Request (Airtable) | /links#create | present | same URL |
| /links | Who to contact: tickets@, volunteers@, placement@, ops via tickets@ | /links#contact | present | their page prints "placement @" without the domain; shown as placement@theloveburn.com |
| /links | Facebook, Instagram, YouTube, WhatsApp groups by email | /links#channels | present | |
| menu | App iPhone, App Android, APP DUST, Privacy Policy App | /links#apps | present | Play link without the fbclid tracking |
| menu | FB Burgin Group for Newbies | /links#playground | present | |
| /volunteer-team | "The Org" intro text | /about#who | present | |
| /volunteer-team | Airtable leads chart embed (shrvRDugnDzc6bYmm) | /about#who | present | same public view, lazy loaded |
| /volunteer-team | Volunteer spotlight, "Send us News and Highlights" | /about#spotlight | present | goes to /news |
| / (home) | What is Love Burn, mission, not a festival, volunteer-run, thank-you line | /about#what, #spotlight, #run | present | |
| / (home), /principles | Burning Man notice (no longer affiliated as of 2024) | /about#status, /principles#where-from | present | |
| /fulldisclosure | Update Meetings line | /about#run | present | |
| /principles | Intro, Larry Harvey 2004, burningman.org link, notice | /principles#where-from | present | |
| /principles | Video with Prosperity (M06QNlY8IcA) and "ignore the Dates and Theme" note | /principles#video | present | |
| /principles | The 10 Principles, full text | /principles (one poster each) | present | |
| /principles | Consent as added principle | /principles#consent | present | detail on /consent |
| /principles | Flashback videos (f23H2u5D7cE, LACJo8uUkbw), YouTube link | /principles#flashback | present | |
| /principles | "Volunteering" link signup.com/go/aiDcCuM, thank-you line | /principles#flashback, #communal-effort | present | same URL |
| /consent | Tea and Consent video (Exobo1GmYjs) and its note | /consent#video | present | |
| /consent | Always get consent, no means no, when yes is yes | /consent#ask-first, #no-means-no | present | |
| /consent | Waiver consent, what happens if you do not consent | /consent#conduct | present | links /waiver |
| /consent | Basic Code of Conduct | /consent#conduct | present | |
| /consent | Removal at the discretion of production | /consent#removal | present | |
| /consent | Note to participants, Principle Zero, 11th Principle | /consent#note, /principles | present | |
| /consent | Enthusiastic consent list, FRIES | /consent#more-than-sex, #fries | present | |
| /consent | If you need help: 24 hour resources, Ranger Station, COC Station, producers with radio | /consent#help | present | |
| /consent | Notice: sales or entry may stop | /consent#note | present | |
| /consent | Old gate hours (2022, 2023) and ticket policy block seen in the earlier read | /consent#conduct links /schedule | changed on purpose | stale years; gone from today's crawl text; the 2027 hours are on /schedule |
| /consent (menu "File A Report") | File A Report text: find a Ranger; email volunteers@ | /report | present | no form, as on theirs |
| /fulldisclosure | Founder's letter (Prosperity), full text incl. ticket funds paragraph and mission line | /finances#letter | present | |
| /fulldisclosure | Art Impact: proposals and grants by year 2020 to 2026, "1,584 proposals, 1,000 projects" | /finances#grants | present | Conflicting counts from /artsubmissions (2025, 2026, 2027) shown beside theirs, as before |
| /fulldisclosure | 11 finance PDFs (2024, 2023, 2022, 2020, 2019, 2018, 2017, 2016, 2015, Fundraiser 2015, 2014 Budget) with their labels and event notes | /finances#reports | present (copy hosted here) | /files/finances-*.pdf from lib/files.json |
| /fulldisclosure | "2026 Event Finances PDF" and "2025 Event Finances PDF" links | /finances#reports | present | On their site these open the 2024 and 2023 files. Kept the same, with a one-line note saying which file opens |
| /fulldisclosure | "No Event Occurred in 2021 due to Global Pandemic." | /finances#reports | present | |
| /fulldisclosure | PARTICIPATE: Update Meetings, email Volunteers@, thanks to volunteer teams | /finances#participate | present | |
| /fulldisclosure | "Volunteering" button -> https://signup.com/go/aiDcCuM | /finances#participate | present | |
| /fulldisclosure | Figures inside the 2023 and 2024 report PDFs | /finances#numbers | present | Table copied from their PDFs, folded |
| /newsletters | "Follow Us On Instagram for Latest Updates for Love Burn 2026. Updated 10/13/2025" + Instagram profile | /news#latest | present | Instagram feed frame replaced by a link to the same profile (changed on purpose: frame is heavy and blocked without login) |
| /newsletters | "YouTube Page" link (youtube.com/loveburn), "Newsletters are Old School. Video is the new everything star." | /news#latest, lede | present | |
| /newsletters | 2025 videos text, past videos text, 4 videos (Qqr6Igp5zmc, BxfcV_l5dj8, CcH8wCUG0Ek, poPhv_FruBA) | /news#videos | present | Lazy loaded |
| /newsletters | 2024 Starlogs 1 to 9, same links (1 to 4 services.leadconnectorhq.com, 5 to 9 beta.services.msgsndr.com; 9 opens the same letter as 8, as on theirs) | /news#starlogs | present | The beta.services.msgsndr.com host returned 502 on 12-07 earlier; kept their exact URLs for parity |
| /newsletters | "Send Us Your Event Worthy News" -> /newsletter-submissions | /news#submit | present | |
| /newsletters | CONTACT FORM "Get Updates or Have Questions?" (native GoHighLevel form, id c0fksYxLa8lvzvY1Gjzp: first, last, email, phone, comments) | /news#updates | present | Same form, framed from https://api.leadconnectorhq.com/widget/form/c0fksYxLa8lvzvY1Gjzp (200 on 12-07). Submissions go to their GoHighLevel list exactly as today. This IS the newsletter sign-up; needs their GHL account to stay open |
| /newsletters | FAQ: pets, service animals (ADA link https://www.ada.gov/service_animals_2010.htm), comfort animals | /news#animals | present | |
| /newsletters | What is Love Burn / mission / volunteer-run / tickets required block (names February 13-16, 2025) | /contact#what | changed on purpose | Repeated boilerplate; the current-year version from /contact is shown once. The 2025 dates line is dropped as stale |
| /newsletters | Join Our FB Community, Join Our FB Group | /news#latest | present | |
| /newsletters | "Visit the FAQ" -> /contact | /contact, /faq | changed on purpose | Their FAQ link goes to the contact page; ours has /faq |
| /newsletter-submissions | Airtable form embed appLcEusZjNNvB0mi/shrIP4597hYhHed1Q, "Have News or something to share?" | /news#submit | present | Embed + button out |
| /newsletter-submissions | Ticket questions email, 11am to 11pm EST | /news#submit | present | |
| /logos | Usage rules (gifts and art only, any font, not for sale, mission line), trademark line | /media#rules | present | |
| /logos | Google Drive link to logos (folder 1hsz9Uc2NQb2iI4kpAkWxBs3NnJB9YyT2) | /media#rules, head button | present | |
| /logos | Flame design PNG note | /media#graphics | present | Text kept; file is in their Drive folder |
| /graphics | Logo and name usage policy (IP, two objectives, trademark) | /media#graphics | present | |
| /graphics | 2027 SHOWTIME graphics + "Get Files on Google Drive" | /media#graphics, gallery | present | |
| /graphics | Past graphics sets 2026, 2025, 2024 (Scott Stewart, mrscottland.com), 2023 (Dima Yastronaut, yastronaut.com) | /media#graphics, gallery band | changed on purpose | Their page shows about 70 images with 13 full-size PNG/JPEG links on their file host. Ours shows one piece per year (5 images) and links their Drive folder. The 13 direct file links are not individually hosted here |
| /graphics | Video https://youtu.be/dBZbyWwp5DY | /media#graphics | present | Link and player |
| /graphics | "If you created a cool graphic ... email art@theloveburn.com" | /media#graphics | present | |
| /videos | 16 videos: 2025 after movie + 5 daily recaps, 2024 after movie + 5 days, 2023 after movie + 3 recaps | /media#videos | present | Grouped by year, lazy loaded |
| /videos | "Follow on YouTube: @LoveBurn" (youtube.com/@LoveBurn/videos), Facebook page line | /media#videos | present | |
| /videos | What is Love Burn / mission / rules / artists blocks, "Submit Art", "Get Updates" buttons | home, /new-here, /art-grants | changed on purpose | Repeated home-page boilerplate, not repeated on the media page |
| /donation-998281 | "DONATE TO THE ART", "PREFER PAYPAL? HERE IS PAYPAL LINK" -> paypal.com/paypalme/loveburn | /donate#what, head button | present | |
| /contact | "Questions: EMAIL tickets@theloveburn.com. The email team responds from 11am to 11pm EST." | /contact lede, #who | present | |
| /contact | What is Love Burn, event dates and Monday exodus, tickets required, mission, volunteer-run | /contact#what | present | |
| /contact | Ticket site link https://loveburn.ticketspice.com/loveburn | /contact#who | present | |
| /contact | Join Our FB Community, Join Our FB Group | /contact#community | present | |
| /contact | Gate hours blocks dated 2022 and 2023 (in the earlier read; not in today's crawl text) | /schedule | changed on purpose | Stale years. Contact points to /schedule, which carries the 2027 hours from /gatehours |
| /contact | "Get Updates or Have Additional Questions? Scroll to bottom for Contact Form" | /contact#who -> /news#updates | changed on purpose | No form renders on their contact page today; ours links to the same updates form on /news |
| /links (who to contact) | tickets@, volunteers@, placement@, OPS via tickets@, WhatsApp groups via volunteers@ | /contact#who, #community | present | Also art@ and dmv@ (from /artproposals, /dmv) |
| /feedback | Redirect to Airtable form appLcEusZjNNvB0mi/shrIP4597hYhHed1Q | /feedback#form, head button | present | Button out plus the same form framed on the page |
| /privacy_policy | Full policy text, effective January 7, 2021, incl. addendum (GDPR, analytics, advertising, payments, children) | /privacy (26 folded sections) | present | Word for word, generated from the crawl text. Two long dashes in one sentence replaced by commas |

## 4. Lines taken off the new site because their site does not say them

These were written or inferred in earlier cards. None is on theloveburn.com today, so none is on the replacement.

- /history: the year by year table 2014 to 2022 (dates and themes from Wikipedia, Burning Man regional pages and other outside sources), "first Love Burn ran February 14 to 16, 2014", the park history paragraph (opened 1945, National Register 2002, 82 acres), the 2015 "official regional" row and the Burning Man Journal source. None of it is on their site today.
- /history, /map, /art, /camps, /workshops, /new-here, /schedule: every "Not published yet" box (11 in total).
- /art and /camps: "In this concept it becomes a directory you can search" and "needs a yes first". Replaced by their live Airtable views.
- /map: "Finding things on site" list and "Zone numbers can move between years" (our advice). "RVs are placed on Arthur Lamb Road" row (belongs on /vehicles).
- /theme: our paraphrase of the essay ("The essay is about people making things..."), the "How to show up for it" steps (our advice), "For 2027 it is a heart in a top hat".
- /workshops: "Love Burn does not write the program", the Find a host / Get it listed / Say what is in it steps, the art tours, Kidsville and burn nights rows (not on their workshops page).
- /new-here: "Cash for ice. Small bills." row, "good chance of rain", "It is the fastest way to meet people", "the site is flat", "Price read December 7".
- /camps: "Each camp is led by a TCO... nobody is paid", "Ask first / Read the room / Leave it cleaner" guest rules we wrote, the December 6 camp code line.
- /schedule: "do not plan to turn up at night", "Buy before January 1 to be safe", "Love Burn gives no calendar date".
- All 22 "Not published yet" blocks on these nine pages.
- /getting-there: the park's own street address (4020 Virginia Beach Drive) and link to the park website (not on their site).
- /accessibility: the whole "What nobody has published" section (surfaces, toilets, shuttle access, quiet space, cold medication, named contact) and our notes on paperwork and cart decoration.
- /sound: "Treat it as the working rule until a 2027 version is out", the three-step warning list we built from one handbook line, "Pack both. A sleep mask is on their list too."
- /kids: "does not say what a 13-year-old pays", the share-the-parenting tip, the line about camps marking themselves everyone-welcome or adult-focused, Kidsville 2027 schedule note.
- /tickets/low-income: notes that the window has passed and what they do not say; "20 hours earns a discount next year" aside; "Nothing is collected on this concept site".
- /tickets: notes on OMG cap and transfer date; "Nobody gets a free volunteer ticket, so please don't ask"; "read December 7" stamps.
- /vehicles: note on late RV requests; "vehicles may only enter during set hours, never during celebrations" (replaced with the gatehours line); 2027 parking and shuttle note.
- /waiver: "liability release" gloss, the "By entering, you accept responsibility" paraphrase, the concept note about setting the waiver as a page.
- /faq: wind and rain line, "no trash cans", "buy before January 1 to be safe", 13-year-old note.
- All 12 "not published yet" notes on these pages (2028 opening dates, burn nights and times, the fire rules, live shift fill counts, camp teardown date, which grant counts are right, SOPP text, handbook parts only in the PDF).
- Three "Try the concept ..." buttons to /start and the notes about "this concept" and "the official site".
- /participate: "Nothing is for sale and nobody is paid to entertain you..." and "So bring something..." (our words); "States read December 7" fact; Open Camping, LNT and donate bullets we wrote.
- /volunteer: department grouping (Front door, Safety, Build and run...), our own grouping of the handbook directory; "ESD runs two medical stations" intro; "Most of the leads give hundreds of hours" (that line belongs to /about, from /volunteer-team).
- /volunteer/handbook: "This page carries the parts we could read", Quartermaster and art tour notes sourced from other pages, the 2026/2027 sound caveat.
- /art-grants: HeARTery art tour times (from SignUp.com, not their site), "Linked so you know where it will reopen", "Two pages do not agree" commentary, research-notes source.
- /camps/organize: "The TCO registers the camp, speaks for it, gets the codes", "Placement is based on camp tickets registered" advice, sound-class step linking /sound, teardown-date and gate-hours caveats.
- /mutant-vehicles: "Mutate it: a bare golf cart does not pass" step (replaced by their own 4 stages).
- /fire: "Love Burn builds an Effigy and a Temple... Stay behind the line", "Fire Perimeter counts toward the 4 hours", "You need a ticket before..." note.
- /sopp: Google sign-in warning (their link opened without a stated login rule today; not verified either way), "Anyone with a power question, before they write in".
- guide: gate "General entry Thu 10 AM" and "Off site Mon 5 PM" rows as own facts (now point to /schedule); power and RV hookup row; 5 mph line; kids midnight curfew; "link comes by email" waiver line; "Take nothing but memories" handbook quote; Dust and /sound pointers; the "not posted" gate hours note.
- leave-no-trace: our definition of MOOP; "single-use", "costumes that shed", "someone else will clean it up"; "wipes go in your own trash bag"; the unknown block on 2027 check-out steps.
- links: rows to pages their /links does not list (parking, kids page, waiver, map, workshops, art grants, run a camp, survival guide); art@ and dmv@ rows (not on their /links); tickets@ office hours; the RV form quote about social media; status chips.
- about: Burning Man Journal link and the 2015 regional and October 2024 timeline; "every edition found in the record"; producers row and department list from the handbook; two unknown blocks; "we have not copied names here"; "Company" head fact.
- principles: handbook quote under Radical Inclusion; our Gifting line; "There will be a quiz"; "Added by Love Burn" notes reworded to their text.
- consent: Sanctuary, Consent team in the Greeter tent, ESD stations rows (handbook, not on their page); wristband line; unknown block on the 2027 map.
- report: the whole concept form; station list from the handbook; Ranger report site row; "what to report" list we wrote; two unknown blocks.
- finances: "Everyone buys a ticket, and the event is run by volunteers. Today's prices..." (ours); the two `unknown` notes (2025/2026 reports unreadable; when update meetings happen); "Grants are more than cash" paragraph (duplicate of the letter).
- news: the "2027 so far" date list (assembled by us from other pages, not on their news page); the concept sign-up form and "On a rebuilt site" text; "They are still a good read"; the `unknown` about no 2025 to 2027 newsletters.
- media: yes/no summary we wrote; "The mark changes every year..." and "This concept uses their marks untouched" paragraphs; "The same thinking covers photos of people" line.
- donate: "Their donate page says one thing in capitals..." paragraph, ticket-store donation line, tax-deductible `unknown`, the numbers band.
- contact: the concept contact form and "On a rebuilt site" text; "Before you write" advice list (ours); response-time `unknown`; per-address notes we inferred; the "avoid asking on social media" quote (it comes from inside the Airtable RV form, not a page).
- feedback: concept form, "How it could work here", Ranger report site line (named only inside the Airtable form, and the address did not load), "Want to make it better?" quote (from 2023 gate hours text no longer rendered).
- privacy: the whole concept-site note (analytics, cookies, hosting, links out) and the `unknown` about needing a new policy.
