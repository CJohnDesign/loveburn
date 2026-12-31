import type { PageDoc } from "@/lib/content";
import { SOURCES, event, parking, ticket } from "@/lib/facts";

// New here? Grammar: bands. One plain answer per band, in the order a
// first-timer asks: what is it, is it for me, what does it cost, what
// happens on day one, where do I camp.
export const page: PageDoc = {
  path: "/new-here",
  lede: "A beachfront camping event built by Burners for Burners. Not a festival.",
  hero: { name: "fire-spinner", alt: "A fire spinner at night, the flames drawn into rings of light by a long exposure." },
  cta: { label: "Get tickets", href: "/tickets" },
  essentials: ["Not a festival.", "Nothing is for sale.", "Bring everything you need.", "Give 4 hours.", "Leave no trace."],
  headFacts: [
    { k: "When", v: event.datesShort },
    { k: "Where", v: "Virginia Key, Miami" },
    { k: "Ticket", v: ticket.price, note: `${ticket.total} total with fees and tax` },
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
        { t: "theirs", text: event.what, by: "Love Burn" },
        {
          t: "p",
          text: [
            "An annual beachfront camping event, developed by Burners for Burners and run by volunteers. Bring everything you need for the entire stay.",
            `The mission: “${event.mission}”`,
            "Love Burn is no longer affiliated in any way with Burning Man Project as of 2024. It is inspired by the [10 Principles](/principles).",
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
        },
        {
          t: "list",
          items: [
            "**No vendors. No animals. No whiners.**",
            "**No paid acts.** Nobody is paid to teach, play or speak. See [Workshops and events](/workshops).",
            "**No spectators.** “You will not ‘attend’ a burn, but rather, you do ‘participate.’”",
            "**No tickets sold at the door. No refunds.**",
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
          text: "You will be fine if these sound fine:",
        },
        {
          t: "list",
          items: [
            "You bring everything you need: shelter, water, food, shade, lights. See the [Survival guide](/guide).",
            "You give at least 4 hours. Everyone is asked to [volunteer](/volunteer) one shift.",
            "You ask first. A hug, a photo, a costume, a climb on the art. See [Consent and conduct](/consent).",
            "You take it all home. There are no trash cans. See [Leave no trace](/leave-no-trace).",
            "You are fine with Florida: serious mosquitoes, sand fleas, no-see-ums and strong winds daily.",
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
              v: `${ticket.price} plus fees and tax (${ticket.total} total)`,
              note: `The ${ticket.round}, on sale now. ${ticket.fees} is processing and fees, ${ticket.tax} is sales tax.`,
            },
            {
              k: "Car parking",
              v: `${parking.price} plus fees and tax (${parking.total} total)`,
              note: "Every vehicle requires a parking pass. The price goes up in January.",
            },
            {
              k: "RV or van",
              v: "$195, $295 or $395 by length, plus tax and fees",
              note: "By request. See [Parking, RVs and vans](/vehicles).",
            },
            {
              k: "Kids",
              v: "$50 under 13, $100 for ages 14 to 17",
              note: "Prices double after January 1. By request, after you have your own ticket.",
            },
            { k: "Your time", v: "4 volunteer hours" },
          ],
        },
        {
          t: "p",
          text: "Flying? Miami airport is 14 miles away and Fort Lauderdale is 30. See [Getting there](/getting-there).",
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
            {
              title: "Arrive Thursday",
              text: "General entry begins Thursday, February 11 at 10 AM Eastern. Early arrival must be pre-approved. Arrive before Placement closes: see the [gate hours](/schedule).",
            },
            {
              title: "Check in",
              text: "Ticket and legal photo ID, with your waiver signed online. The names must match. You get a wristband, and it stays on.",
            },
            { title: "Make camp", text: "Tents are the default. Bring big stakes: strong winds are common daily." },
            { title: "Wander", text: "Decorated bikes are welcome. Bring blinky stuff: “don't be a darkwad”." },
            { title: "Do your shift", text: "Everyone is asked to volunteer at least 4 hours. Have your ticket in hand, then [pick a shift](/volunteer)." },
            { title: "Be gone by Monday", text: "Finish your pack up and load your vehicle by 5 PM Monday, February 15." },
          ],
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
            "No theme camp? Open Camping is for you, and Open Camping Maestros help there.",
            "Need campmates or a camp? Ask in the Facebook group. New to burns? There is a Facebook group for newbies too.",
          ],
        },
        {
          t: "cta",
          items: [
            { label: "About theme camps", href: "/camps", kind: "solid" },
            { label: "Find campmates on Facebook", href: SOURCES.facebookGroup, kind: "outline" },
            { label: "FB group for newbies", href: "https://www.facebook.com/groups/8330977950325827/", kind: "outline" },
            { label: "Love Burn on Facebook", href: "https://www.facebook.com/theloveburn", kind: "outline" },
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
