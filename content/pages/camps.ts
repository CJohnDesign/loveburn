import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Theme camps. Grammar: bands, photos on night. The searchable directory
// waits on a decision (docs/OPEN-QUESTIONS.md, question 2).
export const page: PageDoc = {
  path: "/camps",
  lede: "Friends build a place, then open it to everyone. Walk in.",
  hero: { name: "costume-neon", alt: "A person in a gold jacket and a flower crown walking into a camp lit in neon." },
  gallery: {"title": "Camps on the sand", "kicker": "From their site", "items": [{"name": "drone-camps", "alt": "A drone view of camps: buses, RVs, shade tents and a tall painted banner, with people gathering below.", "caption": "Camps from the air, a still from their video. Photo: theloveburn.com. No credit shown."}, {"name": "camp-tent-night", "alt": "A white camp tent on the sand at night, its doorway lit in warm light and hung with lanterns.", "caption": "A camp front at night. Photo: theloveburn.com. No credit shown."}]},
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
          href: SOURCES.camps,
        },
        {
          t: "p",
          text: "Each camp is led by a Theme Camp Organizer, or TCO. What a camp offers is a gift. Nobody there is paid and nothing is for sale.",
        },
      ],
    },
    {
      id: "visit",
      title: "Being a good guest",
      band: "paper",
      image: { name: "fire-performer", alt: "A fire performer swinging a burning staff under purple and orange light." },
      blocks: [
        {
          t: "list",
          items: [
            "**Bring your own reusable cup.** Their words: “Bring your cups.”",
            "**Ask first.** Before a photo, a hug, or a seat on something that looks like art.",
            "**Read the room.** Some camps welcome all ages. Some are for adults. Kids go only to family-friendly camps and areas.",
            "**Leave it cleaner.** Take your trash with you. There are no trash cans.",
            "**Lost something?** Camps keep found items and hand them to Quartermaster.",
          ],
        },
      ],
    },
    {
      id: "directory",
      title: "The 2027 camps",
      band: "night",
      blocks: [
        {
          t: "p",
          text: "The list of camps submitted for 2027 lives on the official site today, as an Airtable list. In this concept it becomes a directory you can search, with what each camp gifts and how to join.",
        },
        {
          t: "unknown",
          text: "The directory is not filled in here. Showing camps' submissions on a concept site needs a yes first.",
        },
        {
          t: "p",
          text: "On site, camp listings, events and music are in the Dust app.",
        },
        {
          t: "cta",
          items: [
            { label: "2027 camps on the official site", href: SOURCES.campDirectory, kind: "outline" },
            { label: "Get the Dust app", href: SOURCES.dust, kind: "outline" },
          ],
        },
      ],
    },
    {
      id: "join",
      title: "Find a camp, or go without",
      band: "paper",
      blocks: [
        {
          t: "steps",
          items: [
            {
              title: "Ask in the group",
              text: "Love Burn's answer to “Need Campmates or a Camp?” is its [Facebook group](https://www.facebook.com/groups/loveburngroup). Camps look for members there.",
            },
            {
              title: "Get your own ticket",
              text: "Camp codes for 2027 have gone out and had to be redeemed by December 6 to get the Early Bird price. New members buy in the main sale. See [Tickets](/tickets).",
            },
            {
              title: "Or camp in Open Camping",
              text: "It is for anyone without a camp. Volunteers called Open Camping Maestros help there. Members who join a camp late will most likely be placed here too.",
            },
          ],
        },
      ],
    },
    {
      id: "run",
      title: "Run one",
      band: "ember",
      blocks: [
        {
          t: "p",
          text: "Registration for 2027 closed on September 30, 2026. Registered camps can still send updates. Everything for organizers is on one page.",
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
