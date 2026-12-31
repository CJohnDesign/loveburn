# Theme camp pages

`/camps` is a wall of every camp. Each camp has its own page at `/camps/<name>`, for example `/camps/conscious-cabaret`.

## Where it comes from

Love Burn's own Airtable lists (theme camps and art), the same public views the site used to embed. The team keeps editing Airtable. To bring changes in:

    node scripts/camps-pull.mjs    # camps, art, pictures -> lib/camps.json, public/camps
    node scripts/og-camps.mjs      # a share image for each new or changed camp

Then commit and push. Both need Playwright (`npx playwright install chromium`).

**Look at every new picture before you push.** Camps upload whatever they like. On the first import, one camp's pictures included a private document.

## Rules

- **Addresses do not change.** Each is tied to the Airtable record. A renamed camp keeps its page and the old address redirects. No year in the address.
- **`/camps/consciouscabaret` works too.** It redirects to the address with the hyphen.
- **Duplicates merge.** Two entries with the same name become one camp.
- **A camp that leaves the list keeps its page**, marked "Past camp".
- **"Applied for 2027".** Every page says so until Placement approves the camp.
- **Search engines.** A camp page is hidden from Google until the camp is approved, has a description, and has a picture (`campInSearch` in `lib/camps.ts`).

## By hand, in `content/camps.json`

- `hide`: Airtable file ids that never go on the site.
- `camps`: per camp, `about` (description), `approved` (true or false), `lead` (the picture that opens the page). These move to Airtable once it has fields for them.
