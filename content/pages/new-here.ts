import type { PageDoc } from "@/lib/content";
import { SOURCES, event, ticket } from "@/lib/facts";

// New here? Grammar: bands. One plain answer per band, in the order a
// first-timer asks: what is it, is it for me, what does it cost, what
// happens on day one, where do I camp.
export const page: PageDoc = {
  path: "/new-here",
  lede: "Camping, art and fire on a beach in Miami, built by the people who come.",
  hero: { name: "fire-spinner", alt: "A fire spinner at night, the flames drawn into rings of light by a long exposure." },
  cta: { label: "Get tickets", href: "/tickets" },
  essentials: ["Not a festival.", "Nothing is for sale.", "Bring everything you need.", "Give 4 hours.", "Leave no trace."],
  headFacts: [
    { k: "When", v: event.datesShort },
    { k: "Where", v: "Virginia Key, Miami" },
    { k: "Ticket, with fees", v: ticket.price },
    { k: "Since", v: String(event.since) },
  ],
  grammar: "bands",
  sections: [
    {
      id: "what",
      title: "What it is",
      band: "paper",
      image: { name: "jellyfish", alt: "A tall jellyfish sculpture made of hanging strands of colored light, with people standing under it." },
      blocks: [
        { t: "theirs", text: event.what, by: "Love Burn, home page", href: SOURCES.home },
        {
          t: "p",
          text: [
            "You camp for the whole stay. People build theme camps, art, art cars and stages, and then give them away for the weekend: classes, music, food, a place to sit. Nobody is paid and nothing is for sale.",
            `Their mission is one line: “${event.mission}”`,
            `${event.status} It is inspired by the [10 Principles](/principles), plus two of its own.`,
          ],
        },
      ],
    },
    {
      id: "not",
      title: "What it is not",
      band: "night",
      image: { name: "dome-fire-line", alt: "A DJ under a geodesic dome with a line of flames burning along the front of the booth." },
      blocks: [
        {
          t: "theirs",
          text: "Love Burn is NOT a festival. Don’t call it that. Just call it a burn, an event, a community gathering, the most amazing experience in the galaxy, or even a social experiment.",
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
        },
        {
          t: "list",
          items: [
            "**No vendors.** No food, beer or anything else for sale. The one exception is ice, and it is cash.",
            "**No paid acts.** Workshops, music and talks are gifts from camps. See [Workshops and events](/workshops).",
            "**No spectators.** Their line: “You will not ‘attend’ a burn, but rather, you do ‘participate.’”",
            "**No animals.** The park does not allow them. Service animals only.",
            "**No tickets at the gate, and no refunds.**",
          ],
        },
      ],
    },
    {
      id: "for-you",
      title: "Is it for you?",
      band: "paper",
      blocks: [
        {
          t: "p",
          text: "Anyone may be part of it. It suits you if these sound fine:",
        },
        {
          t: "list",
          items: [
            "You bring everything you need: shelter, water, food, shade, lights. See the [Survival guide](/guide).",
            "You give at least 4 hours. Everyone is asked to [volunteer](/volunteer) one shift.",
            "You ask first. A hug, a photo, a costume, a climb on the art. See [Consent and conduct](/consent).",
            "You take it all home. There are no trash cans. See [Leave no trace](/leave-no-trace).",
            "You are fine with Florida: mosquitoes, no-see-ums, wind most days and a good chance of rain.",
          ],
        },
        {
          t: "p",
          text: "Kids are welcome with a child ticket and a parent beside them at all times. See [Kids](/kids). Mobility scooters and wheelchairs are welcome. See [Accessibility](/accessibility).",
        },
      ],
    },
    {
      id: "cost",
      title: "What it costs in total",
      band: "night",
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "Adult ticket",
              v: `${ticket.price} (${ticket.breakdown})`,
              note: `The ${ticket.round}, on sale now. Sales tax is added at checkout. Price read ${ticket.readOn}.`,
            },
            {
              k: "Car parking",
              v: "$165.64 ($150.00 + $15.64 fee)",
              note: "Only if you drive in. Every vehicle needs a pass. The price goes up in January.",
            },
            {
              k: "RV or van",
              v: "$195, $295 or $395 by length, plus tax and fees",
              note: "For anything you sleep in or anything bigger than a car. By request. See [Parking, RVs and vans](/vehicles).",
            },
            {
              k: "Kids",
              v: "$50 under 13, $100 for ages 14 to 17",
              note: "Prices double after January 1. By request, after you have your own ticket.",
            },
            { k: "On site", v: "Cash for ice. Small bills.", note: "Nothing else is sold." },
            { k: "Your time", v: "4 volunteer hours" },
          ],
        },
        {
          t: "p",
          text: "Then your own camping gear, food and water, and the trip. The airports are Miami (14 miles) and Fort Lauderdale (30 miles). See [Getting there](/getting-there).",
        },
        { t: "cta", items: [{ label: "See tickets", href: "/tickets", kind: "primary" }] },
      ],
    },
    {
      id: "first-day",
      title: "Your first day",
      band: "paper",
      blocks: [
        {
          t: "steps",
          items: [
            { title: "Arrive Thursday", text: "General entry begins Thursday, February 11 at 10 AM Eastern. Earlier than that needs approval ahead of time." },
            {
              title: "Check in",
              text: "Ticket, legal photo ID and signed waiver. The names must match. You get a wristband, and it stays on.",
            },
            { title: "Make camp", text: "Tents are the default. Bring big stakes: strong winds are common daily." },
            { title: "Wander", text: "Bikes are welcome and the site is flat. Light yourself up at night. Their words: “don't be a darkwad”." },
            { title: "Do your shift", text: "Pick it before you come. It is the fastest way to meet people." },
            { title: "Be gone by Monday", text: "Everyone is off site by Monday, February 15 at 5 PM Eastern, with everything they brought." },
          ],
        },
        {
          t: "unknown",
          text: "Burn nights and the daily schedule for 2027 are not out yet. What is known is on [Dates and schedule](/schedule).",
        },
      ],
    },
    {
      id: "camp",
      title: "Where you sleep",
      band: "night",
      blocks: [
        {
          t: "p",
          text: [
            "You do not need to be in a theme camp. Open Camping is for people without one, and volunteers called Open Camping Maestros help there.",
            "If you want campmates, Love Burn points people to its Facebook group. That is where camps look for members today.",
          ],
        },
        {
          t: "cta",
          items: [
            { label: "About theme camps", href: "/camps", kind: "solid" },
            { label: "Find campmates on Facebook", href: SOURCES.facebookGroup, kind: "outline" },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Love Burn home page", url: SOURCES.home },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Official ticket store", url: SOURCES.store },
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Child tickets", url: SOURCES.children },
    { label: "Quick links", url: SOURCES.links },
    { label: "Volunteer handbook (Open Camping)", url: SOURCES.handbook },
  ],
  next: [
    { label: "Tickets", href: "/tickets" },
    { label: "Survival guide", href: "/guide" },
    { label: "FAQ", href: "/faq" },
  ],
};
