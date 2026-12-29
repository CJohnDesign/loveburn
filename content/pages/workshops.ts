import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Workshops and events. Grammar: bands. Mirrors their /workshops page: Dust
// listing links for organizers, the three Airtable lists, their FAQ answers.
export const page: PageDoc = {
  path: "/workshops",
  lede: "We love events, music and workshops. All free. Listings live in the Dust app.",
  hero: { name: "performer-shakti", alt: "A performer standing in dark water with both arms raised, head thrown back." },
  grammar: "bands",
  sections: [
    {
      id: "cost",
      title: "How much do classes cost?",
      image: { name: "costume-neon", alt: "A person in a gold jacket and a flower crown walking into a camp lit in neon." },
      blocks: [
        {
          t: "theirs",
          text: [
            "Nada.",
            "Love Burn celebrates the gifting economy. Participants bring their talents, skills, stories, music, ideas, and creative sparks to share with the community.",
          ],
          by: "Love Burn",
        },
      ],
    },
    {
      id: "dust",
      title: "Theme camp organizers: get listed in Dust",
      blocks: [
        {
          t: "p",
          text: "Love Burn is using the app called DUST for events and camp listings. Get listed and share your workshops there.",
        },
        {
          t: "cta",
          items: [
            { label: "TC listing in DUST", href: "https://edit.dust.events/loveburn/camps", kind: "solid" },
            { label: "TC events in DUST", href: "https://edit.dust.events/loveburn/events", kind: "solid" },
            { label: "Get the Dust app", href: SOURCES.dust, kind: "outline" },
          ],
        },
      ],
    },
    {
      id: "lists",
      title: "Workshops, music and dance",
      fold: true,
      blocks: [
        {
          t: "embed",
          title: "Workshops Gallery",
          src: "https://airtable.com/embed/appymoMM8GAdlplDS/shrCcg8XlDX1jitCk?backgroundColor=cyan&viewControls=on",
          open: "https://airtable.com/appymoMM8GAdlplDS/shrCcg8XlDX1jitCk/tblkSTcICj8wfcYWj?backgroundColor=cyan&viewControls=on",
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
      id: "teach",
      title: "Have something to teach?",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: "Bring it. Connect with a Theme Camp to host it.",
          by: "Love Burn",
        },
        {
          t: "rows",
          items: [
            { label: "Non-TC events: workshops or music", line: "Not with a theme camp? Share it here.", href: "/history#music" },
            { label: "Want to bring a performance art piece?", line: "Submit an art proposal.", href: "/art-grants" },
            { label: "Find a host", line: "The 2027 theme camps.", href: "/camps" },
          ],
        },
      ],
    },
    {
      id: "paid",
      title: "Do teachers, musicians, artists or speakers get paid?",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: [
            "Not for workshops, music time, talks, or classes.",
            "As an art-focused event, Love Burn does not pay participants to teach classes, play music, speak, or host workshops. Love Burn is a participatory event built around gifting, creativity, and shared effort.",
            "The event provides the venue, the people, the environment, and the opportunity for expression.",
            "Love Burn does award many art grants to help fund the building, shipping, and installation of interactive art projects. Over the last several years, Love Burn has awarded millions of dollars in support to more than a thousand interactive art projects.",
          ],
          by: "Love Burn",
        },
      ],
    },
    {
      id: "tickets",
      title: "Does everyone buy a ticket?",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: [
            "Everyone buys a ticket to help cover event production costs.",
            "Bathrooms cost money. Power grids cost money. Venue costs money. Infrastructure costs money. Keeping the event safe, clean, and functional costs money.",
            "Love Burn is volunteer-run. Everyone helps bring the magic.",
          ],
          by: "Love Burn",
        },
        { t: "cta", items: [{ label: "Tickets", href: "/tickets", kind: "primary" }] },
      ],
    },
  ],
  sources: [
    { label: "Workshops", url: SOURCES.workshops },
    { label: "Official ticket store (Dust app note)", url: SOURCES.store },
    { label: "2027 theme essay (performance grants)", url: SOURCES.theme },
    { label: "Volunteer sign up (HeARTery tours)", url: SOURCES.signup },
    { label: "Volunteer handbook (Kidsville)", url: SOURCES.handbook },
    { label: "Code of conduct (gifts, food, photos)", url: SOURCES.consent },
  ],
  next: [
    { label: "Theme camps", href: "/camps" },
    { label: "2027 theme", href: "/theme" },
  ],
};
