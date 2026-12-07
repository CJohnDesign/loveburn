import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Waiver. What it is, what happens without it, and the official document.
export const page: PageDoc = {
  path: "/waiver",
  lede: "Everyone signs a liability waiver to enter. It is Love Burn asking for your consent, and you giving a clear yes.",
  grammar: "editorial",
  sections: [
    {
      id: "what",
      title: "What you are signing",
      blocks: [
        {
          t: "theirs",
          text: "If you decide to participate in the Love Burn, you are giving us consent that you willingly will sign a long and detailed waiver written in relatively simple but extremely boring legalese.",
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
        },
        {
          t: "p",
          text: "It is a liability release. At checkout you already agree to this line, in their capitals: “I knowingly and voluntarily accept and assume any and all risks of property damage and personal injury, including the possibility of serious bodily injury or even death.”",
        },
        {
          t: "theirs",
          text: "We are not babysitters. Neither are you.",
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
        },
        {
          t: "p",
          text: "By entering, you accept responsibility for your experience and your actions: your food, water, shelter, medicine, health and mindset.",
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
            { title: "Read it", text: "Take a moment, or 20. The full waiver is on the official site." },
            { title: "Sign it", text: "Every participant signs. A parent or legal guardian signs for anyone under 18." },
            { title: "Bring it with your ID", text: "Their survival guide says to bring a printed waiver and legal ID. The name on your ticket and waiver must match your ID." },
          ],
        },
        {
          t: "cta",
          items: [{ label: "Read the waiver on the official site", href: SOURCES.waiver, kind: "solid" }],
          note: "This opens a PDF hosted by Love Burn.",
        },
        {
          t: "unknown",
          text: "The full waiver text is not reproduced here. The concept would set it as a readable page with the PDF to download. For now the official PDF is the only version to rely on.",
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
          by: "Love Burn, ticket questions",
          href: SOURCES.ticketQuestions,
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
