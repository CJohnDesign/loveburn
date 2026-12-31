# Airtable is the data source

Every list on this site comes from Love Burn's Airtable and is shown as our own pages. No Airtable frames. Forms are the exception: they stay in Airtable, because the answers belong there.

| Page | Airtable list | Our file |
|---|---|---|
| `/camps`, `/camps/<name>` | Theme camp list and spreadsheet | `lib/camps.json` |
| `/art`, `/art/<name>` | Art list and gallery | `lib/art.json` |
| `/crew` | Volunteer leads | `lib/crew.json` |
| `/workshops` | Workshops, music and dance, calendar | `lib/events.json` |

## Bring in changes

The site holds a copy. An edit in Airtable shows here after the next import.

    node scripts/airtable-pull.mjs     # words and pictures
    node scripts/airtable-sheet.mjs    # LOOK at every new picture
    node scripts/og-airtable.mjs       # share images for new or changed pages

Then commit and push. They need Playwright (`npx playwright install chromium`).

**Look at every new picture before you push.** People upload whatever they like. On the first import one camp's pictures included a private document.

## Rules

- **Addresses do not change.** Each is tied to its Airtable record. A renamed page keeps working and the old address redirects. No year in the address. Run-together names redirect too: `/camps/consciouscabaret`.
- **Only this year.** The lineup imports events dated this year (`YEAR` in the script) and says "Coming soon" when there are none. An old list is never shown as current.
- **Duplicates merge.** One that leaves its list keeps its page, marked as past.
- **Camps say "Applied for 2027"** until Placement approves them, and stay out of Google until then.
- **Contact details are removed** from what camps and artists wrote. Home towns and personal histories of the crew are not imported.

## By hand, in `content/airtable.json`

- `hide`: Airtable file ids that never go on the site, with the reason.
- `center`: portraits to crop from the middle.
- `camps`: per camp, `about`, `approved`, `lead` (the picture that opens the page), until Airtable has fields for them.
