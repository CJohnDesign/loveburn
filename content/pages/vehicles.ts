import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Parking, RVs and vans. Passes by size, where RVs go, pumpouts.
export const page: PageDoc = {
  path: "/vehicles",
  lede: "Every vehicle needs a pass. Cars get a parking pass. Anything you sleep in, or anything bigger than a car, needs an RV pass by request.",
  headFacts: [
    { k: "Car parking", v: "$165.64 with fees" },
    { k: "RV passes", v: "$195 to $395 plus tax and fees" },
    { k: "Hookups", v: "None" },
  ],
  grammar: "editorial",
  sections: [
    {
      id: "which",
      title: "Which pass do you need?",
      image: { name: "rv-pumpout", alt: "A tank truck pumping out an RV parked on the grass." },
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "Car pass",
              v: "A car, sedan, minivan, pickup truck, SUV or van that you only park.",
              note: "Parking only. It does not allow sleeping in the vehicle, and it is not a ticket.",
            },
            {
              k: "RV pass",
              v: "Any vehicle longer than a standard car, SUV, minivan or pickup truck.",
              note: "That covers moving vans, 18-wheelers, car and trailer combos, truck and trailer combos, and recreational vehicles.",
            },
            {
              k: "Sleeping in it",
              v: "If you want to sleep in your regular sized vehicle, you must apply for an RV pass.",
            },
          ],
        },
        {
          t: "p",
          text: "Everyone inside the vehicle still needs their own ticket. Space is limited, so carpool, split an RV rental or take a rideshare if you can.",
        },
      ],
    },
    {
      id: "prices",
      title: "Prices",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Car parking pass",
              big: "$165.64",
              small: "$150.00 + $15.64 fee. Sales tax is added at checkout",
              text: "One per order. Sold on the official ticket site.",
              chip: { label: "On sale", kind: "open" },
            },
            { title: "Camping van or car sleeper, under 24 feet", big: "$195", small: "Plus tax and fees", text: "By RV pass request." },
            { title: "Oversized vehicle or RV, under 24 feet", big: "$195", small: "Plus tax and fees", text: "By RV pass request." },
            { title: "Oversized vehicle or RV, 25 to 39 feet", big: "$295", small: "Plus tax and fees", text: "By RV pass request." },
            { title: "Oversized vehicle or RV, longer than 40 feet", big: "$395", small: "Plus tax and fees", text: "By RV pass request." },
          ],
        },
        {
          t: "callout",
          title: "The car pass price goes up in January",
          text: "Their two pages give two dates. Ticket questions says Wednesday, January 6, 2027 at 1 PM Eastern. The ticket store says January 1. Buy before January 1 and both are true.",
        },
        {
          t: "p",
          text: "No refunds on passes. Passes can be transferred up to 7 days before the event, through the official ticket site only. Buy the car pass from [Tickets](/tickets).",
        },
      ],
    },
    {
      id: "rv",
      title: "RVs and anything you sleep in",
      blocks: [
        {
          t: "steps",
          items: [
            { title: "Ask for a pass", text: "Send the RV and oversized vehicle request on the official site." },
            { title: "Wait for your code", text: "If the request is approved, a code comes by email." },
            { title: "Buy the pass for your size", text: "Use the code on the official ticket site." },
          ],
        },
        {
          t: "theirs",
          text: "Last year, all RV pass requests were granted.",
          by: "Love Burn, ticket store",
          href: SOURCES.store,
        },
        {
          t: "facts",
          rows: [
            { k: "Where RVs go", v: "Most RVs will be placed on Arthur Lamb Road, also called Burner Blvd, not inside the main venue." },
            { k: "Hookups", v: "There are no RV hookups and no power for RVs.", note: "No water and no sewer either. RVs must be self-sufficient." },
            {
              k: "Who gets space first",
              v: "Artists, participants with disabilities, special circumstances, and essential camp vehicles.",
            },
          ],
        },
        {
          t: "unknown",
          text: "Their RV page asked people to apply by November 30. The request form was still up on December 7, 2026. They do not say whether late requests are read.",
        },
        {
          t: "cta",
          items: [{ label: "RV pass request on the official site", href: SOURCES.rv, kind: "solid" }],
          note: "This opens a form run by Love Burn. Their ask: do not send vehicle questions to social media. The social team does not have ticket or RV info.",
        },
      ],
    },
    {
      id: "pumpouts",
      title: "Pumpouts",
      blocks: [
        {
          t: "p",
          text: "RV pumpouts are ordered ahead on a second page of the official ticket site. You pick a day and your zone.",
        },
        {
          t: "facts",
          rows: [
            { k: "Price", v: "$89.52 per pumpout", note: "$85.00 + $4.52 fee. Tax and card fees are added to the total." },
            { k: "Days", v: "Saturday, Sunday or Monday" },
            { k: "Zones", v: "Park side zones 1 to 4 and 5 to 9, Arthur Lamb Road zones 10 to 12, and zone 14 open camping." },
            { k: "Be ready", v: "Keep the pump door unlocked during your time slot.", note: "If the door is locked or nobody from your group is there, you will not be serviced. No refunds." },
            { k: "Bring", v: "The pumpout QR code from your receipt. Printing it saves time." },
          ],
        },
        {
          t: "cta",
          items: [{ label: "Order a pumpout on the official site", href: SOURCES.pumpouts, kind: "outline" }],
          note: "The main ticket page still called pumpouts “opening soon” on December 7, 2026, while this page listed prices.",
        },
      ],
    },
    {
      id: "onsite",
      title: "Once you are parked",
      blocks: [
        {
          t: "list",
          items: [
            "Vehicles may only enter the venue during set hours, and never during celebrations. People can walk out any time.",
            "Towed vehicles are moved to D-Lot and charged a towing fee.",
            "Unmutated vehicles do not drive around the event. Art cars and golf carts register with the DMV first. See [Mutant vehicles](/mutant-vehicles).",
            "Bring a bike. The venue is flat and easy on two wheels.",
          ],
        },
        {
          t: "unknown",
          text: "Where cars park in 2027 and how the shuttle runs are not out. Their 2027 shuttle map says “coming soon”. What we do know is on [Getting there](/getting-there).",
        },
      ],
    },
    {
      id: "help",
      title: "Questions",
      blocks: [
        {
          t: "contacts",
          items: [{ who: "Ticket team", email: "tickets@theloveburn.com", note: "Tickets, parking and RV passes. Work days from 11 AM to 11 PM Eastern." }],
        },
      ],
    },
  ],
  sources: [
    { label: "Official ticket store", url: SOURCES.store },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "RV pass request", url: SOURCES.rv },
    { label: "RV pumpouts 2027", url: SOURCES.pumpouts },
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Mutant vehicles (DMV)", url: SOURCES.dmv },
  ],
  next: [
    { label: "Getting there", href: "/getting-there" },
    { label: "Mutant vehicles", href: "/mutant-vehicles" },
  ],
};
