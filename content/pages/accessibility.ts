import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Accessibility. Only what Love Burn has published. Short and true.
export const page: PageDoc = {
  path: "/accessibility",
  lede: "Mobility scooters and wheelchairs are welcome. Here is what Love Burn says about getting in and getting around.",
  grammar: "editorial",
  sections: [
    {
      id: "known",
      title: "Getting around",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Wheels", v: "Decorated bicycles, one wheels, roller skates, skateboards, mobility scooters and wheelchairs are welcome." },
            { k: "Accessibility Team", v: "A volunteer team runs a Mobility Check-in Station, shuttle flags and accessible camping.", note: "From the [volunteer handbook](/volunteer/handbook)." },
            { k: "The ground", v: "It is flat and relatively easy to get around on 2 wheels." },
            { k: "Speed", v: "Anything that can go faster than 5 mph keeps to 5 mph." },
          ],
        },
      ],
    },
    {
      id: "vehicles",
      title: "Carts, RVs and parking",
      fold: true,
      blocks: [
        {
          t: "list",
          items: [
            "**Accessibility carts** go through the Love Burn DMV, with mutant vehicles. Registration closes January 11, 2027, and there is none on site. See [Mutant vehicles](/mutant-vehicles).",
            "**RV space** is limited. Participants with disabilities are on the priority list, with artists, special circumstances and essential camp vehicles. See [Parking, RVs and vans](/vehicles).",
            "**Power**: there are no RV hookups and no power for RVs. RVs must be self-sufficient.",
          ],
        },
      ],
    },
    {
      id: "animals",
      title: "Service animals",
      fold: true,
      blocks: [
        {
          t: "p",
          text: [
            "The venue does not allow animals. Only service animals are allowed. Fee may apply.",
            "The survival guide asks for service dogs with proper paperwork.",
          ],
        },
      ],
    },
    {
      id: "ask",
      title: "Who to ask",
      blocks: [
        {
          t: "contacts",
          items: [
            { who: "General questions", email: "volunteers@theloveburn.com" },
            { who: "Tickets and RV passes", email: "tickets@theloveburn.com", note: "Answered on work days from 11 AM to 11 PM Eastern." },
            { who: "Carts", email: "dmv@theloveburn.com" },
          ],
        },
        { t: "p", text: "On site, ESD runs two medical stations." },
      ],
    },
  ],
  sources: [
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Volunteer handbook, 2027", url: SOURCES.handbook },
    { label: "RV pass request", url: SOURCES.rv },
    { label: "Links page", url: SOURCES.links },
    { label: "Love Burn DMV", url: SOURCES.dmv },
    { label: "Official ticket store", url: SOURCES.store },
  ],
  next: [
    { label: "Getting there", href: "/getting-there" },
    { label: "Survival guide", href: "/guide" },
  ],
};
