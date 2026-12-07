import type { PageDoc } from "@/lib/content";
import { SOURCES, numbers } from "@/lib/facts";

// Art. Grammar: bands, photos on night. The searchable directory waits on a
// decision (docs/OPEN-QUESTIONS.md, question 2), so no project data is shown.
export const page: PageDoc = {
  path: "/art",
  lede: "Art you can climb, ride, light up and play with. Encouraging it is Love Burn's whole mission.",
  grammar: "bands",
  sections: [
    {
      id: "interactive",
      title: "Made to be touched",
      band: "night",
      blocks: [
        {
          t: "photos",
          items: [
            { name: "jellyfish", alt: "A tall jellyfish sculpture made of hanging strands of colored light, with people standing under it." },
            {
              name: "art-car-xuza",
              alt: "XUZA, an art car shaped like a huge white dragon skull with a glowing orange eye.",
              credit: "XUZA by Mike Ceragioli, @xuzaartcar.",
            },
            {
              name: "art-car-octopus",
              alt: "A golf cart rebuilt as a pink octopus, its arms outlined in red and purple lights.",
              credit: "Art car by Chris Gibbs. Photo: Beth Salaman.",
            },
          ],
        },
        {
          t: "p",
          text: "Love Burn's mission is to encourage “small to large-scale interactive art”. The art team asks three things of every proposal:",
        },
        {
          t: "facts",
          rows: [
            { k: "Interactive", v: "Can participants interact with the art?" },
            { k: "Connect", v: "Is there an active team willing to help create the art?" },
            { k: "Inspire", v: "Does the art offer innovative concepts that inspire others?" },
          ],
        },
        { t: "p", text: "Interactive does not mean help yourself. Ask before you climb. See [Consent and conduct](/consent)." },
      ],
    },
    {
      id: "numbers",
      title: "How much art",
      band: "paper",
      blocks: [
        { t: "numbers", items: numbers.slice(0, 3) },
        {
          t: "p",
          text: "Grants come with more than cash. Their list: propane, power, heavy equipment, transportation, food, tools, tickets, and even extra labor. Every year's report is on [Where the money goes](/finances).",
        },
      ],
    },
    {
      id: "directory",
      title: "What is coming in 2027",
      band: "night",
      blocks: [
        {
          t: "p",
          text: "The list of 2027 projects lives on the official site today, as an Airtable gallery. In this concept it becomes a directory you can search, with a page, photos and artist credit for each project.",
        },
        {
          t: "unknown",
          text: "The directory is not filled in here. Showing their artists' submissions on a concept site needs a yes first.",
        },
        { t: "cta", items: [{ label: "2027 art on the official site", href: SOURCES.artDirectory, kind: "outline" }] },
      ],
    },
    {
      id: "see",
      title: "Ways to see it",
      band: "paper",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Art tours", v: "2 PM and 4 PM, Friday and Saturday.", note: "Led by HeARTery, the art team." },
            { k: "Effigy and Temple", v: "Both are built to burn.", note: "Each has a fire perimeter. The burn nights for 2027 are not out. See [Dates and schedule](/schedule)." },
            { k: "Art cars", v: "Mutant vehicles roam the site at 5 mph and welcome riders.", note: "See [Mutant vehicles](/mutant-vehicles)." },
            { k: "Live acts", v: "A larger share of 2027 art grants goes to performance.", note: "See the [2027 theme](/theme)." },
          ],
        },
      ],
    },
    {
      id: "bring",
      title: "Bring art",
      band: "ember",
      blocks: [
        {
          t: "p",
          text: "Proposals for 2027 are closed. 429+ came in. To see how grants work and when the next round opens, go to Art grants. You can also give to the art fund.",
        },
        {
          t: "cta",
          items: [
            { label: "Art grants", href: "/art-grants", kind: "solid" },
            { label: "Donate to the art", href: "/donate", kind: "outline" },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Art submissions and yearly counts", url: SOURCES.art },
    { label: "Art directory", url: SOURCES.artDirectory },
    { label: "Full disclosure (grants, support beyond cash)", url: SOURCES.finances },
    { label: "2024 profit and loss report", url: SOURCES.report2024 },
    { label: "Volunteer sign up (HeARTery tours)", url: SOURCES.signup },
    { label: "Volunteer handbook (Effigy, Temple, fire perimeter)", url: SOURCES.handbook },
    { label: "Mutant vehicles", url: SOURCES.dmv },
  ],
  next: [
    { label: "Art grants", href: "/art-grants" },
    { label: "Mutant vehicles", href: "/mutant-vehicles" },
    { label: "Theme camps", href: "/camps" },
  ],
};
