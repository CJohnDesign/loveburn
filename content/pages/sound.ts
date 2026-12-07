import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Sound. One policy is in print, and it is last year's. Labeled as such.
export const page: PageDoc = {
  path: "/sound",
  lede: "Love Burn is loud, in a public park, in a major city. Here is the one sound policy in print, and what happens when a camp ignores it.",
  hero: { name: "dome-fire-line", alt: "A DJ under a geodesic dome with a line of flames burning along the front of the booth." },
  grammar: "editorial",
  sections: [
    {
      id: "policy",
      title: "The policy in print",
      blocks: [
        {
          t: "callout",
          title: "2026 policy",
          text: "As printed in the 2027 volunteer handbook, where it is still labeled 2026. Treat it as the working rule until a 2027 version is out.",
        },
        {
          t: "facts",
          rows: [
            { k: "Quiet hours", v: "3 AM to 10 AM" },
            { k: "Mid-size camps", v: "About 50 dB, measured at 25 feet" },
            { k: "Warnings", v: "Two. Then the sound is unplugged." },
          ],
        },
        { t: "unknown", text: "The 2027 sound policy, and the limits for small and large sound camps." },
      ],
    },
    {
      id: "classes",
      title: "Sound classes for camps",
      blocks: [
        { t: "p", text: "Theme camps register with a sound class. Pick honestly, because it sticks." },
        {
          t: "theirs",
          text: "Also, you can NOT change from a Small Sound Camp to Large Sound after approval.",
          by: "Love Burn, theme camp updates",
          href: SOURCES.campUpdates,
        },
        { t: "unknown", text: "How Small, mid-size and Large are defined, and where each class is placed on the 2027 map." },
        { t: "p", text: "Camp organizers: the rest is on [Run a theme camp](/camps/organize) and in the [SOPP](/sopp)." },
      ],
    },
    {
      id: "after",
      title: "After a warning",
      blocks: [
        {
          t: "steps",
          items: [
            { title: "First warning", text: "Turn it down." },
            { title: "Second warning", text: "Turn it down and keep it down." },
            { title: "Unplugged", text: "The handbook’s words. After two warnings the sound goes off." },
          ],
        },
        {
          t: "p",
          text: "It can go further. The code of conduct lists failure to follow the Sound policy among the grounds for removal, at the discretion of production. See [Consent and conduct](/consent).",
        },
      ],
    },
    {
      id: "sleep",
      title: "If you want to sleep",
      blocks: [
        {
          t: "theirs",
          text: "EARPLUGS or Ear Muffs (for visits to the dance camps, foam ones for sleeping)",
          by: "Love Burn, survival guide packing list",
          href: SOURCES.survival,
        },
        { t: "p", text: "Pack both. A sleep mask is on their list too." },
      ],
    },
  ],
  sources: [
    { label: "Volunteer handbook, 2027", url: SOURCES.handbook },
    { label: "Theme camp updates", url: SOURCES.campUpdates },
    { label: "Code of conduct and consent", url: SOURCES.consent },
    { label: "Survival guide", url: SOURCES.survival },
  ],
  next: [
    { label: "Run a theme camp", href: "/camps/organize" },
    { label: "Leave no trace", href: "/leave-no-trace" },
  ],
};
