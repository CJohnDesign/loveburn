import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const MOOP_SITE = "https://sites.google.com/view/moop-map-check-out/home";

// Leave no trace, on a beach in a public park.
export const page: PageDoc = {
  path: "/leave-no-trace",
  lede: "There are no trash cans. Everything you bring goes home with you.",
  cta: { label: "MOOP map check out", href: MOOP_SITE, kind: "solid" },
  hero: { name: "bay-water", alt: "Calm green and blue bay water with a single channel marker under a pale sky." },
  grammar: "editorial",
  sections: [
    {
      id: "rule",
      title: "The rule",
      image: { name: "volunteer-lnt", alt: "Volunteers from the Leave No Trace crew riding a golf cart in daylight." },
      blocks: [
        {
          t: "theirs",
          text: "Pack Light, Clean Up Right: Only bring what you can carry home. Leave no trace, leave it clean.",
          by: "Love Burn, ticket store",
        },
        {
          t: "theirs",
          text: "Take nothing but memories. Leave nothing but gratitude. MOOP maps will be posted post-event.",
          by: "Love Burn volunteer handbook, 2027",
        },
        {
          t: "theirs",
          text: "Our community respects the environment. We are committed to leaving no physical trace of our activities wherever we gather. We clean up after ourselves and endeavor, whenever possible, to leave such places in a better state than when we found them.",
          by: "Leaving No Trace, the principles page",
        },
      ],
    },
    {
      id: "pack",
      title: "Pack for it",
      blocks: [
        {
          t: "yesno",
          yesTitle: "Bring",
          yes: [
            "Trash and recycle bags. “No one wants to step in garbage nonetheless sleep by it.”",
            "Reusable cups, a plate, a bowl, a metal spork.",
            "A portable ashtray (Altoids tin).",
            "Plastic bins, to keep your things together and dry.",
            "A soapy sponge in a zip bag for dishes.",
          ],
          noTitle: "Leave at home",
          no: ["Anything you cannot carry home.", "Your pets. The venue does not allow animals."],
        },
        {
          t: "theirs",
          text: "There are no trash cans so hold onto your trash and bring reusable items. This is a Leave No Trace Event, so plan to take everything with you when you leave.",
          by: "Love Burn, ticket questions",
        },
      ],
    },
    {
      id: "wipes",
      title: "Do not flush wipes",
      blocks: [
        {
          t: "theirs",
          text: "Do not flush wipes to save the septic system. Seriously, don’t flush wipes at home, they back up entire sewage systems.",
          by: "Love Burn, survival guide",
        },
      ],
    },
    {
      id: "park",
      title: "It is a park, and a home",
      blocks: [
        {
          t: "theirs",
          text: "You may happen upon raccoons, squirrels, mosquitoes, no-see-ums, crocodiles, birds, jellyfish and fish as you wander through the event. Try not to interact with any of these creatures. This is their home year round and we are the visitors.",
          by: "Love Burn, ticket questions",
        },
        { t: "p", text: "Damaging the land is grounds for removal:" },
        {
          t: "list",
          items: [
            "Digging.",
            "Felling trees or limbs.",
            "Moving or damaging park infrastructure.",
            "Diverting ocean water.",
            "Interfering with beach life.",
          ],
        },
      ],
    },
    {
      id: "camps",
      title: "Camp check-out and the MOOP map",
      blocks: [
        { t: "p", text: "Camps check out on Love Burn's MOOP map check out site. MOOP maps will be posted post-event." },
        { t: "cta", items: [{ label: "MOOP map check out", href: MOOP_SITE, kind: "solid" }], note: "This opens a Google Site." },
      ],
    },
    {
      id: "crew",
      title: "Join the LNT crew",
      blocks: [
        { t: "p", text: "LNT is one of the volunteer teams. Everyone is asked to volunteer at least 4 hours." },
        { t: "cta", items: [{ label: "Volunteer", href: "/volunteer", kind: "solid" }] },
      ],
    },
  ],
  sources: [
    { label: "Official ticket store", url: SOURCES.store },
    { label: "Volunteer handbook, 2027", url: SOURCES.handbook },
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Code of conduct and consent", url: SOURCES.consent },
    { label: "LNT check-out site", url: SOURCES.lnt },
  ],
  next: [
    { label: "Survival guide", href: "/guide" },
    { label: "Principles", href: "/principles" },
  ],
};
