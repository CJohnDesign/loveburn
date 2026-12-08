import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Logos, graphics and video. Their logos, graphics and videos pages in one.
// The usage rules are theirs, quoted exactly.
const DRIVE = "https://drive.google.com/drive/folders/1hsz9Uc2NQb2iI4kpAkWxBs3NnJB9YyT2?usp=sharing";

export const page: PageDoc = {
  path: "/media",
  lede: "Logos, graphics and every after movie. Gifts and art, yes. Anything for sale, no.",
  hero: { name: "photographer-bay", alt: "A photographer standing knee deep in the bay, pointing a camera at the viewer." },
  cta: { label: "Get files on Google Drive", href: DRIVE },
  grammar: "editorial",
  gallery: {
    title: "Official graphics",
    kicker: "Every year a new theme",
    items: [
      { name: "poster-showtime", alt: "Love Burn's 2027 poster. SHOWTIME! You are not the audience. You are part of the show. February 11-14, 2027, Miami, Florida.", caption: "Love Burn 2027 official graphics: SHOWTIME!" },
      { name: "theme-2026", alt: "Theme art for Love Burn 2026: Island of Broken Toys.", caption: "Past Love Burn 2026 official graphics: Island of Broken Toys" },
      { name: "theme-2025", alt: "Theme art for Love Burn 2025: Realms of the Underworld.", caption: "Past Love Burn 2025 official graphics: Realms of the Underworld" },
      { name: "theme-2024", alt: "Theme art for Love Burn 2024: Sparkle Galactica.", caption: "Past Love Burn 2024 official graphics: Sparkle Galactica, graphics by Scott Stewart" },
      { name: "theme-2023", alt: "Theme art for Love Burn 2023.", caption: "Past Love Burn 2023 official graphics, by Dima Yastronaut" },
    ],
  },
  sections: [
    {
      id: "rules",
      title: "Love Burn logos",
      image: { name: "mark-ringleader", alt: "Love Burn's 2027 mark: a heart wearing a top hat." },
      blocks: [
        {
          t: "theirs",
          text: [
            "Logos and words “Love Burn” can be used by the community on gifts and art projects only.",
            "Any font is fine for the words: Love Burn.",
            "You can not use Love Burn words or logos on any products for sale.",
            "Usage should align with Love Burn's mission of growing a happy, prosperous community that encourages interactive art.",
            "Logos and graphics are permitted to be used on gifts and art projects only for Love Burn events.",
          ],
          by: "Love Burn",
        },
        { t: "cta", items: [{ label: "Google Drive link to logos", href: DRIVE }] },
        { t: "p", text: "Love Burn is a registered trademark." },
      ],
    },
    {
      id: "graphics",
      title: "Love Burn graphics",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: [
            "Love Burn actively protects the event and our community from exploitation and commodification, whether deliberate or accidental. The foundation of that protection is our policies for the use of intellectual property (“IP”) of the Love Burn.",
            "These policies have two objectives:",
            "Defend the concept of decommodification by limiting the use of photos and videos from the event, and of Love Burn's most recognizable words, symbols, and designs.",
            "Protect participants’ right to privacy, freedom of expression, and creative immediacy.",
            "Love Burn use Copyright and Trademark law to support our community principles. Love Burn® is an official registered trademark of The Love Burn, Inc.",
          ],
          by: "Love Burn, logo and name usage",
        },
        {
          t: "facts",
          rows: [
            { k: "2027", v: "Official graphics: SHOWTIME!", note: `[Get files on Google Drive](${DRIVE})` },
            { k: "2026", v: "Island of Broken Toys" },
            { k: "2025", v: "Realms of the Underworld" },
            { k: "2024", v: "Sparkle Galactica, graphics drawn and/or created by Scott Stewart", note: "[mrscottland.com](https://www.mrscottland.com/). Use for theme camp newsletters and posts. [Video](https://youtu.be/dBZbyWwp5DY)" },
            { k: "2023", v: "By Dima Yastronaut", note: "[yastronaut.com](https://yastronaut.com/)" },
          ],
        },
        {
          t: "videos",
          items: [{ id: "dBZbyWwp5DY", title: "Join Us for Love Burn 2024: Sparkle Galactica ... a space opera" }],
        },
        { t: "p", text: "**2026 graphics for gifts, full size.** Island of Broken Toys." },
        {
          t: "rows",
          items: [
            { label: "Love Burn in toy blocks, wide", line: "Full-size file, 4.8 MB.", href: "/files/graphics/love-burn-toy-blocks.png" },
            { label: "Love Burn script lettering", line: "Full-size file, 292 KB.", href: "/files/graphics/love-burn-script.png" },
            { label: "Island of Broken Toys banner with dates", line: "Full-size file, 630 KB.", href: "/files/graphics/broken-toys-banner-dates.jpeg" },
            { label: "Island of Broken Toys logo on blue, square", line: "Full-size file, 2.0 MB.", href: "/files/graphics/broken-toys-logo-blue.jpeg" },
            { label: "Island of Broken Toys logo on black, square", line: "Full-size file, 3.2 MB.", href: "/files/graphics/broken-toys-logo-black.png" },
            { label: "Island of Broken Toys with characters, Love Burn 2026", line: "Full-size file, 1.0 MB.", href: "/files/graphics/broken-toys-characters.jpeg" },
            { label: "Island of Broken Toys mark", line: "Full-size file, 537 KB.", href: "/files/graphics/broken-toys-mark.jpeg" },
            { label: "Island of Broken Toys mark, teal", line: "Full-size file, 1.1 MB.", href: "/files/graphics/broken-toys-mark-teal.png" },
            { label: "Island of Broken Toys beach banner", line: "Full-size file, 2.0 MB.", href: "/files/graphics/broken-toys-beach-banner.jpeg" },
            { label: "Island of Broken Toys on the beach", line: "Full-size file, 1.0 MB.", href: "/files/graphics/broken-toys-beach.jpeg" },
            { label: "Island of Broken Toys banner, wide", line: "Full-size file, 13.4 MB.", href: "/files/graphics/broken-toys-banner-wide.png" },
            { label: "Namas-Toy bunny", line: "Full-size file, 2.1 MB.", href: "/files/graphics/namas-toy-bunny.png" },
            { label: "Namas-Toy bunny and bear", line: "Full-size file, 2.0 MB.", href: "/files/graphics/namas-toy-pair.png" },
          ],
        },
        {
          t: "list",
          items: [
            "Logos, graphics, “Love Burn” words and art can be used on gifts and art projects only.",
            "Love Burn Logos CANNOT be used on any products for sale. The words “Love Burn” are a registered trademark.",
            "Just a flame design is in the folder too. It is not our logo, but if you want some flames to match: a PNG file without background.",
          ],
        },
        {
          t: "contacts",
          items: [{ who: "Created a cool graphic you want to share?", email: "art@theloveburn.com", note: "Please email it!" }],
        },
      ],
    },
    {
      id: "videos",
      title: "Videos: a history of magic",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "Watch videos to discover the magic that this Community of Creators, Doers and Participants create. Follow on YouTube: [@LoveBurn](https://www.youtube.com/@LoveBurn/videos).",
        },
        { t: "p", text: "**Love Burn 2025 After Movie and daily event recap videos**" },
        {
          t: "videos",
          items: [
            { id: "M_yBYiPMBMg", title: "Love Burn After Movie 2025" },
            { id: "OsoECD85zJc", title: "Love Burn 2025: Wednesday - Coming together to build magic" },
            { id: "DxieMPvZuSk", title: "Love Burn 2025: Thursday - The Magic Rises" },
            { id: "h9fZwBP3VrI", title: "Love Burn 2025: Friday Daily Recap" },
            { id: "hsW6Bshsti4", title: "Love Burn 2025: Saturday Daily Recap" },
            { id: "D4_nDOOZT_o", title: "Love Burn 2025 Daily Recap - Sunday" },
          ],
        },
        { t: "p", text: "**Love Burn 2024 After Movie and daily event recap videos**" },
        {
          t: "videos",
          items: [
            { id: "udnhnqVy4JU", title: "Love Burn 2024: After Movie - Sparkle Galactica Celebration of Interactive Art in Miami" },
            { id: "uyLBU0mlB_o", title: "Love Burner 2024 Day 1 Recap: Building the Art City" },
            { id: "kq3DXCWvmOA", title: "Love Burn 2024 Day 2: Planet VirKey Rises" },
            { id: "zOYXhOXOVNg", title: "Love Burn 2024 Day 3: The Community Arrives" },
            { id: "rbZUW7awZ6Q", title: "Love Burn 2024: Day 4: Friday Night Parade and Celebration" },
            { id: "RGT4_OaSJEU", title: "Love Burn 2024: Day 5: Fireworks, Flames, Dancing and Magic of Ending and Beginning" },
          ],
        },
        { t: "p", text: "**Love Burn 2023 After Movie and recaps**" },
        {
          t: "videos",
          items: [
            { id: "6ETquq0kips", title: "Love Burn Aftermovie 2023" },
            { id: "Zpr6w5N2Ouc", title: "Love Burner Art Insider: Love Burn 2023 Thursday Day 1: Participants Arrive" },
            { id: "Wz7py2V2h68", title: "Love Burner Art Insider: Love Burn 2023 Friday Recap on February 17, 2023" },
            { id: "lKtPcon8QAw", title: "Love Burner Art Insider: Love Burn 2023 Saturday Recap Video" },
          ],
        },
        {
          t: "p",
          text: "Don’t forget to connect with community creators on our Facebook Page: [@TheLoveBurn](https://www.facebook.com/theloveburn).",
        },
      ],
    },
  ],
  sources: [
    { label: "Logos, theloveburn.com/logos", url: SOURCES.logos },
    { label: "Graphics, theloveburn.com/graphics", url: SOURCES.graphics },
    { label: "Videos, theloveburn.com/videos", url: SOURCES.videos },
  ],
  next: [
    { label: "2027 theme", href: "/theme" },
    { label: "News", href: "/news" },
  ],
};
