import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Site operations (SOPP). The document itself sits behind a Google login,
// so this page says what it is and who must read it, and nothing more.
export const page: PageDoc = {
  path: "/sopp",
  lede: "The SOPP is the Site Operations Program Protocols: the Operations department's rulebook for camps and art. Every camp organizer is asked to read it.",
  grammar: "editorial",
  sections: [
    {
      id: "what",
      title: "What it is",
      blocks: [
        {
          t: "theirs",
          text: "Essential Info from our Operations Department. Please read this detailed SOPP.",
          by: "Love Burn, theme camp info",
          href: SOURCES.camps,
        },
        {
          t: "p",
          text: "Their links page files it under power, operations and theme camps. Their heavy equipment page points to it too.",
        },
      ],
    },
    {
      id: "who",
      title: "Who has to read it",
      blocks: [
        {
          t: "list",
          items: [
            "Every Theme Camp Organizer. Their page says: “All TCOs read Operations SOPP.”",
            "Anyone asking for heavy equipment for a camp or an art project.",
            "Anyone with a power or site operations question, before they write in.",
          ],
        },
      ],
    },
    {
      id: "read",
      title: "Where to read it",
      blocks: [
        {
          t: "p",
          text: "Today the SOPP is a Google Site that asks you to sign in with a Google account before it shows anything.",
        },
        {
          t: "cta",
          items: [{ label: "Open the SOPP on the official site", href: SOURCES.sopp }],
          note: "You will need a Google account.",
        },
        {
          t: "unknown",
          text: "We could not read the SOPP without signing in, so none of its rules are repeated here. In this concept the full text would live on this page, readable by anyone.",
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
              who: "Ops and power",
              email: "tickets@theloveburn.com",
              note: "Send the details here and the ticket team passes them to Ops.",
            },
            { who: "Placement", email: "placement@theloveburn.com" },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "SOPP link on the official site", url: SOURCES.sopp },
    { label: "Theme camp info for 2027", url: SOURCES.camps },
    { label: "Heavy equipment request", url: SOURCES.heavyEquipment },
    { label: "Links to everything", url: SOURCES.links },
  ],
  next: [
    { label: "Run a theme camp", href: "/camps/organize" },
    { label: "Sound", href: "/sound" },
  ],
};
