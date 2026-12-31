import type { PageDoc } from "@/lib/content";
import { SOURCES, parking, ticket } from "@/lib/facts";

// Tickets. Grammar: a live surface. What is on sale now, then the path.
// Prices are never in a paragraph. The ticket price is never shown without its total.
export const page: PageDoc = {
  path: "/tickets",
  lede: "No tickets at the gate. No refunds. Don't even ask.",
  hero: { name: "fire-performer", alt: "A fire performer swinging a burning staff under purple and orange light." },
  cta: { label: "Buy tickets", href: ticket.storeUrl },
  chip: { label: "On sale", kind: "open" },
  headFacts: [
    { k: "Adult ticket", v: ticket.price, note: `${ticket.total} total with fees and tax` },
    { k: "Car parking", v: parking.price, note: `${parking.total} total with fees and tax` },
    { k: "Dates", v: "Feb 11-14, 2027" },
  ],
  gallery: {"title": "On the bill", "kicker": "The 2027 posters", "items": [{"name": "poster-early-bird", "alt": "Poster: SHOWTIME! Early bird tickets now available, over a photo of a lit geodesic dome full of people.", "caption": "Early bird poster by Love Burn, 2027."}, {"name": "poster-ticket-sales", "alt": "Poster: Love Burn 2027 SHOWTIME! Ticket sales open soon, over a photo of a costumed crowd lit by fire.", "caption": "Ticket sales poster by Love Burn, 2027."}]},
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
              title: "OMG ticket",
              big: ticket.price,
              small: "Plus fees and tax",
              lines: [
                { k: "Ticket (goes to Love Burn)", v: "$499.00" },
                { k: "Processing and fees", v: ticket.fees },
                { k: "Sales tax", v: ticket.tax },
                { k: "Total you pay", v: ticket.total },
              ],
              text: "A weekend camping pass for one adult. Two per order at most. Parking is separate.",
              chip: { label: "On sale", kind: "open" },
            },
            {
              title: "Parking pass, car only",
              big: parking.price,
              small: "Plus fees and tax",
              lines: [
                { k: "Parking pass", v: "$150.00" },
                { k: "Processing and fees", v: parking.fees },
                { k: "Sales tax", v: parking.tax },
                { k: "Total you pay", v: parking.total },
              ],
              text: "Every vehicle needs one. It is parking only: no sleeping in the car, and it is not a ticket.",
              chip: { label: "On sale", kind: "open" },
            },
            {
              title: "Early Bird and Directed Theme Camp",
              big: "$426",
              small: "Plus fees and tax. About $499.95 total",
              text: "Ended December 1, 2026. Camp codes had to be redeemed by December 6 to get this price.",
              chip: { label: "Closed", kind: "closed" },
            },
          ],
        },
        {
          t: "cta",
          items: [{ label: "Buy tickets", href: ticket.storeUrl, kind: "primary" }],
          note: "Opens tickets.theloveburn.com, the only official ticket site. Totals include fees and sales tax.",
        },
      ],
    },
    {
      id: "path",
      title: "The path to the gate",
      band: "night",
      image: { name: "poster-showtime", alt: "Love Burn's 2027 poster. SHOWTIME! You are not the audience. You are part of the show. February 11-14, 2027, Miami, Florida." },
      blocks: [
        {
          t: "steps",
          items: [
            {
              title: "Get your ticket",
              text: "Have each ticket holder's name and email, plus an emergency contact for each.",
            },
            {
              title: "Sort your ride",
              text: "Cars need a parking pass. Anything you sleep in needs an RV pass. See [Parking, RVs and vans](/vehicles).",
            },
            {
              title: "Register your kids",
              text: "Nobody under 18 comes in on an adult ticket. See [Kids](/kids).",
            },
            {
              title: "Sign the waiver online",
              text: "Your receipt and waiver link come by email from **loveburn@ticketspice.com**. Not there? Check your spam folder, or email [tickets@theloveburn.com](mailto:tickets@theloveburn.com). No waiver, no entry. See [Waiver](/waiver).",
            },
            {
              title: "Pick a volunteer shift",
              text: "Everyone is asked for 4 hours. See [Volunteer](/volunteer).",
            },
            {
              title: "Bring ID that matches",
              text: "The name on your ticket and waiver must match your legal photo ID.",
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
          by: "Love Burn",
        },
        {
          t: "facts",
          rows: [
            { k: "OMG round", v: "OMG tickets will be priced based on number of tickets remaining." },
            { k: "At the gate", v: "No tickets are sold at the gate.", note: "You will be turned away and told they look forward to seeing you next year." },
            { k: "Refunds", v: "None. Not for tickets, not for parking passes." },
            {
              k: "Transfers",
              v: "Allowed up to 7 days before the event, only through the official ticket site.",
              note: "The link is on your ticket receipt, sent from loveburn@ticketspice.com. You get the ticket price back, not the fees or tax. There may be a processing fee.",
            },
            { k: "Name changes", v: "The buyer can change the name on a ticket on the official ticket site." },
            { k: "If it is called off", v: "The ticket moves to the future event." },
            { k: "At check-in", v: "Ticket and legal photo ID, with your waiver signed online. No guest list.", note: "Your wristband stays on the whole time." },
            { k: "What it includes", v: "A weekend camping pass for one person.", note: "It does not include parking." },
          ],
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
      fold: true,
      band: "night",
      blocks: [
        {
          t: "rows",
          items: [
            { label: "Low income tickets", line: "For people who need a hand, in return for 8 volunteer hours.", href: "/tickets/low-income" },
            { label: "Kids", line: "A child ticket for everyone under 18. Prices double after January 1.", href: "/kids", chip: { label: "Open", kind: "open" } },
            { label: "Parking, RVs and vans", line: "Car pass, RV pass by size, pumpouts.", href: "/vehicles" },
            { label: "Art project", line: "Artist Sponsor codes come with approved art proposals.", href: "/art-grants" },
            { label: "Art car", line: "Register with the Love Burn DMV first.", href: "/mutant-vehicles" },
            { label: "Theme camp", line: "Camp codes come from your camp organizer.", href: "/camps/organize" },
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
        },
        {
          t: "p",
          text: "Art, production costs, venue rental, insurance, equipment, security, power, bathrooms and so much more. Every year's report is on [Where the money goes](/finances).",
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
        { t: "p", text: "More answers are in the [FAQ](/faq). The values behind all of it are on [Principles](/principles)." },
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
