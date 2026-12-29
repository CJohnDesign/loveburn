import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Sound. The policy printed in the volunteer handbook, and what follows a warning.
export const page: PageDoc = {
  path: "/sound",
  lede: "Love Burn is loud, in a public park, in a major city. Quiet hours are 3 AM to 10 AM.",
  hero: { name: "dome-fire-line", alt: "A DJ under a geodesic dome with a line of flames burning along the front of the booth." },
  grammar: "editorial",
  sections: [
    {
      id: "policy",
      title: "The sound policy",
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Quiet hours", v: "3 AM to 10 AM" },
            { k: "Mid-size camps", v: "About 50 dB, measured at 25 feet" },
            { k: "Warnings", v: "Two. Then the sound is unplugged." },
          ],
        },
        {
          t: "p",
          text: "From the [volunteer handbook](/volunteer/handbook), where the policy is labeled 2026. Failure to follow the Sound policy is among the grounds for removal. See [Consent and conduct](/consent).",
        },
      ],
    },
    {
      id: "classes",
      title: "Sound classes for camps",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: "Also, you can NOT change from a Small Sound Camp to Large Sound after approval.",
          by: "Love Burn, theme camp updates",
        },
        { t: "p", text: "Camp organizers: the rest is on [Run a theme camp](/camps/organize) and in the [SOPP](/sopp)." },
      ],
    },
    {
      id: "sleep",
      title: "If you want to sleep",
      fold: true,
      blocks: [
        {
          t: "theirs",
          text: "EARPLUGS or Ear Muffs (for visits to the dance camps, foam ones for sleeping)",
          by: "Love Burn, survival guide packing list",
        },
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
