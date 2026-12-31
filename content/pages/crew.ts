import type { PageDoc } from "@/lib/content";

// The crew. The volunteer leads, from Love Burn's Airtable (docs/AIRTABLE.md).
export const page: PageDoc = {
  path: "/crew",
  lede: "Wave, offer a hug or give them a high five.",
  hero: { name: "volunteer-crew", alt: "Love Burn volunteers together at the event." },
  wall: { of: "crew", title: "The volunteer leads" },
  grammar: "bands",
  sections: [
    {
      id: "join",
      title: "Join them",
      blocks: [
        { t: "p", text: "Everyone here is a volunteer. Most give hundreds of hours a year." },
        { t: "cta", items: [{ label: "Volunteer", href: "/volunteer", kind: "solid" }] },
      ],
    },
  ],
  sources: [{ label: "Volunteer leads", url: "https://airtable.com/shrvRDugnDzc6bYmm" }],
  next: [
    { label: "Volunteer", href: "/volunteer" },
    { label: "Who runs Love Burn", href: "/about" },
  ],
};
