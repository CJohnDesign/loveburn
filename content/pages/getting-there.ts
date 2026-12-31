import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Getting there. Grammar: chaptered editorial. The address first.
export const page: PageDoc = {
  path: "/getting-there",
  lede: "Historic Virginia Key Beach Park, on Virginia Key in Miami.",
  hero: { name: "dragon-art-car", alt: "A blue dragon art car at night with a fire performer and a crowd in front of it." },
  headFacts: [
    { k: "General entry", v: "Thu, Feb 11, 10 AM ET" },
    { k: "Miami airport", v: "14 miles" },
    { k: "Fort Lauderdale airport", v: "30 miles" },
  ],
  gallery: {"title": "Gates and parking", "kicker": "The map", "items": [{"name": "map-context", "alt": "The context map: main lot parking, check in at the main gate, two placement gates, shuttle stops and RV open camping.", "caption": "Past 2026 context map: gates, parking and shuttle stops. 2027 maps are coming soon. Tap to open it full size.", "wide": true, "full": true}]},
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
        },
        {
          t: "cta",
          items: [{ label: "Open in Google Maps", href: "https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJW3QVPLe12YgR0KU7s72boRI", kind: "solid" }],
          note: "More maps are on [Map](/map).",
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
          t: "callout",
          title: "Arrive before Placement closes",
          text: [
            "No new arrival vehicles may enter after Placement hours, even if check-in is still open.",
            "Check-in, placement, shuttle and gate hours for every day are on [Dates and schedule](/schedule). The full arrival guide is [here](/files/love-burn-2027-arrival-guide.png). Hours are subject to change.",
          ],
        },
        {
          t: "p",
          text: "Sign your waiver online before you leave home. Bring your ticket and your legal ID. No tickets sold at the gate.",
        },
      ],
    },
    {
      id: "driving",
      fold: true,
      title: "Driving and parking",
      blocks: [
        {
          t: "theirs",
          text: "Bringing a vehicle requires purchasing a Parking Pass per vehicle. There are a limited number of car, RV and oversized RV passes due to space limitations. Be proactive and collaborate with friends to carpool, ride share, split an RV rental and/or Uber to the venue.",
          by: "Love Burn",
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
          t: "p",
          text: "Arriving after Placement closes? Park in D Lot until 8:30 AM and be back at your vehicle at 8:30 sharp to get placed. Ask a NIPS volunteer in a yellow vest or light green shirt (NIPS = Navigation Ingress Parking Safety). RVs: do not move slides out or open canopies. Details on [Dates and schedule](/schedule).",
        },
      ],
    },
    {
      id: "flying",
      fold: true,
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
          by: "Love Burn",
        },
        {
          t: "p",
          text: "Flying with a scooter? Most airlines will NOT let you bring a lithium powered scooter. Do the research first.",
        },
      ],
    },
    {
      id: "wheels",
      fold: true,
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
          text: "Golf carts and art cars must be registered ahead of time. See [Mutant vehicles](/mutant-vehicles). See also [Accessibility](/accessibility).",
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
    { label: "Gate hours", url: "https://theloveburn.com/gatehours" },
  ],
  next: [
    { label: "Parking, RVs and vans", href: "/vehicles" },
    { label: "Survival guide", href: "/guide" },
  ],
};
