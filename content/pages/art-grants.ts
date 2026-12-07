import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Art grants. What gets funded, deadlines, counts by year, support beyond cash.
export const page: PageDoc = {
  path: "/art-grants",
  lede: "2027 art proposals are closed. 429+ came in, and the Art Committee has reviewed them.",
  chip: { label: "Closed for 2027", kind: "closed" },
  headFacts: [
    { k: "Proposals for 2027", v: "429+" },
    { k: "Early deadline", v: "July 31, 2026" },
    { k: "Final deadline", v: "September 15, 2026" },
  ],
  gallery: {"title": "The call is out", "kicker": "Their 2027 poster", "items": [{"name": "poster-calling-artists", "alt": "The Love Burn 2027 SHOWTIME! Calling Artists poster: submit interactive art proposals, with deadlines and a photo of a lit ring sculpture.", "caption": "Calling Artists poster by Love Burn, 2027. For the dates, trust the text on this page."}, {"name": "art-awarded", "alt": "Four photos of funded art: a fire sculpture, a flaming figure, a unicorn of light and a striped tent with a band.", "caption": "Interactive art awarded, their collage. Photo: theloveburn.com. No credit shown."}]},
  grammar: "editorial",
  sections: [
    {
      id: "funds",
      title: "What gets funded",
      blocks: [
        {
          t: "p",
          text: "Love Burn's mission is to grow a happy, prosperous community that encourages small to large-scale interactive art. They ask three questions of every proposal.",
        },
        {
          t: "facts",
          rows: [
            { k: "Interactive", v: "Can participants interact with the art?" },
            { k: "Connect", v: "Is there an active team willing to help create the art?" },
            { k: "Inspire", v: "Does the art offer innovative concepts that inspire others?" },
          ],
        },
        {
          t: "callout",
          title: "2027 leans toward performance",
          text: "The theme is SHOWTIME!, and Love Burn says it is “setting aside a much-larger percentage of the art grants this year to help performance groups and live acts attend.” See the [2027 theme](/theme).",
        },
      ],
    },
    {
      id: "dates",
      title: "Dates for 2027",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Early deadline", v: "July 31, 2026", note: "Passed." },
            { k: "Final deadline", v: "September 15, 2026", note: "Passed." },
            { k: "Status", v: "Applications closed. Offers go out by email from the Art Committee." },
          ],
        },
        {
          t: "unknown",
          text: "Love Burn has not said when proposals open for 2028. The proposal form stays on the official site, marked closed.",
        },
        {
          t: "cta",
          items: [
            { label: "Proposal page on the official site", href: SOURCES.artProposals, kind: "outline" },
            { label: "Try the concept proposal form", href: "/start/art-grant", kind: "outline" },
          ],
          note: "Closed for 2027. Linked so you know where it will reopen. The concept form shows how a round could work here: it saves to the concept's database and reaches nobody at Love Burn.",
        },
      ],
    },
    {
      id: "rule",
      title: "The one rule about offers",
      blocks: [
        {
          t: "theirs",
          text: "Even if you have communicated at great length with any Love Burn Event Organizer(s), no offer is valid on any grant amount, size, placement or approval until it has been submitted as an application on this website and then is thoroughly reviewed, approved and offered via an official email Offer Notice by the official Art Committee. There are no exceptions to the rule.",
          by: "Love Burn, art submissions",
          href: SOURCES.art,
        },
      ],
    },
    {
      id: "support",
      title: "More than cash",
      blocks: [
        {
          t: "theirs",
          text: "In addition to providing Art Grants, we provide artists with additional support including propane, power, heavy equipment, transportation, food, tools, tickets, and even extra labor.",
          by: "Prosperity, Founder of Love Burn",
          href: SOURCES.finances,
        },
        {
          t: "list",
          items: [
            "Artist Sponsor codes go by email to approved proposals. One code buys one entry ticket. It does not include parking, and it must be redeemed before event week.",
            "For 2027 artist tickets and general tickets cost the same, so artists can focus on their art.",
            "Need heavy equipment? Asking is the first step and does not guarantee access. Their request form said “coming soon” on December 7, 2026. See [Run a theme camp](/camps/organize).",
          ],
        },
      ],
    },
    {
      id: "counts",
      title: "Grants by year",
      blocks: [
        {
          t: "numbers",
          items: [
            { value: "1,000", label: "projects granted, out of more than 1,584 proposals", source: SOURCES.finances },
            { value: "$1.42M", label: "in art grant value, cash and tickets, to 210 artists in the 2024 report", source: SOURCES.report2024 },
            { value: "$440K", label: "of that was cash art grants in the 2024 report", source: SOURCES.report2024 },
          ],
        },
        {
          t: "p",
          text: "Two of Love Burn's own pages print the yearly counts, and they do not agree for 2025, 2026 and 2027. Both are shown here as printed.",
        },
        {
          t: "table",
          caption: "Proposals received and projects granted, as printed on the art submissions page and the finances page. Read December 7, 2026.",
          head: ["Year", "Art submissions page", "Finances page"],
          rows: [
            ["2020", "Not listed", "140+ proposals, 84+ granted"],
            ["2022", "185+ proposals, 108+ granted", "185+ proposals, 108+ granted"],
            ["2023", "243+ proposals, 149 granted", "243+ proposals, 149+ granted"],
            ["2024", "351+ proposals, 210+ granted", "351+ proposals, 210+ granted"],
            ["2025", "310+ proposals, 210+ granted", "300+ proposals, 210+ granted"],
            ["2026", "326+ proposals, 226+ granted", "365+ proposals, 235+ granted"],
            ["2027", "429+ proposals. “Offered 277+ Grants” and “229+ Granted”", "Not listed yet"],
          ],
        },
        {
          t: "unknown",
          text: "Which 2025, 2026 and 2027 counts are right is for Love Burn to say. There was no event in 2021.",
        },
      ],
    },
    {
      id: "see",
      title: "See the art",
      blocks: [
        {
          t: "p",
          text: "HeARTery is the art team. Their sign up page lists art tours at 2 PM and 4 PM on Friday and Saturday. What is coming in 2027 is on [Art](/art).",
        },
        {
          t: "photos",
          items: [
            { name: "jellyfish", alt: "A tall jellyfish sculpture made of hanging strands of colored light, with people standing under it." },
            {
              name: "art-car-xuza",
              alt: "A mutant vehicle shaped like a huge skeletal creature's head with a glowing orange eye, lit in blue and purple at night.",
              credit: "XUZA by Mike Ceragioli. Photo: theloveburn.com.",
            },
          ],
        },
        {
          t: "contacts",
          items: [{ who: "Art lead", email: "art@theloveburn.com", note: "Questions about proposals and grants." }],
        },
      ],
    },
  ],
  sources: [
    { label: "Art submissions", url: SOURCES.art },
    { label: "Art proposals", url: SOURCES.artProposals },
    { label: "Finances page (Full Disclosure)", url: SOURCES.finances },
    { label: "2024 profit and loss report (PDF)", url: SOURCES.report2024 },
    { label: "2027 theme", url: SOURCES.theme },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Research notes, with the poster deadlines", url: SOURCES.research },
  ],
  next: [
    { label: "Art", href: "/art" },
    { label: "Where the money goes", href: "/finances" },
  ],
};
