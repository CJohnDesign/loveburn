import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// File a report. "File A Report" in their menu lands on the conduct page,
// which has no form: this page holds only what that page says about reporting.
export const page: PageDoc = {
  path: "/report",
  lede: "Encountered an issue that you would like to report? At the event, find a Ranger.",
  grammar: "editorial",
  sections: [
    {
      id: "now",
      title: "If you are at the event",
      blocks: [
        {
          t: "callout",
          title: "Find a Ranger",
          text: "If you are at the event, the quickest course of action is to find a Ranger and report the situation immediately.",
        },
        {
          t: "p",
          text: "Should you at any point feel unsafe, witness unsafe or troubling behavior, or need support in resolving or reporting a conflict or consent violation, please find The Ranger Station, the COC Station at Gate, or the Producers with a radio for immediate emergency assistance.",
        },
        {
          t: "facts",
          rows: [
            { k: "Behavior", v: "Report abusive, intimidating, threatening or unsafe behavior to a Ranger or Event Producer, at the Ranger Headquarters or the COC tent." },
            { k: "Hazards", v: "Unsafe art installations or fires: tell Rangers or anyone with an event radio, promptly." },
          ],
        },
      ],
    },
    {
      id: "email",
      title: "By email",
      fold: false,
      blocks: [
        {
          t: "contacts",
          items: [{ who: "Event organizers", email: "volunteers@theloveburn.com", note: "The address the Code of Conduct gives for reports." }],
        },
        { t: "p", text: "The full Code of Conduct is on [Consent and conduct](/consent). Notes on how the event went go in the [Feedback](/feedback) form." },
      ],
    },
  ],
  sources: [
    { label: "Code of conduct and consent", url: SOURCES.consent },
    { label: "Feedback form", url: SOURCES.feedback },
  ],
  next: [
    { label: "Consent and conduct", href: "/consent" },
    { label: "Contact", href: "/contact" },
  ],
};
