import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Donate to the art. Their page is one line and one link. So is this.
export const page: PageDoc = {
  path: "/donate",
  lede: "Donate to the art.",
  hero: { name: "heart-sculpture", alt: "A tall faceted red heart sculpture lit from inside, against the sky at dusk." },
  cta: { label: "Donate on PayPal", href: "https://www.paypal.com/paypalme/loveburn" },
  grammar: "bands",
  sections: [
    {
      id: "what",
      title: "Donate to the art",
      image: { name: "jellyfish", alt: "A tall jellyfish sculpture made of hanging strands of colored light." },
      band: "paper",
      blocks: [
        { t: "p", text: "Prefer PayPal? Here is the PayPal link." },
        { t: "cta", items: [{ label: "Donate on PayPal", href: "https://www.paypal.com/paypalme/loveburn", kind: "primary" }] },
        {
          t: "theirs",
          text: "In addition to providing Art Grants, we provide artists with additional support including propane, power, heavy equipment, transportation, food, tools, tickets, and even extra labor.",
          by: "Prosperity, Founder of Love Burn",
          href: "/finances",
        },
      ],
    },
    {
      id: "other",
      title: "Or give hours",
      band: "night",
      blocks: [
        { t: "p", text: "Everyone is asked to VOLUNTEER at least 4 hours." },
        {
          t: "rows",
          items: [
            { label: "Volunteer", line: "Pick a shift. Ticket in hand first.", href: "/volunteer" },
            { label: "Where the money goes", line: "A report for every year since 2014.", href: "/finances" },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Donate, theloveburn.com/donation-998281", url: SOURCES.donate },
    { label: "Full Disclosure", url: SOURCES.finances },
  ],
  next: [
    { label: "Where the money goes", href: "/finances" },
    { label: "Art", href: "/art" },
  ],
};
