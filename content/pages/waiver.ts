import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Waiver. What it is, what happens without it, and the official document.
export const page: PageDoc = {
  path: "/waiver",
  lede: "Everyone signs the waiver to enter. No waiver, no entry.",
  cta: { label: "Read the waiver (PDF)", href: "/files/love-burn-waiver.pdf", kind: "solid" },
  grammar: "editorial",
  sections: [
    {
      id: "what",
      title: "What you are signing",
      blocks: [
        {
          t: "theirs",
          text: "If you decide to participate in the Love Burn, you are giving us consent that you willingly will sign a long and detailed waiver written in relatively simple but extremely boring legalese.",
          by: "Love Burn",
        },
        {
          t: "p",
          text: "At checkout you already agree to this line: “I knowingly and voluntarily accept and assume any and all risks of property damage and personal injury, including the possibility of serious bodily injury or even death.”",
        },
        {
          t: "theirs",
          text: "We are not babysitters. Neither are you.",
          by: "Love Burn",
        },
      ],
    },
    {
      id: "how",
      title: "How it works",
      blocks: [
        {
          t: "steps",
          items: [
            { title: "Buy your ticket", text: "After your order, an email from the Love Burn Ticket Team carries your waiver link." },
            { title: "Read it", text: "The full waiver is a [PDF](/files/love-burn-waiver.pdf)." },
            { title: "Sign it", text: "Every participant signs. A parent or legal guardian signs for anyone under 18." },
            { title: "Bring it with your ID", text: "Bring your legal ID and printed waiver. Someone always forgets. The name on your ticket and waiver must match your ID." },
          ],
        },
        {
          t: "cta",
          items: [{ label: "Read the waiver (PDF)", href: "/files/love-burn-waiver.pdf", kind: "solid" }],
          note: "A 4 page PDF.",
        },
      ],
    },
    {
      id: "no",
      title: "If you do not sign",
      blocks: [
        {
          t: "theirs",
          text: "If you decline or refuse to turn in a properly signed waiver, you waive your right to participate. In other words, you said no and no means no. If you do not consent, you cannot enter the event. Your ticket will not be refunded.",
          by: "Love Burn",
        },
        {
          t: "p",
          text: "A ticket can still be transferred to someone else up to 7 days before the event. See [Tickets](/tickets).",
        },
      ],
    },
  ],
  sources: [
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Official ticket store, terms and fine print", url: SOURCES.store },
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Waiver (PDF)", url: SOURCES.waiver },
  ],
  next: [
    { label: "Consent and conduct", href: "/consent" },
    { label: "Tickets", href: "/tickets" },
  ],
};
