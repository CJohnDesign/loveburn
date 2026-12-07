import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Map. Grammar: editorial. The 2027 map is not published, so the page says
// so first, then gives what is known about the ground in words.
export const page: PageDoc = {
  path: "/map",
  lede: "The 2027 map is not out yet. Until it is, here is what we know about the ground, and where the past maps live.",
  chip: { label: "Coming soon", kind: "closed" },
  gallery: {"title": "Their maps", "kicker": "From their site", "items": [{"name": "map-2026", "alt": "The illustrated 2026 Love Burn site map: the park along the bay with camps, art and roads marked, and a key on the right.", "caption": "2026 site map, last year's city. Love Burn Placement team. Tap to open it full size.", "wide": true, "full": true}, {"name": "map-zones", "alt": "The zone map: the shore split into numbered zones 1 to 14, with V Gate, A Gate and no camping areas marked.", "caption": "Zone map. Love Burn. Tap to open it full size.", "wide": true, "full": true}, {"name": "map-context", "alt": "The context map: main lot parking, check in at the main gate, two placement gates, shuttle stops and RV open camping.", "caption": "Context map: gates, parking and shuttle stops. Love Burn.", "full": true}, {"name": "map-2026-camps", "alt": "The other side of the 2026 map: an alphabetical list of camps and art with grid locations.", "caption": "2026 camp and art list. Love Burn Placement team. Tap to open it full size.", "full": true}, {"name": "map-2025", "alt": "The 2025 Realms of the Underworld site map with its camp list.", "caption": "2025 site map. Love Burn. Tap to open it full size.", "full": true}, {"name": "aerial-site", "alt": "A wide aerial view of the event on the shore of the bay: tents, domes and vehicles among the trees.", "caption": "The city from the air. Photo: theloveburn.com. No credit shown.", "wide": true}]},
  grammar: "editorial",
  sections: [
    {
      id: "2027",
      title: "The 2027 map",
      blocks: [
        {
          t: "unknown",
          text: "Love Burn's map page reads “2027 Maps - COMING SOON”, for both the site map and the shuttle map. When they publish, this page shows it first, sized for a phone.",
        },
        {
          t: "p",
          text: "On site, Love Burn uses the Dust app for camp and event listings. Download it before you arrive.",
        },
        { t: "cta", items: [{ label: "Get the Dust app", href: SOURCES.dust, kind: "outline" }] },
      ],
    },
    {
      id: "ground",
      title: "The lay of the land",
      blocks: [
        {
          t: "p",
          text: "Love Burn sits on Historic Virginia Key Beach Park and along Arthur Lamb Road, which they call Burner Blvd. The site is flat and split into numbered zones. These are the zone facts Love Burn has published for 2027:",
        },
        {
          t: "facts",
          rows: [
            { k: "Zones 1 to 9", v: "The park side.", note: "From the 2027 pumpout list, which groups zones 1 to 4 and 5 to 9 under Historic Virginia Key Beach Park." },
            { k: "Zones 10 to 12", v: "Arthur Lamb Road, or Burner Blvd." },
            { k: "Zone 14", v: "Open Camping, on Arthur Lamb Road." },
            { k: "Zone 4", v: "Quartermaster, with Lost and Found." },
            {
              k: "Zones 5, 6, 7, 8",
              v: "The only clothing optional zones.",
              note: "Everywhere else is clothing required. Their words: “We are still in a Public Park in a major City.”",
            },
            { k: "RVs", v: "Most are placed on Arthur Lamb Road, not inside the main venue." },
            { k: "D-Lot", v: "Where towed vehicles go.", note: "With a towing fee." },
          ],
        },
        {
          t: "unknown",
          text: "Zone numbers can move between years. Treat these as a guide until the 2027 map is out. The check-in address is also pending: see [Getting there](/getting-there).",
        },
      ],
    },
    {
      id: "find",
      title: "Finding things on site",
      blocks: [
        {
          t: "list",
          items: [
            "**A camp or an event:** the Dust app. See [Theme camps](/camps) and [Workshops and events](/workshops).",
            "**Help:** a Ranger, or anyone with an event radio. See [Consent and conduct](/consent).",
            "**Something you lost:** Quartermaster in Zone 4. Label your things.",
            "**Your way in the dark:** a headlamp. Their words: “Don't step in a hole or on a person.”",
          ],
        },
      ],
    },
    {
      id: "past",
      title: "Past maps",
      blocks: [
        {
          t: "p",
          text: "The official map page keeps the maps from 2026, 2025, 2024 and 2023: illustrated maps with a key, zone maps, shuttle maps and Google Earth views. They are large image files, so open them on wifi.",
        },
        {
          t: "theirs",
          text: "Huge Thanks to Placement Council! This map took hundreds of hours to fine tune.",
          by: "Love Burn, map page, on the 2026 map",
          href: SOURCES.map,
        },
        { t: "cta", items: [{ label: "Past maps on the official site", href: SOURCES.map, kind: "outline" }] },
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
