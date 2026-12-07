import type { PageDoc } from "@/lib/content";
import { SOURCES, numbers } from "@/lib/facts";

// Donate to the art. Short on purpose: what it funds, then the button out.
export const page: PageDoc = {
  path: "/donate",
  lede: "Donations go to the art. The giving itself happens on PayPal, not here.",
  hero: { name: "heart-sculpture", alt: "A tall faceted red heart sculpture lit from inside, against the sky at dusk." },
  grammar: "bands",
  sections: [
    {
      id: "what",
      title: "Donate to the art",
      image: { name: "jellyfish", alt: "A tall jellyfish sculpture made of hanging strands of colored light." },
      band: "paper",
      blocks: [
        {
          t: "theirs",
          text: "In addition to providing Art Grants, we provide artists with additional support including propane, power, heavy equipment, transportation, food, tools, tickets, and even extra labor.",
          by: "Prosperity, Founder of Love Burn",
          href: SOURCES.finances,
        },
        {
          t: "p",
          text: "Their donate page says one thing in capitals, “DONATE TO THE ART”, and links to PayPal. The ticket store also has an optional donation line, to help cover costs like portos, power and permits.",
        },
        {
          t: "cta",
          items: [{ label: "Donate on PayPal", href: SOURCES.paypal, kind: "primary" }],
          note: "This opens Love Burn's PayPal page. Nothing is collected on this concept site.",
        },
        {
          t: "unknown",
          text: "Love Burn does not say whether a donation is tax deductible. The organizer is The Love Burn, Inc. Ask them before you count on it.",
        },
      ],
    },
    {
      id: "numbers",
      title: "What the art adds up to",
      band: "night",
      blocks: [
        { t: "numbers", items: numbers },
        { t: "p", text: "Every year's report is on [Where the money goes](/finances)." },
      ],
    },
    {
      id: "other",
      title: "No cash? Give hours.",
      band: "paper",
      blocks: [
        {
          t: "p",
          text: "Everyone is asked to volunteer at least 4 hours, and the whole event runs on it. You can also bring art of your own.",
        },
        {
          t: "rows",
          items: [
            { label: "Volunteer", line: "Pick a shift. You need a ticket first.", href: "/volunteer" },
            { label: "Art grants", line: "What gets funded and how proposals work.", href: "/art-grants" },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Donate, theloveburn.com/donation-998281", url: SOURCES.donate },
    { label: "Full Disclosure", url: SOURCES.finances },
    { label: "Official ticket store (donation line)", url: SOURCES.store },
    { label: "Art Awarded (2027 proposal count)", url: SOURCES.art },
    { label: "Love Burn 2024 profit and loss report (PDF)", url: SOURCES.report2024 },
  ],
  next: [
    { label: "Where the money goes", href: "/finances" },
    { label: "Art", href: "/art" },
  ],
};
