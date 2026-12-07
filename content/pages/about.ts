import type { PageDoc } from "@/lib/content";
import { SOURCES, event } from "@/lib/facts";

// Who runs Love Burn. Grammar: chaptered editorial. Neutral on status.
const BMJ = "https://journal.burningman.org/2015/02/burning-man-arts/brc-art/artist-update-charlie-smith/";

export const page: PageDoc = {
  path: "/about",
  lede: "A volunteer-run camping event on Virginia Key, built by the people who come to it. Since 2014.",
  headFacts: [
    { k: "Since", v: "2014" },
    { k: "Where", v: event.venue },
    { k: "Run by", v: "Volunteers" },
    { k: "Company", v: "The Love Burn, Inc." },
  ],
  hero: { name: "bay-lookout", alt: "Two people in hats looking out over the bay from the shore, one pointing across the water." },
  grammar: "editorial",
  sections: [
    {
      id: "what",
      title: "What it is",
      image: { name: "heart-sculpture", alt: "A tall faceted red heart sculpture lit from inside, against the sky at dusk." },
      blocks: [
        { t: "theirs", text: event.what, by: "Love Burn, home page", href: SOURCES.home },
        { t: "theirs", text: `Our mission: ${event.mission}`, by: "Love Burn, home page", href: SOURCES.home },
        {
          t: "p",
          text: [
            "It is not a festival. Their words: “It is a community gathering of like-minded people.” There are no vendors, no animals and no whiners.",
            "Every edition found in the record has been at Historic Virginia Key Beach Park in Miami. The year by year list is on [History](/history).",
          ],
        },
      ],
    },
    {
      id: "who",
      title: "The hearts behind it",
      blocks: [
        {
          t: "theirs",
          text: [
            "When we hear the term “The Org”, we wonder who you are talking about.",
            "Most of us volunteer for hundreds if not thousands of hours per year to make this event happen. If you see us at Love Burn, wave, offer a hug or give us a High 5!",
          ],
          by: "Love Burn, Meet The Hearts Behind The Love Burn",
          href: SOURCES.volunteerTeam,
        },
        {
          t: "facts",
          rows: [
            { k: "Founder", v: "Prosperity", note: "She signs the letter on the finances page as “Prosperity, Founder of Love Burn”." },
            { k: "Producers", v: "Prosperity and Quantum Glen", note: "Named as producers in the 2027 volunteer handbook." },
            { k: "Art Director", v: "Jack Trash", note: "He signs the 2027 theme essay." },
            { k: "Company", v: "The Love Burn, Inc.", note: "“Love Burn is a registered trademark of The Love Burn, Inc.”" },
          ],
        },
        {
          t: "p",
          text: `The department leads are listed on the official site, in a chart you can filter by name. We have not copied names here. [Meet the leads on theloveburn.com](${SOURCES.volunteerTeam}).`,
        },
        { t: "theirs", text: "Our team is made up of amazing volunteers who contribute before, during and after the event.", by: "Love Burn, home page", href: SOURCES.home },
      ],
    },
    {
      id: "departments",
      title: "The departments",
      blocks: [
        { t: "p", text: "The 2027 volunteer handbook lists these teams. Each one takes volunteers." },
        {
          t: "list",
          items: [
            "**Arriving:** Greeters, Ticketing, Placement and Gate, Placement Concierge, Parking Navigation and Towing, Shuttles, Open Camping Maestro.",
            "**Safety and care:** Rangers, Consent, Sanctuary, ESD medical, Fire Perimeter, Accessibility.",
            "**Art and play:** Art (HeARTery), DMV, Kidsville.",
            "**Keeping it running:** Operations, DPW, Power, Production (HOT and PA), DTF (the Digital Tech Team: NOC, WiFi and mesh networks, and Discord), Quartermaster, Boneyard, Commissary, Ice, LNT, Volunteer Headquarters.",
            "**Also in the directory:** FAPS, FAST, PROBE Explorers.",
          ],
        },
        { t: "unknown", text: "What several of the short names stand for (FAPS, FAST, PROBE, HOT and PA). The handbook lists them without spelling them out in our notes." },
        { t: "cta", items: [{ label: "Volunteer", href: "/volunteer", kind: "solid" }] },
      ],
    },
    {
      id: "decisions",
      title: "How it is run",
      blocks: [
        {
          t: "p",
          text: [
            "Money is public. A profit and loss report for every year since 2014 is on [Where the money goes](/finances).",
            "Art grants are decided by the Art Committee, and no offer counts until it arrives as an official Offer Notice by email. See [Art grants](/art-grants).",
          ],
        },
        {
          t: "theirs",
          text: "You are welcome to attend or call in to our Update Meetings to learn more. The meetings are used to discuss art projects, costs, volunteer opportunities, principle education workshops, and upcoming events.",
          by: "Love Burn, finances page",
          href: SOURCES.finances,
        },
        { t: "unknown", text: "How decisions get made beyond that: who sits on which committee, and when the Update Meetings are held." },
      ],
    },
    {
      id: "status",
      title: "Love Burn and Burning Man",
      blocks: [
        { t: "p", text: `${event.status} It is inspired by the 10 Principles.` },
        {
          t: "facts",
          rows: [
            { k: "2014", v: "First Love Burn, at Virginia Key." },
            { k: "2015", v: "First year as an official Burning Man regional event.", note: `Per the [Burning Man Journal](${BMJ}), February 10, 2015.` },
            { k: "October 2024", v: "The affiliation ended.", note: "Love Burn’s notice: “Love Burn is no longer affiliated in any way with Burning Man Project as of 2024.”" },
            { k: "Today", v: "Independent.", note: "From the ticket store: “Neither Burning Man nor Black Rock City LLC is a producer or organizer of the event”." },
          ],
        },
        { t: "p", text: "The principles it asks you to live by are on [Principles](/principles)." },
      ],
    },
  ],
  sources: [
    { label: "Love Burn home page", url: SOURCES.home },
    { label: "Meet The Hearts Behind The Love Burn", url: SOURCES.volunteerTeam },
    { label: "Finances page", url: SOURCES.finances },
    { label: "2027 theme", url: SOURCES.theme },
    { label: "Volunteer handbook, 2027", url: SOURCES.handbook },
    { label: "Official ticket store", url: SOURCES.store },
    { label: "Burning Man Journal, February 10, 2015", url: BMJ },
    { label: "Research notes for this concept", url: SOURCES.research },
  ],
  next: [
    { label: "Where the money goes", href: "/finances" },
    { label: "History", href: "/history" },
  ],
};
