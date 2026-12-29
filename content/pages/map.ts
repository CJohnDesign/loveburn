import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Map. Grammar: editorial. Mirrors their /map page: 2027 maps coming soon,
// then every past map, Google map and Earth link they keep.
export const page: PageDoc = {
  path: "/map",
  lede: "2027 maps are coming soon. Past maps are here.",
  chip: { label: "Coming soon", kind: "closed" },
  gallery: {"title": "Past maps", "kicker": "2026 and 2025", "items": [{"name": "map-2026", "alt": "The illustrated 2026 Love Burn site map: the park along the bay with camps, art and roads marked, and a key on the right.", "caption": "PAST 2026 Graphic Map with Key, side 1. Love Burn Placement team. Tap to open it full size.", "wide": true, "full": true}, {"name": "map-zones", "alt": "The zone map: the shore split into numbered zones 1 to 14, with V Gate, A Gate and no camping areas marked.", "caption": "PAST 2026 Zone Map, 11/23/2025. Love Burn. Tap to open it full size.", "wide": true, "full": true}, {"name": "map-context", "alt": "The context map: main lot parking, check in at the main gate, two placement gates, shuttle stops and RV open camping.", "caption": "PAST 2026 Context Map, 11/23/2025. Love Burn.", "full": true}, {"name": "map-2026-camps", "alt": "The other side of the 2026 map: an alphabetical list of camps and art with grid locations.", "caption": "PAST 2026 Graphic Map, side 2: camp and art list. Love Burn Placement team. Tap to open it full size.", "full": true}, {"name": "map-2025", "alt": "The 2025 Realms of the Underworld site map with its camp list.", "caption": "PAST 2025 Graphics Map. Love Burn. Tap to open it full size.", "full": true}, {"name": "aerial-site", "alt": "A wide aerial view of the event on the shore of the bay: tents, domes and vehicles among the trees.", "caption": "The city from the air. Photo: Love Burn.", "wide": true}]},
  grammar: "editorial",
  sections: [
    {
      id: "2027",
      title: "2027 maps: coming soon",
      blocks: [
        {
          t: "list",
          items: ["2027 Google Map: coming soon.", "2027 Shuttle Map: coming soon."],
        },
        {
          t: "p",
          text: "Past maps are below. On site, Love Burn uses the app called Dust for camp and event listings.",
        },
        {
          t: "cta",
          items: [
            { label: "Gate hours", href: "/schedule", kind: "solid" },
            { label: "Get the Dust app", href: SOURCES.dust, kind: "outline" },
          ],
        },
      ],
    },
    {
      id: "2026",
      title: "PAST: Love Burn 2026 maps",
      fold: true,
      blocks: [
        {
          t: "p",
          text: [
            "**2026 Graphic Map with Key.** Old map, last saved 1/30/26. Side 1 and Side 2 are in the maps above: tap one to open it full size and save it to your device.",
            "**2026 Event Site Map v3.** Old map, version 4 posted 2/4/2026. Click the top left square icon on the map to open the Map Key and find your theme camp or art project.",
          ],
        },
        {
          t: "embed",
          title: "PAST Love Burn 2026 Event Site Map (Google Map)",
          src: "https://www.google.com/maps/d/embed?mid=1vxScg_HJkn9lQFnljYaUjMY092cigAI&ehbc=2E312F",
          open: "https://www.google.com/maps/d/u/0/edit?mid=1vxScg_HJkn9lQFnljYaUjMY092cigAI&usp=sharing",
          height: 560,
        },
        {
          t: "p",
          text: "**2026 Updated Zone Map** and **2026 Context Map**, both 11/23/2025, are in the maps above.",
        },
        {
          t: "cta",
          items: [
            { label: "Zone map download", href: "/files/maps/2026-zone-map.png", kind: "outline" },
            { label: "Context map", href: "/files/maps/2026-context-map.png", kind: "outline" },
            { label: "Google Earth", href: "https://earth.google.com/web/data=MigKJgokCiAxUEZxeExTcHRhSXJTYnZrc3NBMGlRRGJaOW90QTY4RSAC", kind: "outline" },
            { label: "Earth map (Google My Maps)", href: "https://www.google.com/maps/d/edit?mid=1JlzBspUpqaBXdOvTPSMEqLmY4a6al8U&usp=sharing", kind: "outline" },
          ],
        },
        {
          t: "theirs",
          text: [
            "Huge Thanks to Placement Council! This map took hundreds of hours to fine tune.",
            "Thank you BW, KG, JM, SC, GG and the entire Placement Team!",
          ],
          by: "Love Burn, on the 2026 map",
        },
      ],
    },
    {
      id: "past",
      title: "PAST: 2025, 2024 and 2023 maps",
      fold: true,
      blocks: [
        {
          t: "rows",
          items: [
            { label: "2025 Graphics Map", line: "Realms of the Underworld. In the maps above, tap to open.", href: "/img/map-2025-1800.webp" },
            { label: "2024 Graphics Map", line: "Large image file.", href: "/files/maps/2024-graphics-map.jpeg" },
            { label: "2024 Shuttle Map", line: "Image file.", href: "/files/maps/2024-shuttle-map.jpeg" },
            {
              label: "2023 Google Earth Map",
              line: "Thanks to Terravision.",
              href: "https://earth.google.com/web/data=MjUKMwoxCiAxVlNfTGNjS1A1MFFrdzIyUG5BUHhvRFQ5c0RFS1BCbxILCgllMzU0N2JlXzAgAg",
            },
            { label: "2023 Google Map", line: "Image file.", href: "/files/maps/2023-google-map.png" },
            { label: "2023 Shuttle Map", line: "Image file.", href: "/files/maps/2023-shuttle-map.png" },
          ],
        },
      ],
    },
    {
      id: "ground",
      title: "Zones",
      fold: true,
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Zones 1 to 9", v: "Historic Virginia Key Beach Park.", note: "As grouped on the 2027 RV pumpout list: zones 1 to 4 and 5 to 9." },
            { k: "Zones 10 to 12", v: "Arthur Lamb Road, or Burner Blvd." },
            { k: "Zone 14", v: "Open Camping, on Arthur Lamb Road." },
            { k: "Zone 4", v: "Quartermaster, with Lost and Found." },
            {
              k: "Zones 5, 6, 7, 8",
              v: "ONLY these zones are clothing optional.",
              note: "Only within Historic Virginia Key Beach Park.",
            },
            { k: "D-Lot", v: "Towed vehicles are moved here and charged a towing fee." },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Maps", url: SOURCES.map },
    { label: "Survival guide (clothing optional zones, Lost and Found, D-Lot)", url: SOURCES.survival },
    { label: "RV pumpouts 2027 (zone groups)", url: SOURCES.pumpouts },
    { label: "Ticket questions and RV page (where RVs go)", url: SOURCES.ticketQuestions },
    { label: "Workshops page (Dust app)", url: SOURCES.workshops },
  ],
  next: [
    { label: "Getting there", href: "/getting-there" },
    { label: "Theme camps", href: "/camps" },
  ],
};
