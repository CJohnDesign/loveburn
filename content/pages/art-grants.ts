import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Art grants. What gets funded, deadlines, counts by year, support beyond cash.
export const page: PageDoc = {
  path: "/art-grants",
  lede: "Love Burn 2027 art applications are now CLOSED. We received 429+ art proposals.",
  chip: { label: "Closed for 2027", kind: "closed" },
  headFacts: [
    { k: "Proposals for 2027", v: "429+" },
    { k: "Early deadline", v: "July 31, 2026" },
    { k: "Final deadline", v: "September 15, 2026" },
  ],
  gallery: {"title": "The call is out", "kicker": "The 2027 poster", "items": [{"name": "poster-calling-artists", "alt": "The Love Burn 2027 SHOWTIME! Calling Artists poster: submit interactive art proposals, with deadlines and a photo of a lit ring sculpture.", "caption": "Calling Artists poster, Love Burn 2027."}, {"name": "art-awarded", "alt": "Four photos of funded art: a fire sculpture, a flaming figure, a unicorn of light and a striped tent with a band.", "caption": "Interactive art awarded."}]},
  grammar: "editorial",
  sections: [
    {
      id: "funds",
      title: "What gets funded",
      blocks: [
        {
          t: "p",
          text: "We love interactive art! Our mission: grow a happy, prosperous community that encourages small to large-scale interactive art.",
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
          text: "“Love Burn will be setting aside a much-larger percentage of the art grants this year to help performance groups and live acts attend.” See the [2027 theme](/theme).",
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
            { k: "Status", v: "CLOSED. The Art Committee reviewed the hundreds of proposals. Offers come by official email Offer Notice." },
          ],
        },
        {
          t: "cta",
          items: [{ label: "2027 art proposals: CLOSED", href: "https://airtable.com/appZEXWPCFtaKm6NA/pag1ytRqyhwaXdZTE/form", kind: "outline" }],
          note: "The proposal form is on Airtable. Need help? Email the Art Lead at [art@theloveburn.com](mailto:art@theloveburn.com).",
        },
      ],
    },
    {
      id: "rule",
      title: "The one rule about offers",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: "Even if you have communicated at great length with any Love Burn Event Organizer(s), no offer is valid on any grant amount, size, placement or approval until it has been submitted as an application on this website and then is thoroughly reviewed, approved and offered via an official email Offer Notice by the official Art Committee. There are no exceptions to the rule.",
          by: "Love Burn, art submissions",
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
        },
        {
          t: "list",
          items: [
            "Artist Sponsor codes go by email to approved proposals. One code buys one entry ticket. It does not include parking, and it must be redeemed before event week.",
            "For 2027 artist tickets and general tickets cost the same, so artists can focus on their art.",
            "Need heavy equipment? The request form is coming soon. See [Run a theme camp](/camps/organize#heavy).",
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
            { value: "1,000", label: "projects granted, out of more than 1,584 proposals", source: "/finances" },
            { value: "$1.42M", label: "in art grant value, cash and tickets, to 210 artists in the 2024 report", source: "/files/finances-2024.pdf" },
            { value: "$440K", label: "of that was cash art grants in the 2024 report", source: "/files/finances-2024.pdf" },
          ],
        },
        {
          t: "p",
          text: "The yearly counts, as printed on the art page and on the finances page.",
        },
        {
          t: "table",
          caption: "Proposals received and projects granted, by year.",
          head: ["Year", "Art page", "Finances page"],
          rows: [
            ["2020", "Not listed", "140+ proposals, 84+ granted"],
            ["2022", "185+ proposals, 108+ granted", "185+ proposals, 108+ granted"],
            ["2023", "243+ proposals, 149 granted", "243+ proposals, 149+ granted"],
            ["2024", "351+ proposals, 210+ granted", "351+ proposals, 210+ granted"],
            ["2025", "310+ proposals, 210+ granted", "300+ proposals, 210+ granted"],
            ["2026", "326+ proposals, 226+ granted", "365+ proposals, 235+ granted"],
            ["2027", "429+ proposals. “Offered 277+ Grants” and “229+ Granted”", "Not listed"],
          ],
        },
      ],
    },
    {
      id: "see",
      title: "See the art",
      blocks: [
        {
          t: "p",
          text: "See art from Love Burn 2027. What is coming is on [Art](/art), with the [2027 art spreadsheet](https://airtable.com/appZEXWPCFtaKm6NA/shrmC2c2rhYNK4v0V).",
        },
        {
          t: "embed",
          title: "Love Burn Art Gallery: 429+ proposals received, 229+ granted",
          src: "https://airtable.com/embed/appZEXWPCFtaKm6NA/shr1OeKiEhpUKIwkf?viewControls=on",
          open: "https://airtable.com/appZEXWPCFtaKm6NA/shr1OeKiEhpUKIwkf",
          height: 640,
        },
        { t: "videos", items: [{ id: "rbZUW7awZ6Q", title: "Love Burn 2024: Day 4: Friday Night Parade and Celebration" }] },
        {
          t: "photos",
          items: [
            { name: "jellyfish", alt: "A tall jellyfish sculpture made of hanging strands of colored light, with people standing under it." },
            {
              name: "art-car-xuza",
              alt: "A mutant vehicle shaped like a huge skeletal creature's head with a glowing orange eye, lit in blue and purple at night.",
              credit: "XUZA by Mike Ceragioli.",
            },
          ],
        },
        {
          t: "contacts",
          items: [{ who: "Art lead", email: "art@theloveburn.com", note: "Questions about art." }],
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
  ],
  next: [
    { label: "Art", href: "/art" },
    { label: "Where the money goes", href: "/finances" },
  ],
};
