import type { PageDoc } from "@/lib/content";
import { SOURCES, ticket } from "@/lib/facts";

// Tickets. Grammar: a live surface. What is on sale now, then the path.
// Prices are never in a paragraph and never shown without their fees.
export const page: PageDoc = {
  path: "/tickets",
  lede: `The ${ticket.round} is on sale now. No tickets at the gate, and no refunds. Don't even ask.`,
  chip: { label: "On sale", kind: "open" },
  headFacts: [
    { k: "Adult ticket", v: `${ticket.price} ${ticket.priceNote}` },
    { k: "Car parking", v: "$165.64 with fees" },
    { k: "Dates", v: "Feb 11-14, 2027" },
    { k: "Price read", v: ticket.readOn },
  ],
  grammar: "bands",
  sections: [
    {
      id: "now",
      title: "On sale now",
      band: "paper",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Adult ticket, OMG round",
              big: ticket.price,
              small: `${ticket.breakdown}. Sales tax is added at checkout`,
              text: "A weekend camping pass for one person. Two per order at most.",
              chip: { label: "On sale", kind: "open" },
            },
            {
              title: "Parking pass, car only",
              big: "$165.64",
              small: "$150.00 + $15.64 fee. Sales tax is added at checkout",
              text: "Every vehicle needs one. It is parking only: no sleeping in the car, and it is not a ticket.",
              chip: { label: "On sale", kind: "open" },
            },
            {
              title: "Early Bird and Directed Theme Camp",
              big: "$499.95",
              small: "$426.00 + $41.24 fees + about $32.71 tax",
              text: "Ended December 1, 2026. Camp codes had to be redeemed by December 6.",
              chip: { label: "Closed", kind: "closed" },
            },
          ],
        },
        {
          t: "cta",
          items: [{ label: "Buy on the official ticket site", href: ticket.storeUrl, kind: "primary" }],
          note: "This opens tickets.theloveburn.com, the only official Love Burn ticket site. It runs on TicketSpice. Nothing is sold on this concept site.",
        },
        {
          t: "unknown",
          text: "Love Burn has not said whether the OMG round has an end date or a cap. Their line is: “OMG tickets will be priced based on number of tickets remaining.”",
        },
      ],
    },
    {
      id: "path",
      title: "The path to the gate",
      band: "night",
      blocks: [
        {
          t: "steps",
          items: [
            {
              title: "Get your ticket",
              text: "Have the name and email of each ticket holder ready, plus an emergency contact for each: name, relationship and phone number. Someone off site is best.",
            },
            {
              title: "Sort your ride",
              text: "Cars need a parking pass. Anything you sleep in, or anything bigger than a car, needs an RV pass by request. See [Parking, RVs and vans](/vehicles).",
            },
            {
              title: "Register your kids",
              text: "Nobody under 18 comes in on an adult ticket. Request a child ticket after you have yours. See [Kids](/kids).",
            },
            {
              title: "Sign the waiver",
              text: "The link comes by email from the Love Burn Ticket Team after you buy. No waiver, no entry, no refund. Read it on the [Waiver](/waiver) page.",
            },
            {
              title: "Pick a volunteer shift",
              text: "Everyone is asked for 4 hours. Shifts open to ticket holders. See [Volunteer](/volunteer).",
            },
            {
              title: "Bring ID that matches",
              text: "The name on your ticket and waiver must match your legal photo ID. Fix the name on the ticket site before you travel.",
            },
          ],
        },
      ],
    },
    {
      id: "rules",
      title: "The slightly dull but necessary rules",
      band: "paper",
      blocks: [
        {
          t: "theirs",
          text: "So don your fabulous gear, adjust your reading spectacle, and get ready for some slightly dull but seemingly necessary rules and regulations.",
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
        },
        {
          t: "facts",
          rows: [
            { k: "At the gate", v: "No tickets are sold at the gate.", note: "You will be turned away and told they look forward to seeing you next year." },
            { k: "Refunds", v: "None. Not for tickets, not for parking passes." },
            {
              k: "Transfers",
              v: "Allowed up to 7 days before the event, only through the official ticket site.",
              note: "The link is on your ticket receipt. You get the ticket price back, not the fees or tax. There may be a processing fee.",
            },
            { k: "Name changes", v: "The buyer can change the name on a ticket on the official ticket site." },
            { k: "If it is called off", v: "The ticket moves to the future event." },
            { k: "At check-in", v: "Ticket, legal photo ID and signed waiver. No guest list.", note: "Your wristband stays on the whole time." },
            { k: "What it includes", v: "A weekend camping pass for one person.", note: "It does not include parking." },
          ],
        },
        {
          t: "unknown",
          text: "The last day to transfer is given as “up to 7 days before the event”, with no date. We have not worked one out for them.",
        },
        {
          t: "callout",
          title: "Watch for ticket scammers",
          text: "Do not sell your ticket to someone you don't know. Do not send money to a stranger. Do not post your ticket bar code. Use the official transfer, or write to [tickets@theloveburn.com](mailto:tickets@theloveburn.com).",
        },
      ],
    },
    {
      id: "more",
      title: "Other ways in",
      band: "night",
      blocks: [
        {
          t: "rows",
          items: [
            { label: "Low income tickets", line: "For people who need a hand, in return for 8 volunteer hours.", href: "/tickets/low-income" },
            { label: "Kids", line: "A child ticket for everyone under 18. Prices double after January 1.", href: "/kids", chip: { label: "Open", kind: "open" } },
            { label: "Parking, RVs and vans", line: "Car pass, RV pass by size, pumpouts.", href: "/vehicles" },
          ],
        },
        {
          t: "facts",
          rows: [
            {
              k: "Camp codes (DTC)",
              v: "Directed Theme Camp codes went by email to registered camp organizers.",
              note: "One code buys one entry ticket. Parking is separate. Ask your camp organizer.",
            },
            {
              k: "Artist codes",
              v: "Artist Sponsor codes went by email to approved art proposals.",
              note: "They must be redeemed on the official ticket site before event week. One code, one entry ticket.",
            },
          ],
        },
      ],
    },
    {
      id: "money",
      title: "What your ticket pays for",
      band: "ember",
      blocks: [
        {
          t: "theirs",
          text: "Everyone buys a ticket to help cover the many event production costs. We like having bathrooms and a nice venue, we bet you do too. It's like splitting a meal with friends, everyone pitches in.",
          by: "Love Burn, ticket policy",
          href: SOURCES.consent,
        },
        {
          t: "p",
          text: "Their list: art, production costs, venue rental, insurance, equipment, security, power and bathrooms. Nobody gets a free volunteer ticket, so please don't ask. Every year's profit and loss report is on [Where the money goes](/finances).",
        },
      ],
    },
    {
      id: "help",
      title: "Ticket questions",
      band: "paper",
      blocks: [
        {
          t: "contacts",
          items: [
            {
              who: "Ticket team",
              email: "tickets@theloveburn.com",
              note: "Answered on work days from 11 AM to 11 PM Eastern. Send a detailed question and your contact info.",
            },
          ],
        },
        { t: "p", text: "More answers are in the [FAQ](/faq)." },
      ],
    },
  ],
  sources: [
    { label: "Official ticket store, tickets.theloveburn.com/2027", url: SOURCES.store },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Code of conduct page, ticket policy", url: SOURCES.consent },
  ],
  next: [
    { label: "Parking, RVs and vans", href: "/vehicles" },
    { label: "Survival guide", href: "/guide" },
  ],
};
