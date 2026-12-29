import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// History. Grammar: editorial. Only what their site says today: the themes
// and dates on their own theme art, the 2021 line, and their /music page.
export const page: PageDoc = {
  path: "/history",
  lede: "On the Virginia Key beaches in Miami since 2014.",
  hero: { name: "sparky-unicorn", alt: "A unicorn sculpture made of colored light at night. Lettering on the photo reads Sparky the Unicorn, The Love Burn 2020." },
  gallery: {"title": "Every year a new bill", "kicker": "Their theme art", "items": [{"name": "theme-2026", "alt": "Theme art: Island of Broken Toys in ornate lettering over a pile of toys, with the dates February 5-8, 2026 and Virginia Key, Miami FL.", "caption": "2026: Island of Broken Toys. Theme art by Love Burn.", "wide": true}, {"name": "theme-2025", "alt": "Theme art: Realms of the Underworld lettering over a fiery gate, with the dates February 13-16, 2025.", "caption": "2025: Realms of the Underworld. Theme art by Love Burn."}, {"name": "theme-2024", "alt": "Theme art: Love Burn presents Sparkle Galactica, a space opera stage with the dates February 15-18, 2024.", "caption": "2024: Sparkle Galactica. Theme art by Love Burn."}, {"name": "theme-2023", "alt": "Theme art: Carnavale, Masquerade of Fools, two gold masks forming a heart, with the dates February 16-19, 2023.", "caption": "2023: Carnavale, Masquerade of Fools. Theme art by Love Burn."}, {"name": "theme-2026-marionette", "alt": "Poster: a marionette dancer inside a red ribbon heart under ornate Love Burn lettering.", "caption": "2026 poster. Art by Love Burn."}, {"name": "poster-showtime", "alt": "The 2027 SHOWTIME! poster: a crowd around a burning heart, with the line You are not the audience. You are part of the show.", "caption": "2027: SHOWTIME! Poster by Love Burn."}]},
  grammar: "editorial",
  sections: [
    {
      id: "start",
      title: "Since 2014",
      blocks: [
        {
          t: "theirs",
          text: "Love Burn has created annual community-driven events that encourage interactive small to large-scale art on the Virginia Key Beaches in Miami since 2014.",
          by: "Love Burn",
        },
        {
          t: "facts",
          rows: [
            { k: "2027", v: "SHOWTIME!", note: "February 11 to 14. See [the theme](/theme)." },
            { k: "2026", v: "Island of Broken Toys", note: "February 5 to 8." },
            { k: "2025", v: "Realms of the Underworld", note: "February 13 to 16." },
            { k: "2024", v: "Sparkle Galactica", note: "February 15 to 18. Graphics by Scott Stewart." },
            { k: "2023", v: "Carnavale: Masquerade of Fools", note: "February 16 to 19. Graphics by Dima Yastronaut." },
            { k: "2021", v: "No Event Occurred in 2021 due to Global Pandemic." },
          ],
        },
        {
          t: "p",
          text: "Love Burn is no longer affiliated in any way with Burning Man Project as of 2024. It is inspired by the [10 Principles](/principles).",
        },
        {
          t: "rows",
          items: [
            { label: "Past maps", line: "2026, 2025, 2024 and 2023.", href: "/map" },
            { label: "Videos", line: "After movies and daily recaps, 2023 to 2025.", href: "/media" },
            { label: "Finances since 2014", line: "A report for every event year.", href: "/finances" },
            { label: "Past graphics", line: "Theme art for 2023 to 2027.", href: "/media" },
          ],
        },
      ],
    },
    {
      id: "music",
      title: "Share your music played at Love Burn 2025",
      fold: true,
      blocks: [
        { t: "p", text: "Played a set? Share your set list." },
        {
          t: "embed",
          title: "Share your set list",
          src: "https://airtable.com/embed/appBVGHrE40qo2kh5/shrOxv5r8eO4hVVsI",
          open: "https://airtable.com/appBVGHrE40qo2kh5/shrOxv5r8eO4hVVsI",
          height: 720,
        },
        {
          t: "cta",
          items: [
            { label: "Tell us about your workshops and music", href: "https://airtable.com/appymoMM8GAdlplDS/shrtU2NJP5CbeeNog", kind: "outline" },
            { label: "Share your theme camp schedule", href: "https://edit.dust.events/loveburn/events", kind: "outline" },
            { label: "Videos", href: "https://www.youtube.com/@Loveburn", kind: "outline" },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Graphics page (themes and theme art by year)", url: SOURCES.graphics },
    { label: "Full Disclosure, the 2021 line", url: SOURCES.finances },
    { label: "Love Burn home page, the status notice", url: SOURCES.home },
    { label: "Share your music", url: "https://theloveburn.com/music" },
  ],
  next: [
    { label: "2027 theme", href: "/theme" },
    { label: "Who runs Love Burn", href: "/about" },
  ],
};
