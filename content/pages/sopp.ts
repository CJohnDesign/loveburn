import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const SOPP = "https://sites.google.com/theloveburn.com/loveburnsopp/sopp";

// Site operations (SOPP). What it is, who reads it, the link. The SOPP itself
// is Love Burn's Google Site.
export const page: PageDoc = {
  path: "/sopp",
  lede: "Site Operations Program Protocols. Essential info from the Operations department. All TCOs read it.",
  cta: { label: "Read the SOPP", href: SOPP },
  grammar: "editorial",
  sections: [
    {
      id: "what",
      title: "Read the SOPP",
      blocks: [
        {
          t: "theirs",
          text: "Essential Info from our Operations Department. Please read this detailed SOPP.",
          by: "Love Burn, theme camp info",
        },
        {
          t: "list",
          items: [
            "**All TCOs** (Theme Camp Organizers) read the Operations SOPP.",
            "Need heavy equipment for an art project or a theme camp? Read the SOPP.",
            "It covers power, ops and theme camps.",
          ],
        },
        { t: "cta", items: [{ label: "Site Operations Program Protocols (SOPP)", href: SOPP }] },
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
              who: "Ops and power questions",
              email: "tickets@theloveburn.com",
              note: "Send details and they will direct them to Ops.",
            },
            { who: "Placement updates", email: "placement@theloveburn.com" },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Theme camp info for 2027", url: SOURCES.camps },
    { label: "Heavy equipment request", url: SOURCES.heavyEquipment },
    { label: "Links to everything", url: SOURCES.links },
  ],
  next: [
    { label: "Run a theme camp", href: "/camps/organize" },
    { label: "Fire and flame effects", href: "/fire" },
  ],
};
