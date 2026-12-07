import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Fire and flame effects. Only what the sources say. The fire rules
// themselves are not in anything we could read.
export const page: PageDoc = {
  path: "/fire",
  lede: "Fire is part of the show here, and all of it is signed up ahead of time: fire circles, flame effects, performers and the people who hold the perimeter.",
  grammar: "bands",
  sections: [
    {
      id: "register",
      title: "Tell them first",
      band: "paper",
      blocks: [
        {
          t: "theirs",
          text: "Tell us first, before you try to just bring it. Please register asap your Theme Camp, Art Car, Golf Cart, Flame Effect, Toy, and/or fantastic Art Project for approval and/or placement.",
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
        },
        {
          t: "rows",
          items: [
            {
              label: "Camp fire circle",
              line: "Theme camps register their fire circle.",
              href: SOURCES.fireCircle,
            },
            {
              label: "Perform or keep it safe",
              line: "One sign-up for fire performers and fire safety volunteers.",
              href: SOURCES.firePerimeter,
            },
            {
              label: "Flame effects",
              line: "Flame and fire effects are submitted by form. The link is on their links page.",
              href: SOURCES.links,
            },
          ],
        },
        {
          t: "p",
          text: "All three open the official Love Burn site. Nothing is sent from this concept site.",
        },
      ],
    },
    {
      id: "show",
      title: "Fire on the bay",
      band: "night",
      blocks: [
        {
          t: "photos",
          items: [
            {
              name: "fire-spinner",
              alt: "A fire spinner at night, the flames drawn into rings of light by a long exposure.",
            },
            {
              name: "fire-performer",
              alt: "A fire performer swinging a burning staff under purple and orange light.",
            },
          ],
        },
      ],
    },
    {
      id: "burns",
      title: "The burns",
      band: "paper",
      blocks: [
        {
          t: "p",
          text: [
            "Love Burn builds an Effigy and a Temple, and burns both. Each burn has a fire perimeter, held by volunteers.",
            "Stay behind the line. Their code of conduct lists “behavioral violations involving the Effigy, Temple, or other Burn Perimeter violations” among the reasons a person can be removed.",
          ],
        },
        {
          t: "unknown",
          text: "The burn nights and times for 2027 have not been announced. When they are, they belong on [Dates and schedule](/schedule).",
        },
      ],
    },
    {
      id: "rules",
      title: "The fire rules",
      band: "night",
      blocks: [
        {
          t: "p",
          text: "Love Burn has a Fire policy, and breaking it is grounds for removal. Their code of conduct names it beside the Sound, Laser and Service Animal policies.",
        },
        {
          t: "unknown",
          text: "The fire rules are not on any page we could read. In this concept they would be printed here in full: fuel, safety gear, distances, who signs off.",
        },
        {
          t: "callout",
          title: "See something unsafe?",
          text: "Report an unsafe fire or art installation right away to a Ranger or anyone with an event radio.",
        },
      ],
    },
    {
      id: "volunteer",
      title: "Hold the line",
      band: "paper",
      blocks: [
        {
          t: "p",
          text: "Fire Perimeter and Fire Safety are volunteer teams, and they count toward the 4 hours everyone is asked to give. See [Volunteer](/volunteer).",
        },
        {
          t: "cta",
          items: [{ label: "Sign up for fire perimeter", href: SOURCES.firePerimeter }],
          note: "This opens a Love Burn form. You need a ticket before you pick volunteer shifts.",
        },
      ],
    },
  ],
  sources: [
    { label: "Links to everything", url: SOURCES.links },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Code of conduct", url: SOURCES.consent },
    { label: "Volunteer handbook", url: SOURCES.handbook },
  ],
  next: [
    { label: "Mutant vehicles", href: "/mutant-vehicles" },
    { label: "Volunteer", href: "/volunteer" },
  ],
};
