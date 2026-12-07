import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Workshops and events. Grammar: editorial. Love Burn does not program
// these: camps do, and the live list is in the Dust app.
export const page: PageDoc = {
  path: "/workshops",
  lede: "Classes, music, talks and strange little shows, all weekend, all free. Camps host them. The live list is in the Dust app.",
  hero: { name: "performer-shakti", alt: "A performer standing in dark water with both arms raised, head thrown back." },
  grammar: "editorial",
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
          by: "Love Burn, workshops page",
          href: SOURCES.workshops,
        },
      ],
    },
    {
      id: "list",
      title: "What is on, and when",
      blocks: [
        {
          t: "p",
          text: "Love Burn does not write the program. Theme camps do, and they post their events, music and workshops in the Dust app. Download it before you arrive.",
        },
        { t: "cta", items: [{ label: "Get the Dust app", href: SOURCES.dust, kind: "solid" }] },
        {
          t: "unknown",
          text: "We could not confirm whether the 2027 listings are in Dust yet. The ticket store says the app link opens “around November/December”.",
        },
        {
          t: "facts",
          rows: [
            { k: "Art tours", v: "2 PM and 4 PM, Friday and Saturday.", note: "Led by HeARTery, the art team." },
            { k: "Kids", v: "Kidsville runs kids activities daily.", note: "See [Kids](/kids)." },
            { k: "Burn nights", v: "Not published for 2027.", note: "See [Dates and schedule](/schedule)." },
          ],
        },
      ],
    },
    {
      id: "teach",
      title: "Have something to teach?",
      blocks: [
        {
          t: "theirs",
          text: "Bring it. Connect with a Theme Camp to host it.",
          by: "Love Burn, workshops page",
          href: SOURCES.workshops,
        },
        {
          t: "steps",
          items: [
            { title: "Find a host", text: "A camp with the space and the hours. See [Theme camps](/camps)." },
            {
              title: "Get it listed",
              text: "The camp's organizer adds it to Dust. Organizers: [camp listing](https://edit.dust.events/loveburn/camps) and [events and music](https://edit.dust.events/loveburn/events).",
            },
            { title: "Say what is in it", text: "If you serve food or hand out gifts, tell people the ingredients. Ask before you touch or film anyone." },
          ],
        },
        {
          t: "p",
          text: "A bigger performance piece is art, and goes through an art proposal. Those are closed for 2027. See [Art grants](/art-grants).",
        },
      ],
    },
    {
      id: "paid",
      title: "Does anyone get paid?",
      blocks: [
        {
          t: "theirs",
          text: [
            "Not for workshops, music time, talks, or classes.",
            "As an art-focused event, Love Burn does not pay participants to teach classes, play music, speak, or host workshops. Love Burn is a participatory event built around gifting, creativity, and shared effort.",
            "The event provides the venue, the people, the environment, and the opportunity for expression.",
          ],
          by: "Love Burn, workshops page",
          href: SOURCES.workshops,
        },
        {
          t: "p",
          text: "What Love Burn does fund is interactive art: building it, shipping it and installing it. For 2027 a larger share of those grants goes to performance groups and live acts. See the [2027 theme](/theme).",
        },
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
