import type { PageDoc } from "@/lib/content";
import { SOURCES, ticket } from "@/lib/facts";

// Take part. One row per way in, each with the state Love Burn's pages show today.
export const page: PageDoc = {
  path: "/participate",
  lede: "You will not attend Love Burn. You participate. Pick your part.",
  headFacts: [{ k: "Asked of everyone", v: "4 volunteer hours" }],
  grammar: "bands",
  sections: [
    {
      id: "ways",
      title: "Pick your part",
      band: "paper",
      blocks: [
        {
          t: "rows",
          items: [
            {
              label: "Get a ticket",
              line: `On sale now. ${ticket.price} plus fees and tax (${ticket.total} total). No tickets at the gate.`,
              href: "/tickets",
              chip: { label: "Open", kind: "open" },
            },
            {
              label: "Volunteer",
              line: "Shifts are open for ticket holders. Everyone is asked for at least 4 hours.",
              href: "/volunteer",
              chip: { label: "Open", kind: "open" },
            },
            {
              label: "Register a mutant vehicle",
              line: "Art cars and golf carts apply to the Love Burn DMV by January 11, 2027. No on-site registration.",
              href: "/mutant-vehicles",
              chip: { label: "Open to Jan 11", kind: "open" },
            },
            {
              label: "Bring your fire magic",
              line: "Theme camp fire circles, flame effects, fire performers and fire safety volunteers all sign up first.",
              href: "/fire",
            },
            {
              label: "Teach or perform",
              line: "Workshops, music and events are gifts. Nobody is paid. Listings live in the Dust app.",
              href: "/workshops",
            },
            {
              label: "Bring your kids",
              line: "Nobody under 18 comes in on an adult ticket. Child tickets are by request.",
              href: "/kids",
            },
            {
              label: "Bring art",
              line: "2027 art proposals are CLOSED. 429+ came in.",
              href: "/art-grants",
              chip: { label: "Closed", kind: "closed" },
            },
            {
              label: "Run a theme camp",
              line: "Submissions closed September 30, 2026. Updates only. No new registrations.",
              href: "/camps/organize",
              chip: { label: "Closed", kind: "closed" },
            },
            {
              label: "Donate to the art",
              line: "Give to the art.",
              href: "/donate",
            },
          ],
        },
      ],
    },
    {
      id: "why",
      title: "Burns are about doing",
      band: "night",
      blocks: [
        {
          t: "theirs",
          text: "The first suggestion we offer is to change your mindset. You will not “attend” a burn, but rather, you do “participate.” Doesn’t that just feel better.",
          by: "Love Burn, ticket questions",
        },
        {
          t: "theirs",
          text: "Love Burn is built by volunteers! You, me, us, them. Everyone is asked to volunteer at least 4 hours.",
          by: "Love Burn, links to everything",
        },
      ],
    },
    {
      id: "small",
      title: "Find your people",
      band: "paper",
      blocks: [
        {
          t: "list",
          items: [
            "Need campmates or a camp? Ask in the [Love Burn Facebook group](https://www.facebook.com/groups/loveburngroup).",
            "WhatsApp groups run by zone and interest. Email [volunteers@theloveburn.com](mailto:volunteers@theloveburn.com) for the link and say which camp or art project you are part of.",
            "Ask first, always. See [Consent and conduct](/consent).",
          ],
        },
      ],
    },
    {
      id: "help",
      title: "Who to contact when your show falls apart",
      band: "night",
      blocks: [
        {
          t: "contacts",
          items: [
            { who: "Ticket questions", email: "tickets@theloveburn.com" },
            { who: "General questions", email: "volunteers@theloveburn.com" },
            { who: "Placement updates", email: "placement@theloveburn.com" },
            { who: "Art", email: "art@theloveburn.com" },
            { who: "Mutant vehicles", email: "dmv@theloveburn.com" },
            { who: "Ops and power", email: "tickets@theloveburn.com", note: "Send details and they will direct them to Ops." },
          ],
        },
        {
          t: "p",
          text: "Be very specific. Include your phone number, name and the details. There are thousands of participants and only a few of us.",
        },
      ],
    },
  ],
  sources: [
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Quick links", url: SOURCES.links },
    { label: "Volunteer", url: SOURCES.volunteer },
    { label: "Art submissions", url: SOURCES.art },
    { label: "Theme camp info", url: SOURCES.camps },
    { label: "Mutant vehicles (DMV)", url: SOURCES.dmv },
    { label: "Workshops", url: SOURCES.workshops },
  ],
  next: [
    { label: "Volunteer", href: "/volunteer" },
    { label: "Tickets", href: "/tickets" },
  ],
};
