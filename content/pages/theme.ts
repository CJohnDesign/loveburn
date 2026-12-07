import type { PageDoc } from "@/lib/content";
import { SOURCES, event } from "@/lib/facts";

// 2027 theme. Grammar: bands, poster scale. The essay is theirs and is
// quoted exactly. Their 2027 poster leads the page (docs/DESIGN.md).
export const page: PageDoc = {
  path: "/theme",
  lede: event.posterLine,
  hero: { name: "hero-art", alt: "The art from Love Burn's 2027 poster: a crowd around a glowing heart sculpture with wings, and a fire spinner." },
  grammar: "bands",
  sections: [
    {
      id: "showtime",
      title: "Showtime!",
      kicker: "The 2027 theme",
      band: "ember",
      poster: true,
      blocks: [
        { t: "p", text: event.themeLine },
        {
          t: "theirs",
          text: "Love Burn 2027's theme \"Showtime!\" is an homage to the dynamic energy of performance. Bring your too-small tap shoes, your flaming torches, your sparkly showgirl vests, your dirty jazz hands and show us what you got.",
          by: event.themeBy,
          href: SOURCES.theme,
        },
      ],
    },
    {
      id: "why",
      title: "Why this, why now",
      band: "night",
      image: { name: "poster-showtime", alt: "Love Burn's 2027 poster. SHOWTIME! You are not the audience. You are part of the show. February 11-14, 2027, Miami, Florida." },
      blocks: [
        {
          t: "theirs",
          text: [
            "Do we lay back and passively accept our fate, an inevitable malaise that slowly extinguishes the flames of creativity and collaborative fun efforts....or do we collectively gather our friends, find a nice corner of the world, and together create an experience where we can shout... \"SHOWTIME!!!\"",
            "Do not give up the stage, my friends, for the world needs your performances and stories.",
          ],
          by: event.themeBy,
          href: SOURCES.theme,
        },
        {
          t: "p",
          text: "The essay is about people making things for each other, by hand and in person, in a year when machines offer to do it for us. Its answer is a stage, and you on it.",
        },
        {
          t: "theirs",
          text: "These are times when we must show each other that human creativity lies in the simple act of performance, both the high aspirational and the lowly gutter, the classical and the \"so new it is still moist\".",
          by: event.themeBy,
          href: SOURCES.theme,
        },
        { t: "cta", items: [{ label: "Read the full essay", href: SOURCES.theme, kind: "outline" }] },
      ],
    },
    {
      id: "performance",
      title: "More live acts this year",
      band: "paper",
      blocks: [
        {
          t: "theirs",
          text: "Love Burn will be setting aside a much-larger percentage of the art grants this year to help performance groups and live acts attend. We are not a music festival, yet every year we relish the increase of live music and staged acts amongst us. Let's get more this year.",
          by: event.themeBy,
          href: SOURCES.theme,
        },
        { t: "p", text: "What they are asking for, in their words:" },
        {
          t: "list",
          items: [
            "Live acoustic music",
            "Edgy Shakespeare",
            "Lousy Broadway showtunes around a keyboard at 2am",
            "Risqué circus acts",
            "“Dust off that high school soliloquy”",
            "“Put some slide oil on that pawn shop trombone”",
            "“Gather your campmates and throw down some Bollywood dance moves”",
          ],
        },
        {
          t: "p",
          text: "Art proposals for 2027 are closed. Nobody is paid to perform: acts come as gifts, most of them hosted by a camp. See [Art grants](/art-grants) and [Workshops and events](/workshops).",
        },
      ],
    },
    {
      id: "bring",
      title: "How to show up for it",
      band: "night",
      blocks: [
        {
          t: "steps",
          items: [
            { title: "Pack a costume", text: "Theme, camp, or anything fun. Clothing is required outside the clothing optional zones. See the [Survival guide](/guide)." },
            { title: "Bring an act, however small", text: "A song, a monologue, a card trick. Find a camp with a stage and ask." },
            { title: "Be a good audience", text: "Their phrase is “active audience support”. Clap loudly. Ask before you film." },
          ],
        },
        {
          t: "photos",
          items: [
            { name: "fire-performer", alt: "A fire performer swinging a burning staff under purple and orange light." },
            { name: "dome-fire-line", alt: "A DJ under a geodesic dome with a line of flames burning along the front of the booth." },
          ],
        },
      ],
    },
    {
      id: "mark",
      title: "A new mark every year",
      band: "paper",
      blocks: [
        {
          t: "p",
          text: [
            "The logo changes with the theme. For 2027 it is a heart in a top hat. Love Burn shares its logos and theme graphics for gifts and art projects only, never for anything sold.",
            "Past themes named on their site: Island of Broken Toys (2026), Realms of the Underworld (2025) and Sparkle Galactica (2024).",
          ],
        },
        {
          t: "cta",
          items: [
            { label: "Logos and graphics", href: "/media", kind: "solid" },
            { label: "Past themes", href: "/history", kind: "outline" },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "2027 theme essay", url: SOURCES.theme },
    { label: "Love Burn home page", url: SOURCES.home },
    { label: "Workshops page (nobody is paid)", url: SOURCES.workshops },
    { label: "Graphics page (usage, past themes)", url: SOURCES.graphics },
    { label: "Art submissions (proposals closed)", url: SOURCES.art },
  ],
  next: [
    { label: "Art", href: "/art" },
    { label: "Workshops and events", href: "/workshops" },
    { label: "Tickets", href: "/tickets" },
  ],
};
