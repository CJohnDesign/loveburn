import type { PageDoc } from "@/lib/content";
import { SOURCES, event } from "@/lib/facts";

// History. Grammar: chaptered editorial. Dates and themes by year, with gaps
// shown as gaps. Year rows come from docs/research/event.md, part 2, section 1.
export const page: PageDoc = {
  path: "/history",
  lede: "Love Burn has camped on the same beach since 2014. Here is every year we could find, with its dates and theme.",
  hero: { name: "sparky-unicorn", alt: "A unicorn sculpture made of colored light at night. Lettering on the photo reads Sparky the Unicorn, The Love Burn 2020." },
  gallery: {"title": "Every year a new bill", "kicker": "Their theme art", "items": [{"name": "theme-2026", "alt": "Theme art: Island of Broken Toys in ornate lettering over a pile of toys, with the dates February 5-8, 2026 and Virginia Key, Miami FL.", "caption": "2026: Island of Broken Toys. Theme art by Love Burn, from theloveburn.com/graphics. No artist credit shown.", "wide": true}, {"name": "theme-2025", "alt": "Theme art: Realms of the Underworld lettering over a fiery gate, with the dates February 13-16, 2025.", "caption": "2025: Realms of the Underworld. Theme art by Love Burn. No artist credit shown."}, {"name": "theme-2024", "alt": "Theme art: Love Burn presents Sparkle Galactica, a space opera stage with the dates February 15-18, 2024.", "caption": "2024: Sparkle Galactica. Theme art by Love Burn. No artist credit shown."}, {"name": "theme-2023", "alt": "Theme art: Carnavale, Masquerade of Fools, two gold masks forming a heart, with the dates February 16-19, 2023.", "caption": "2023: Carnavale, Masquerade of Fools. Theme art by Love Burn. No artist credit shown."}, {"name": "theme-2026-marionette", "alt": "Poster: a marionette dancer inside a red ribbon heart under ornate Love Burn lettering.", "caption": "2026 poster. Art by Love Burn. No artist credit shown."}, {"name": "poster-showtime", "alt": "The 2027 SHOWTIME! poster: a crowd around a burning heart, with the line You are not the audience. You are part of the show.", "caption": "2027: SHOWTIME! Poster by Love Burn. No artist credit shown."}]},
  grammar: "editorial",
  sections: [
    {
      id: "start",
      title: "How it started",
      blocks: [
        {
          t: "p",
          text: [
            "The first Love Burn ran February 14 to 16, 2014, on Virginia Key in Miami. It was Valentine's Day weekend.",
            "The finances page is signed by “Prosperity, Founder of Love Burn”.",
            "They describe it as “Interactive Art Community Event in Miami, Florida since 2014”.",
          ],
        },
        {
          t: "theirs",
          text: event.mission,
          by: "Love Burn's mission",
          href: SOURCES.home,
        },
      ],
    },
    {
      id: "years",
      title: "Year by year",
      blocks: [
        {
          t: "table",
          caption: "Love Burn dates and themes, 2014 to 2027. Sources for each row are in the research file linked below.",
          head: ["Year", "Dates", "Theme"],
          rows: [
            ["2014", "February 14 to 16", "Cheesy 80's TV Shows"],
            ["2015", "February 13 to 16", "Superheros (and Villains)"],
            ["2016", "January 28 to 31", "Fairy Tales"],
            ["2017", "Dates not found", "Vintage video games, arcade games and classic board games"],
            ["2018", "January 26 to 28. One source says January 25 to 28", "World's Fair"],
            ["2019", "January 24 to 28", "Lost Island of Taboo"],
            ["2020", "February 6 to 9", "Femme Futuro: The Matriarchy Reloaded"],
            ["2021", "No event", "“No Event Occurred in 2021 due to Global Pandemic.”"],
            ["2022", "February 10 to 13", "Magnificent Mythical Menagerie"],
            ["2023", "February 16 to 19", "Carnevale: Masquerade of Fools"],
            ["2024", "February 15 to 18", "Sparkle Galactica: A Space Opera"],
            ["2025", "February 13 to 16", "Realms of the Underworld"],
            ["2026", "February 5 to 8", "Island of Broken Toys"],
            ["2027", "February 11 to 14", "SHOWTIME!"],
          ],
        },
        { t: "unknown", text: "The 2017 dates were not found in any source we read. The row stays open until the org fills it in." },
        { t: "p", text: "This year's theme has its own page: [SHOWTIME!](/theme)." },
      ],
    },
    {
      id: "park",
      title: "The park",
      blocks: [
        {
          t: "p",
          text: [
            "Every edition we found was held at Historic Virginia Key Beach Park. No other venue turned up in any source.",
            "The park opened on August 1, 1945. It was placed on the National Register of Historic Places in August 2002 and reopened to the public on February 22, 2008. It covers 82 acres, with a half mile of beach.",
            "It is a public park in a major city, and the event's rules follow from that. See [Leave no trace](/leave-no-trace).",
          ],
        },
      ],
    },
    {
      id: "status",
      title: "Love Burn and Burning Man",
      blocks: [
        { t: "p", text: `${event.status} It is inspired by the 10 Principles.` },
        {
          t: "facts",
          rows: [
            { k: "2015", v: "The first year as an official Burning Man regional event.", note: "Per the Burning Man Journal, February 10, 2015." },
            { k: "October 2024", v: "The affiliation ended.", note: "Their notice: “Love Burn is no longer affiliated in any way with Burning Man Project as of 2024.”" },
          ],
        },
        { t: "p", text: "The principles they keep, and the two they added, are on [Principles](/principles)." },
      ],
    },
    {
      id: "archive",
      title: "Maps and after movies",
      blocks: [
        {
          t: "rows",
          items: [
            { label: "Past maps", line: "The 2023 to 2026 maps, kept under the current one.", href: "/map" },
            { label: "After movies", line: "Recaps on the Love Burn YouTube channel.", href: SOURCES.youtube },
            { label: "Reports since 2014", line: "A profit and loss report for every event year.", href: "/finances" },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Research file: history, dates and themes by year, with every source", url: SOURCES.research },
    { label: "Full Disclosure, the 2021 line", url: SOURCES.finances },
    { label: "Love Burn home page, the status notice and mission", url: SOURCES.home },
    { label: "Burning Man Journal, February 10, 2015", url: "https://journal.burningman.org/2015/02/burning-man-arts/brc-art/artist-update-charlie-smith/" },
    { label: "Virginia Key, Wikipedia (park history)", url: "https://en.wikipedia.org/wiki/Virginia_Key" },
  ],
  next: [
    { label: "2027 theme", href: "/theme" },
    { label: "Who runs Love Burn", href: "/about" },
  ],
};
