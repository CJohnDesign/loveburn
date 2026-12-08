import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const FIRE_CIRCLE = "https://docs.google.com/forms/d/e/1FAIpQLSeyN53YCLPNP0m4hUSQbjEklcilx8cHAgqyUPNGcXLAaMkoqA/viewform";
const FIRE_PERIMETER = "https://docs.google.com/forms/d/e/1FAIpQLSe8FaBF3UPDekk7R38NadSNDwHBTSkfijjzGw09t4uXn_CC0A/viewform";
const FLAME_EFFECTS = "https://forms.gle/o5Pi9EDYLVqkJaer5";

// Fire and flame effects. The three sign-ups from Love Burn's menu and links
// page, and the fire lines from the code of conduct.
export const page: PageDoc = {
  path: "/fire",
  lede: "These links help you bring your fire magic to the island. Tell us first, before you try to just bring it.",
  grammar: "bands",
  sections: [
    {
      id: "register",
      title: "Bring your fire magic",
      band: "paper",
      blocks: [
        {
          t: "rows",
          items: [
            {
              label: "Theme camp fire circle",
              line: "Theme Camp Fire Circle Registration.",
              href: FIRE_CIRCLE,
            },
            {
              label: "Perform or keep it safe",
              line: "Fire Performer and Fire Safety Volunteer Signup.",
              href: FIRE_PERIMETER,
            },
            {
              label: "Flame and fire effects",
              line: "Submit Flame and Fire Effects.",
              href: FLAME_EFFECTS,
            },
          ],
        },
        {
          t: "theirs",
          text: "Tell us first, before you try to just bring it. Please register asap your Theme Camp, Art Car, Golf Cart, Flame Effect, Toy, and/or fantastic Art Project for approval and/or placement.",
          by: "Love Burn, ticket questions",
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
      id: "rules",
      title: "From the code of conduct",
      band: "paper",
      fold: true,
      blocks: [
        {
          t: "list",
          items: [
            "Unsafe art installations or fires should be promptly reported to Rangers or anyone with an event radio.",
            "Grounds for removal include failure to comply with Love Burn policies: Sound, Laser, Fire and Service Animal.",
            "So do behavioral violations involving the Effigy, Temple, or other Burn Perimeter violations.",
          ],
        },
        { t: "p", text: "The full code is on [Consent and conduct](/consent)." },
      ],
    },
    {
      id: "volunteer",
      title: "Volunteer for fire safety",
      band: "night",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "Fire Safety and Fire Perimeter are volunteer teams. Everyone is asked to volunteer at least 4 hours. See [Volunteer](/volunteer).",
        },
        { t: "cta", items: [{ label: "Fire performer and fire safety signup", href: FIRE_PERIMETER }] },
      ],
    },
  ],
  sources: [
    { label: "Links to everything", url: SOURCES.links },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Code of conduct", url: SOURCES.consent },
  ],
  next: [
    { label: "Mutant vehicles", href: "/mutant-vehicles" },
    { label: "Volunteer", href: "/volunteer" },
  ],
};
