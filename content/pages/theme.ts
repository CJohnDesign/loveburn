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
        },
        {
          t: "theirs",
          text: "These are times when we must show each other that human creativity lies in the simple act of performance, both the high aspirational and the lowly gutter, the classical and the \"so new it is still moist\".",
          by: event.themeBy,
        },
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
        },
        { t: "p", text: "On the wish list:" },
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
          text: "2027 art proposals are closed. Nobody is paid for workshops, music time, talks or classes. See [Art grants](/art-grants) and [Workshops and events](/workshops).",
        },
      ],
    },
    {
      id: "essay",
      title: "The whole essay",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: [
            "The world has become strange as the advent of the machine intelligentsia takes away creativity, attention spans shrink, algorithms whisper what we should watch, think, buy, and become, leaving humanity to wonder through all the noise, “What to do, what to do...?”",
            "Do we lay back and passively accept our fate, an inevitable malaise that slowly extinguishes the flames of creativity and collaborative fun efforts....or do we collectively gather our friends, find a nice corner of the world, and together create an experience where we can shout... \"SHOWTIME!!!\"",
            "We must find our voices, sing to the heights, cajole and dance, and celebrate what it means to be alive and human. From the first campfires of conscious man, where hairy Gruk made fun of upright Muk, and the others warm-heartedly pointed and laughed, humanity has performed for each other, told stories, performed epic poems, recalled stories, made films and shows, and for those fleeting moments amongst friends and family, escaped together.",
            "Do not give up the stage, my friends, for the world needs your performances and stories. The upcoming tsunami of forced artificial creativity does not know anything about the nuances of humor, the anti-hero, or how to play an inspirational guitar solo that makes you cry, smile, and think horny thoughts at the same time. We still, for the moment, are the keepers of that self-inspired and shared flame, so keep it alight, feed it with your creative energy, and hold that torch high to illuminate the machine-made darkness we fear lies ahead.",
            "Beware of the LLM dragons deep inside the cave who tell you a better-worded prompt will make life easier. These are times when we must show each other that human creativity lies in the simple act of performance, both the high aspirational and the lowly gutter, the classical and the \"so new it is still moist\".",
            "Love Burn 2027's theme \"Showtime!\" is an homage to the dynamic energy of performance. Bring your too-small tap shoes, your flaming torches, your sparkly showgirl vests, your dirty jazz hands and show us what you got. We are the all-spectating, all-participating crap of the world, and in these tired and stressful times we need the outlet of both performing and active audience support. Find a performance art form you love, and push it into a strange and wonderful new place.",
            "Love Burn will be setting aside a much-larger percentage of the art grants this year to help performance groups and live acts attend. We are not a music festival, yet every year we relish the increase of live music and staged acts amongst us. Let's get more this year. Live acoustic music, edgy Shakespeare, lousy Broadway showtunes around a keyboard at 2am, risqué circus acts...did someone say Beckett? Dust off that high school soliloquy that impressed the cute red-head, put some slide oil on that pawn shop trombone, gather your campmates and throw down some Bollywood dance moves - it is all about putting your inner drama queen on stage for this burn.",
            "So with the rising drumroll, the bass drum kick, the cymbal crash, and limelights flooding the first act, join us on the greatest stage ever created by you - Love Burn 2027 \"Showtime!\" welcomes you to Virginia Key astride beautiful Miami, Florida this February 11th-14th, 2027.",
          ],
          by: event.themeBy,
        },
        { t: "p", text: "Need some help? Email [tickets@theloveburn.com](mailto:tickets@theloveburn.com)." },
      ],
    },
    {
      id: "schedules",
      title: "Theme camp schedules, workshops, music and dance",
      fold: true,
      blocks: [
        { t: "p", text: "What camps have shared so far. Filter and sort inside each list." },
        {
          t: "embed",
          title: "Theme Camp Schedules",
          src: "https://airtable.com/embed/appymoMM8GAdlplDS/shrmQDr19qdKK4Stu?backgroundColor=cyan&viewControls=on",
          open: "https://airtable.com/appymoMM8GAdlplDS/shrmQDr19qdKK4Stu",
        },
        {
          t: "embed",
          title: "Workshops Gallery",
          src: "https://airtable.com/embed/appymoMM8GAdlplDS/shrCcg8XlDX1jitCk?backgroundColor=cyan&viewControls=on",
          open: "https://airtable.com/appymoMM8GAdlplDS/shrCcg8XlDX1jitCk",
        },
        {
          t: "embed",
          title: "Music and Dance",
          src: "https://airtable.com/embed/appymoMM8GAdlplDS/shrlutwNgZeM3to7D?backgroundColor=cyan&viewControls=on",
          open: "https://airtable.com/appymoMM8GAdlplDS/shrlutwNgZeM3to7D",
        },
        {
          t: "embed",
          title: "Music and Dance Calendar",
          src: "https://airtable.com/embed/appymoMM8GAdlplDS/shrL5fyowTQ7LzWxZ?backgroundColor=cyan&viewControls=on",
          open: "https://airtable.com/appymoMM8GAdlplDS/shrL5fyowTQ7LzWxZ",
        },
      ],
    },
    {
      id: "mark",
      title: "Logos and past themes",
      fold: true,
      blocks: [
        {
          t: "p",
          text: [
            "Logos and graphics can be used on gifts and art projects only. They CANNOT be used on any products for sale.",
            "Past themes: Island of Broken Toys (2026), Realms of the Underworld (2025) and Sparkle Galactica (2024).",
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
