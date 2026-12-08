import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Theme camps. Grammar: bands, photos on night. The directory is the same
// public Airtable view their /themecamps page embeds.
export const page: PageDoc = {
  path: "/camps",
  lede: "Friends build a place, then open it to everyone. Walk in.",
  hero: { name: "costume-neon", alt: "A person in a gold jacket and a flower crown walking into a camp lit in neon." },
  gallery: {"title": "Camps on the sand", "kicker": "Love Burn", "items": [{"name": "drone-camps", "alt": "A drone view of camps: buses, RVs, shade tents and a tall painted banner, with people gathering below.", "caption": "Camps from the air, a still from their video. Photo: Love Burn."}, {"name": "camp-tent-night", "alt": "A white camp tent on the sand at night, its doorway lit in warm light and hung with lanterns.", "caption": "A camp front at night. Photo: Love Burn."}]},
  grammar: "bands",
  sections: [
    {
      id: "what",
      title: "What a theme camp is",
      band: "night",
      blocks: [
        {
          t: "photos",
          items: [
            { name: "dome-fire-line", alt: "A DJ under a geodesic dome with a line of flames burning along the front of the booth." },
            { name: "costume-neon", alt: "A person in a gold jacket and a flower crown walking into a camp lit in neon." },
          ],
        },
        {
          t: "theirs",
          text: [
            "Theme Camps are an important part of Love Burn's culture. These creative groups come together to offer an amazing experience.",
            "When you visit a Theme Camp, they are welcoming you into their personal creations. Keep them clean, be respectful and try to play their games.",
          ],
          by: "Love Burn, theme camp page",
        },
      ],
    },
    {
      id: "directory",
      title: "Check if your theme camp was submitted",
      band: "paper",
      blocks: [
        {
          t: "p",
          text: [
            "**Theme Camp Submissions are now CLOSED.** These theme camps submitted applications, pending Placement review and approval.",
            "Not on this list? Please check twice before reaching out. Then email [Placement@theloveburn.com](mailto:placement@theloveburn.com) with your theme camp name, your name and phone number, and specific questions.",
          ],
        },
        {
          t: "embed",
          title: "2027 theme camps that submitted applications",
          src: "https://airtable.com/embed/appPFpEUsroLJZiWX/shr7zB5ch5Gp7TZsz?viewControls=on",
          open: "https://airtable.com/appPFpEUsroLJZiWX/shr7zB5ch5Gp7TZsz",
          height: 720,
        },
        {
          t: "p",
          text: "On site, camp listings, events and music are in the Dust app.",
        },
        { t: "cta", items: [{ label: "Get the Dust app", href: SOURCES.dust, kind: "outline" }] },
      ],
    },
    {
      id: "visit",
      title: "Being a good guest",
      fold: true,
      blocks: [
        {
          t: "list",
          items: [
            "**Keep them clean, be respectful and try to play their games.**",
            "**Bring your cups.** Reusable.",
            "**Kids** are only allowed in family-friendly camps and designated family-friendly areas.",
            "**Lost something?** Lost and Found is at Quartermaster in Zone 4.",
          ],
        },
      ],
    },
    {
      id: "join",
      title: "Find a camp, or go without",
      fold: true,
      blocks: [
        {
          t: "steps",
          items: [
            {
              title: "Ask in the group",
              text: "Need campmates or a camp? Ask in the [Facebook group](https://www.facebook.com/groups/loveburngroup).",
            },
            {
              title: "Get your own ticket",
              text: "Everyone buys a ticket. See [Tickets](/tickets).",
            },
            {
              title: "Or camp in Open Camping",
              text: "Open Camping Maestros help there. Members added to a camp later will most likely be placed in Open Camping.",
            },
          ],
        },
      ],
    },
    {
      id: "run",
      title: "Run one",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "Registration closed September 30, 2026. Registered camps can still send updates.",
        },
        { t: "cta", items: [{ label: "Run a theme camp", href: "/camps/organize", kind: "solid" }] },
      ],
    },
  ],
  sources: [
    { label: "Theme camp info", url: SOURCES.camps },
    { label: "Theme camp directory", url: SOURCES.campDirectory },
    { label: "Theme camp updates", url: SOURCES.campUpdates },
    { label: "Quick links (finding campmates)", url: SOURCES.links },
    { label: "Workshops page (Dust app)", url: SOURCES.workshops },
    { label: "Survival guide (lost and found)", url: SOURCES.survival },
    { label: "Child tickets (family-friendly camps)", url: SOURCES.children },
    { label: "Volunteer handbook (Open Camping)", url: SOURCES.handbook },
  ],
  next: [
    { label: "Workshops and events", href: "/workshops" },
    { label: "Run a theme camp", href: "/camps/organize" },
    { label: "Map", href: "/map" },
  ],
};
