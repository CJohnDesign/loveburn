import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Getting there. Grammar: chaptered editorial. The address first.
export const page: PageDoc = {
  path: "/getting-there",
  lede: "Historic Virginia Key Beach Park, on Virginia Key in Miami.",
  hero: { name: "dragon-art-car", alt: "A blue dragon art car at night with a fire performer and a crowd in front of it." },
  headFacts: [
    { k: "Gates open", v: "Thu, Feb 11, 10 AM ET" },
    { k: "Miami airport", v: "14 miles" },
    { k: "Fort Lauderdale airport", v: "30 miles" },
  ],
  gallery: {"title": "Gates and parking", "kicker": "Their map", "items": [{"name": "map-context", "alt": "The context map: main lot parking, check in at the main gate, two placement gates, shuttle stops and RV open camping.", "caption": "Context map from the last event: gates, parking and shuttle stops. Love Burn. Tap to open it full size.", "wide": true, "full": true}]},
  grammar: "editorial",
  sections: [
    {
      id: "where",
      title: "Where to point your GPS",
      image: { name: "bike-share-rack", alt: "Rows of teal bicycles with baskets, parked beside a wooden barn." },
      blocks: [
        {
          t: "theirs",
          text: [
            "Start here....Set Your GPS",
            "Pending a new update, Check In area: Arthur Lamb Road, Miami, FL 33149, United States (in case you get lost)",
          ],
          by: "Love Burn, survival guide",
          href: SOURCES.survival,
        },
        {
          t: "facts",
          rows: [
            {
              k: "Check-in",
              v: "Arthur Lamb Road, Miami, FL 33149.",
              note: "Love Burn marks this as pending an update. Check the official site before you drive.",
            },
            {
              k: "The park",
              v: "4020 Virginia Beach Drive, Miami, FL 33149.",
              note: `The park's own address, from [its website](${SOURCES.park}). Check-in is not at this address.`,
            },
          ],
        },
        {
          t: "unknown",
          text: "The final 2027 check-in address has not been confirmed. Older addresses still shown on the official site are from past years and are left out here.",
        },
      ],
    },
    {
      id: "when",
      title: "When to arrive",
      blocks: [
        {
          t: "facts",
          rows: [
            {
              k: "Everyone",
              v: "Thursday, February 11, 2027, from 10 AM Eastern.",
              note: "That is general entry. Early arrival must be approved ahead of time.",
            },
            {
              k: "Builders",
              v: "Wednesday, February 10, 2027.",
              note: "Only builders named on a theme camp or art application. They do not need a Work Access Pass.",
            },
            {
              k: "Leaving",
              v: "Off site by Monday, February 15, 2027 at 5 PM Eastern.",
            },
          ],
        },
        {
          t: "p",
          text: "Bring your ticket, your legal photo ID and your signed waiver to check-in. No tickets are sold at the gate.",
        },
        {
          t: "unknown",
          text: "Gate hours after Thursday morning, and the hours when vehicles can drive in and out, have not been posted for 2027.",
        },
      ],
    },
    {
      id: "driving",
      title: "Driving and parking",
      blocks: [
        {
          t: "theirs",
          text: "Bringing a vehicle requires purchasing a Parking Pass per vehicle. There are a limited number of car, RV and oversized RV passes due to space limitations. Be proactive and collaborate with friends to carpool, ride share, split an RV rental and/or Uber to the venue.",
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
        },
        {
          t: "list",
          items: [
            "Every vehicle needs a pass. A car pass is for parking only.",
            "If you sleep in it, or it is bigger than a car, it needs an RV pass by request.",
            "Most RVs are placed on Arthur Lamb Road, also called Burner Blvd, not inside the main venue.",
            "Towed vehicles go to D-Lot and pay a towing fee.",
          ],
        },
        { t: "p", text: "Prices and how to apply are on [Parking, RVs and vans](/vehicles)." },
        {
          t: "unknown",
          text: `Where cars park in 2027, and whether a shuttle runs from parking to the gate, has not been announced. Their [map page](${SOURCES.map}) lists the 2027 shuttle map as coming soon.`,
        },
      ],
    },
    {
      id: "flying",
      title: "Flying in",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Miami (MIA)", v: "14 miles away." },
            { k: "Fort Lauderdale (FLL)", v: "30 miles away." },
            { k: "From the airport", v: "Ask a friend, or take an Uber or Lyft.", note: "There is no shuttle from either airport." },
          ],
        },
        {
          t: "theirs",
          text: "Please do not rent a car just to get to the event from the airport, ask a friend, or take an Uber or Lyft. And no, there is not a horse and buggy or shuttle service available from the airport to the event. Practice Radical Self-Reliance.",
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
        },
        {
          t: "p",
          text: "Flying with a scooter? Most airlines will not carry a lithium-powered one. Check first, or ask a campmate to bring it by road.",
        },
      ],
    },
    {
      id: "wheels",
      title: "Bikes and small wheels",
      blocks: [
        {
          t: "p",
          text: [
            "Bring a bike. The park is flat and easy on two wheels. Decorate it, light it up and lock it.",
            "Onewheels, roller skates, skateboards, kick scooters, mobility scooters and wheelchairs are all welcome. Anything that can go faster than 5 mph keeps to 5 mph.",
          ],
        },
        {
          t: "theirs",
          text: "There may be a bike share. But don't expect to find a bike. Plan ahead to bring or rent a bike to the event.",
          by: "Love Burn, survival guide",
          href: SOURCES.survival,
        },
        {
          t: "photos",
          items: [
            {
              name: "bike-share-rack",
              alt: "Rows of teal bicycles with baskets, parked beside a wooden barn.",
            },
          ],
        },
        {
          t: "p",
          text: "Golf carts and art cars must be registered ahead of time. See [Mutant vehicles](/mutant-vehicles). Mobility help at check-in is on [Accessibility](/accessibility).",
        },
      ],
    },
  ],
  sources: [
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Official ticket store", url: SOURCES.store },
    { label: "Maps", url: SOURCES.map },
    { label: "Love Burn DMV", url: SOURCES.dmv },
    { label: "Historic Virginia Key Beach Park, park information", url: SOURCES.park },
  ],
  next: [
    { label: "Parking, RVs and vans", href: "/vehicles" },
    { label: "Survival guide", href: "/guide" },
  ],
};
