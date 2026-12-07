import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Kids. Child ticket prices and deadlines, the rules for minors, Kidsville.
export const page: PageDoc = {
  path: "/kids",
  lede: "Kids are welcome, with their own approved child ticket and a parent beside them the whole time.",
  chip: { label: "Requests open", kind: "open" },
  headFacts: [
    { k: "Under 13", v: "$50" },
    { k: "14 to 17", v: "$100" },
    { k: "Prices double", v: "After January 1" },
  ],
  grammar: "editorial",
  sections: [
    {
      id: "ticket",
      title: "Every kid needs a child ticket",
      blocks: [
        {
          t: "theirs",
          text: "If your child is under 18, they may not attend Love Burn using an adult ticket.",
          by: "Love Burn, child ticket form",
          href: SOURCES.children,
        },
        {
          t: "cards",
          items: [
            { title: "Children under 13", big: "$50", small: "Until January 1" },
            { title: "Teens 14 to 17", big: "$100", small: "Until January 1" },
          ],
        },
        {
          t: "p",
          text: "Prices double after January 1. Their ticket page gives the full range as “between $50 to $200 depending on age and when you apply”.",
        },
        {
          t: "unknown",
          text: "The form names “under 13” and “14 to 17”. It does not say what a 13-year-old pays. Ask the ticket team before you apply.",
        },
      ],
    },
    {
      id: "how",
      title: "How to get one",
      blocks: [
        {
          t: "steps",
          items: [
            { title: "Buy your own ticket first", text: "A parent or legal guardian must hold an adult ticket. See [Tickets](/tickets)." },
            { title: "Send the child ticket request", text: "It is a form on the official site. Apply early: they need an accurate count to prepare." },
            { title: "Sign the waiver for them", text: "Parents and legal guardians sign on behalf of anyone under 18." },
            {
              title: "Pack their ID",
              text: "Bring a legal form of ID for your child that shows you as the parent or guardian. A copy of the birth certificate is preferred.",
            },
          ],
        },
        {
          t: "cta",
          items: [{ label: "Child ticket request on the official site", href: SOURCES.children, kind: "solid" }],
          note: "This opens a form run by Love Burn. Their quick links page marks child tickets “(closed)”, but the form was live with prices on December 7, 2026.",
        },
      ],
    },
    {
      id: "rules",
      title: "The rules for minors",
      blocks: [
        {
          t: "list",
          items: [
            "A parent or legal guardian is with the child at all times.",
            "Kids are only allowed in family-friendly camps and designated family-friendly areas.",
            "No 18+ areas.",
            "There is a midnight curfew each night.",
          ],
        },
        {
          t: "theirs",
          text: "Prepare to be with your under 18 child during the entire event by practicing Responsible Parenting.",
          by: "Love Burn, survival guide",
          href: SOURCES.survival,
        },
        {
          t: "p",
          text: "Their tip: find friends ahead of time who will share the parenting with you, so everyone gets a break.",
        },
      ],
    },
    {
      id: "kidsville",
      title: "Kidsville",
      blocks: [
        {
          t: "p",
          text: [
            "Kidsville is the volunteer department that runs kids activities every day of the burn. Last year kids got a t-shirt and a goodie bag.",
            "Camps mark themselves as everyone-welcome or adult-focused, so you can tell which doors are open to your family.",
          ],
        },
        { t: "unknown", text: "The 2027 Kidsville schedule and location are not out yet." },
      ],
    },
    {
      id: "help",
      title: "Questions",
      blocks: [
        {
          t: "contacts",
          items: [{ who: "Ticket team", email: "tickets@theloveburn.com", note: "Answered on work days from 11 AM to 11 PM Eastern." }],
        },
      ],
    },
  ],
  sources: [
    { label: "Child ticket request form", url: SOURCES.children },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Code of conduct", url: SOURCES.consent },
    { label: "Research notes, with the volunteer handbook quotes", url: SOURCES.research },
  ],
  next: [
    { label: "Survival guide", href: "/guide" },
    { label: "Consent and conduct", href: "/consent" },
  ],
};
