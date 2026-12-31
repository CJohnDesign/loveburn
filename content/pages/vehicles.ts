import type { PageDoc } from "@/lib/content";
import { SOURCES, parking } from "@/lib/facts";

// Parking, RVs and vans. Passes by size, where RVs go, pumpouts.
export const page: PageDoc = {
  path: "/vehicles",
  lede: "Every vehicle needs a pass. Cars park. Anything you sleep in, or bigger than a car, needs an RV pass.",
  cta: { label: "RV pass request form", href: "https://airtable.com/appJecLYmP14QT8pS/shr7fCQA1foUKr1gT", kind: "solid" },
  headFacts: [
    { k: "Car parking", v: parking.price, note: `${parking.total} total with fees and tax` },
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
              big: parking.price,
              small: "Plus fees and tax",
              lines: [
                { k: "Parking pass", v: "$150.00" },
                { k: "Processing and fees", v: parking.fees },
                { k: "Sales tax", v: parking.tax },
                { k: "Total you pay", v: parking.total },
              ],
              text: "One per order. Sold with tickets.",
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
          text: "Ticket questions says Wednesday, January 6, 2027 at 1 PM Eastern. The ticket store says January 1. Order your parking pass or send your RV pass request now.",
        },
        {
          t: "p",
          text: "No refunds on passes. Passes can be transferred up to 7 days before the event, through the official ticket site only. Buy the car pass with your [ticket](https://tickets.theloveburn.com/2027).",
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
            { title: "Ask for a pass", text: "Send the [RV pass request form](https://airtable.com/appJecLYmP14QT8pS/shr7fCQA1foUKr1gT)." },
            { title: "Wait for your code", text: "If the request is approved, a code comes by email." },
            { title: "Buy the pass for your size", text: "Use the code on the official ticket site." },
          ],
        },
        {
          t: "theirs",
          text: "Last year, all RV pass requests were granted.",
          by: "Love Burn, ticket store",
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
          t: "cta",
          items: [{ label: "RV pass request form", href: "https://airtable.com/appJecLYmP14QT8pS/shr7fCQA1foUKr1gT", kind: "solid" }],
          note: "This opens the Love Burn form on Airtable. The form asks you to apply by November 30. Please avoid asking event questions on social media. The Social Media team does not have ticket or RV info.",
        },
      ],
    },
    {
      id: "pumpouts",
      fold: true,
      title: "Pumpouts",
      blocks: [
        {
          t: "p",
          text: "Pre-order RV pumpouts on the ticket site. You pick a day and your zone.",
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
          items: [{ label: "Pre-order a pumpout", href: "https://tickets.theloveburn.com/pumpout27", kind: "outline" }],
          note: "The ticket page lists pumpouts as “opening soon”. The pumpout page has the prices above.",
        },
      ],
    },
    {
      id: "ice",
      title: "Ice",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "Order cold refreshing ice for your drinks: opening soon. On site, ice is the one thing for sale. Bring cash.",
        },
      ],
    },
    {
      id: "onsite",
      fold: true,
      title: "Once you are parked",
      blocks: [
        {
          t: "list",
          items: [
            "No new arrival vehicles may enter after Placement hours, even if check-in is still open. Hours are on [Dates and schedule](/schedule).",
            "Towed vehicles are moved to D-Lot and charged a towing fee.",
            "Art cars and golf carts register with the DMV first. See [Mutant vehicles](/mutant-vehicles).",
            "Bring a bike. The venue is flat and easy on two wheels.",
          ],
        },
        { t: "p", text: "2027 maps are coming soon. See [Map](/map) and [Getting there](/getting-there)." },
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
