import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Accessibility. Only what Love Burn has published. The rest says so.
export const page: PageDoc = {
  path: "/accessibility",
  lede: "What Love Burn has said about getting in and getting around with a disability. It is a short list, and we have not padded it.",
  grammar: "editorial",
  sections: [
    {
      id: "known",
      title: "What we know",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Wheels", v: "Mobility scooters and wheelchairs are welcome.", note: "From the survival guide, in the same line as bikes, one wheels and roller skates." },
            { k: "Accessibility Team", v: "A volunteer team runs a Mobility Check-in Station, shuttle flags and accessible camping.", note: "From the 2027 volunteer handbook." },
            { k: "The ground", v: "“It is flat and relatively easy to get around on 2 wheels.”", note: "From the DMV page, about bikes." },
            { k: "Speed", v: "Anything that can go faster than 5 mph keeps to 5 mph." },
          ],
        },
        { t: "unknown", text: "Where the Mobility Check-in Station is, how shuttle flags work, and how to ask for accessible camping in 2027." },
      ],
    },
    {
      id: "vehicles",
      title: "Carts, RVs and parking",
      blocks: [
        {
          t: "list",
          items: [
            "**Accessibility carts** go through the Love Burn DMV. Their links page lists “Mutant Vehicles & Accessibility Carts (DMV)” together. Registration closes January 11, 2027, and there is none on site. See [Mutant vehicles](/mutant-vehicles).",
            "**RV space** is limited. Participants with disabilities are on the priority list, with artists, special circumstances and essential camp vehicles. See [Parking, RVs and vans](/vehicles).",
            "**Power** is limited and comes from generators. There are no RV hookups. If you rely on powered equipment, plan to be self-sufficient.",
          ],
        },
        { t: "unknown", text: "Whether an accessibility cart needs decoration to pass DMV inspection, as golf carts do, and whether accessible parking is set aside." },
      ],
    },
    {
      id: "animals",
      title: "Service animals",
      blocks: [
        {
          t: "p",
          text: [
            "The park does not allow animals. Service animals are the exception.",
            "The survival guide asks for “service dogs with proper paperwork”. The ticket store adds: “Fee may apply.” Breaking the Service Animal policy is grounds for removal.",
          ],
        },
        { t: "unknown", text: "What paperwork counts, and what the fee is." },
      ],
    },
    {
      id: "not-known",
      title: "What nobody has published",
      blocks: [
        { t: "p", text: "The official site has no accessibility page. These are the questions it should answer, and does not yet:" },
        {
          t: "list",
          items: [
            "Surfaces: how much is sand, grass or pavement, and which paths a chair can use.",
            "Accessible toilets and showers, and where they are.",
            "Shuttle access between parking and the gate.",
            "Quiet or low-sensory space.",
            "Medication that needs to stay cold.",
            "A named contact for access needs.",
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
            { who: "General questions", email: "volunteers@theloveburn.com", note: "Their general address. Be specific, and include your name and phone number." },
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
