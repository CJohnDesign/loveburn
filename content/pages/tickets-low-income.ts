import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Low income tickets. Who it is for, the hours it carries, when requests open.
export const page: PageDoc = {
  path: "/tickets/low-income",
  lede: "Discount tickets make the event more accessible. In return you give 8 volunteer hours.",
  cta: { label: "Discount ticket request form", href: "https://airtable.com/appJecLYmP14QT8pS/shrbfmG6xHwe93zVd", kind: "solid" },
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
          by: "Love Burn",
        },
        {
          t: "p",
          text: "Everyone is asked to volunteer at least 4 hours. A discount ticket asks for 8. See [Volunteer](/volunteer).",
        },
      ],
    },
    {
      id: "when",
      title: "Discount ticket request form",
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "Window",
              v: "“Low Income Tickets will be open for registration on this website from August to October.”",
            },
            { k: "How", v: "For best results, fill out the form only one time, by the link or below on this page." },
          ],
        },
        {
          t: "cta",
          items: [{ label: "Open the request form", href: "https://airtable.com/appJecLYmP14QT8pS/shrbfmG6xHwe93zVd", kind: "solid" }],
        },
        {
          t: "embed",
          title: "Discount Ticket Request Form",
          src: "https://airtable.com/embed/appJecLYmP14QT8pS/shrbfmG6xHwe93zVd",
          open: "https://airtable.com/appJecLYmP14QT8pS/shrbfmG6xHwe93zVd",
          height: 900,
        },
      ],
    },
    {
      id: "after",
      title: "If you get one",
      fold: true,
      blocks: [
        {
          t: "list",
          items: [
            "No refunds. Legal ID that matches. A waiver signed online.",
            "A ticket does not include parking. Every vehicle needs its own pass. See [Parking, RVs and vans](/vehicles).",
            "All volunteers must have ticket in hand before selecting volunteer shifts.",
          ],
        },
        {
          t: "p",
          text: "The regular rounds are on [Tickets](/tickets).",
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
