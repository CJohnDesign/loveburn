import type { PageDoc } from "@/lib/content";
import { SOURCES, numbers } from "@/lib/facts";

// Art. Grammar: bands, photos on night. The directory is the same public
// Airtable view their /artists page embeds.
export const page: PageDoc = {
  path: "/art",
  lede: "Interactive art, small to large-scale. See what is coming in 2027.",
  hero: { name: "sphere-sculpture", alt: "A round metal sculpture with goggle eyes and teeth sitting on the sand at dusk." },
  gallery: {"title": "On the ground", "kicker": "Art at Love Burn", "items": [{"name": "night-shore", "alt": "A long night view of the shore: a winged sculpture lit in blue and a line of pink and purple lights along the water.", "caption": "Lit art along the shore. Photo: Love Burn.", "wide": true}, {"name": "arts-2024", "alt": "A grid of twenty small photos of art pieces from 2024: domes, light sculptures, fire and art cars.", "caption": "Love Burn 2024 interactive arts, their collage. Photo: Love Burn."}, {"name": "heart-sculpture", "alt": "A tall faceted red heart sculpture lit from inside, against the sky at dusk.", "caption": "Heart sculpture at dusk, a still from their video. Photo: Love Burn."}]},
  grammar: "bands",
  sections: [
    {
      id: "interactive",
      title: "Made to be touched",
      image: { name: "sparky-unicorn", alt: "A unicorn sculpture made of colored light at night. Lettering on the photo reads Sparky the Unicorn, The Love Burn 2020." },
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
          text: "The mission: encourage “small to large-scale interactive art”. Three questions for every piece:",
        },
        {
          t: "facts",
          rows: [
            { k: "Interactive", v: "Can participants interact with the art?" },
            { k: "Connect", v: "Is there an active team willing to help create the art?" },
            { k: "Inspire", v: "Does the art offer innovative concepts that inspire others?" },
          ],
        },
      ],
    },
    {
      id: "directory",
      title: "Art coming to Love Burn 2027",
      kicker: "SHOWTIME!",
      band: "paper",
      blocks: [
        {
          t: "p",
          text: [
            "These amazing art projects are coming to Love Burn. Your ticket helps fund the creation, shipping and sharing of these art pieces! Thank you!",
            "In the menu, you can filter by name or sort by offering. Want to see the entire page? Scroll to the bottom right of the chart and click “Larger Version”.",
          ],
        },
        {
          t: "embed",
          title: "Art coming to Love Burn 2027",
          src: "https://airtable.com/embed/appZEXWPCFtaKm6NA/shr2eIKY9OLiaDAMa?viewControls=on",
          open: "https://airtable.com/appZEXWPCFtaKm6NA/shr2eIKY9OLiaDAMa",
          height: 720,
        },
        {
          t: "p",
          text: "The art descriptions were directly submitted by the artists through our website. We respected the artists' creative integrity by leaving the descriptive texts they provided intact.",
        },
        {
          t: "cta",
          items: [
            { label: "2027 art spreadsheet", href: "https://airtable.com/appZEXWPCFtaKm6NA/shrmC2c2rhYNK4v0V", kind: "outline" },
            { label: "Videos", href: "https://www.youtube.com/@Loveburn", kind: "outline" },
          ],
        },
      ],
    },
    {
      id: "numbers",
      title: "How much art",
      fold: true,
      blocks: [
        { t: "numbers", items: numbers.slice(0, 3) },
        {
          t: "p",
          text: "Grants come with more than cash: propane, power, heavy equipment, transportation, food, tools, tickets, and even extra labor. Every year's report is on [Where the money goes](/finances).",
        },
      ],
    },
    {
      id: "see",
      title: "Ways to see it",
      fold: true,
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Art tours", v: "2 PM and 4 PM, Friday and Saturday.", note: "Led by HeARTery, the art team." },
            { k: "Effigy and Temple", v: "Both are built to burn.", note: "Each has a fire perimeter. The 2027 ceremony and performance schedule is to be announced. See [Dates and schedule](/schedule)." },
            { k: "Art cars", v: "Mutant vehicles roam the site at 5 mph and welcome riders.", note: "See [Mutant vehicles](/mutant-vehicles)." },
            { k: "Live acts", v: "A larger share of 2027 art grants goes to performance.", note: "See the [2027 theme](/theme)." },
          ],
        },
      ],
    },
    {
      id: "bring",
      title: "Bring art",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "2027 art proposals are CLOSED. 429+ came in. You can still donate to the art.",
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
