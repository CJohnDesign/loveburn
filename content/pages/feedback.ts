import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Feedback. Their /feedback address opens this Airtable form. So does this page.
const FORM = "https://airtable.com/appLcEusZjNNvB0mi/shrIP4597hYhHed1Q";

export const page: PageDoc = {
  path: "/feedback",
  lede: "Have thoughts? Good. Tell us.",
  cta: { label: "Open the feedback form", href: FORM },
  grammar: "editorial",
  sections: [
    {
      id: "form",
      title: "Feedback form",
      blocks: [
        { t: "p", text: "One form. It opens on Airtable, or fill it in right here." },
        { t: "cta", items: [{ label: "Open the feedback form", href: FORM }] },
        { t: "embed", title: "Love Burn feedback form", src: "https://airtable.com/embed/appLcEusZjNNvB0mi/shrIP4597hYhHed1Q", open: FORM, height: 900 },
      ],
    },
    {
      id: "more",
      title: "Ticket questions",
      fold: true,
      blocks: [
        { t: "contacts", items: [{ who: "Ticket questions", email: "tickets@theloveburn.com", note: "The email team responds from 11am to 11pm EST." }] },
      ],
    },
  ],
  sources: [{ label: "Feedback form, theloveburn.com/feedback", url: SOURCES.feedback }],
  next: [
    { label: "Consent and conduct", href: "/consent" },
    { label: "Volunteer", href: "/volunteer" },
  ],
};
