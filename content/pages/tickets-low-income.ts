import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Low income tickets. Who it is for, the hours it carries, when requests open.
export const page: PageDoc = {
  path: "/tickets/low-income",
  lede: "Love Burn offers discount tickets so money is not the thing that keeps you out. In return you give 8 volunteer hours.",
  headFacts: [
    { k: "The trade", v: "8 volunteer hours, minimum" },
    { k: "Request window", v: "August to October" },
  ],
  grammar: "editorial",
  sections: [
    {
      id: "what",
      title: "What it is",
      blocks: [
        {
          t: "theirs",
          text: "We offer Discount Tickets to make the event more accessible. In return, we ask that recipients contribute to the event by volunteering a minimum of 8 hours in one of our many departments (such as Placement, Greeters, Perimeter, etc.) helping to co-create this incredible experience.",
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
        },
        {
          t: "p",
          text: "Everyone at Love Burn is asked for 4 hours. A discount ticket asks for double that. You pick the department, and the shifts work the same way as for everyone else. See [Volunteer](/volunteer).",
        },
      ],
    },
    {
      id: "when",
      title: "When to ask",
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "Window",
              v: "“Low Income Tickets will be open for registration on this website from August to October.”",
              note: "That is their wording for the 2027 event. No exact days are given.",
            },
            { k: "How", v: "One request form on the official site.", note: "Their note: for best results, fill out the form only one time." },
          ],
        },
        {
          t: "unknown",
          text: "The window they name has passed, but the request form was still on their page on December 7, 2026. They do not say whether late requests are read, what a discount ticket costs, or what they ask you to show.",
        },
        {
          t: "cta",
          items: [{ label: "Request form on the official site", href: SOURCES.lowIncome, kind: "solid" }],
          note: "This opens theloveburn.com. Nothing is collected on this concept site.",
        },
      ],
    },
    {
      id: "after",
      title: "If you get one",
      blocks: [
        {
          t: "list",
          items: [
            "The same rules apply as for any ticket: no refunds, legal ID that matches, a signed waiver.",
            "A ticket does not include parking. Every vehicle needs its own pass. See [Parking, RVs and vans](/vehicles).",
            "Sign up for your 8 hours once you have your ticket. Shifts open to ticket holders.",
          ],
        },
        {
          t: "p",
          text: "Missed the window? The regular rounds are on [Tickets](/tickets). And 20 volunteer hours this year earns a discounted ticket for next year.",
        },
      ],
    },
    {
      id: "help",
      title: "Questions",
      blocks: [
        {
          t: "contacts",
          items: [
            {
              who: "Ticket team",
              email: "tickets@theloveburn.com",
              note: "Answered on work days from 11 AM to 11 PM Eastern.",
            },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Discount ticket request page", url: SOURCES.lowIncome },
  ],
  next: [
    { label: "Tickets", href: "/tickets" },
    { label: "Volunteer", href: "/volunteer" },
  ],
};
