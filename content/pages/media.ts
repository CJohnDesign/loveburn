import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const DRIVE = "https://drive.google.com/drive/folders/1hsz9Uc2NQb2iI4kpAkWxBs3NnJB9YyT2";

// Logos, graphics and video. Grammar: chaptered editorial.
// The usage rules are theirs, quoted exactly.
export const page: PageDoc = {
  path: "/media",
  lede: "The logos, the rules for using them, and where the videos live. Short version: gifts and art, yes. Anything for sale, no.",
  hero: { name: "photographer-bay", alt: "A photographer standing knee deep in the bay, pointing a camera at the viewer." },
  grammar: "editorial",
  sections: [
    {
      id: "rules",
      title: "The rules for the logo",
      image: { name: "fire-spinner", alt: "A fire spinner drawing circles of light in a long exposure." },
      blocks: [
        {
          t: "theirs",
          text: [
            "Logos and words “Love Burn” can be used by the community on gifts and art projects only.",
            "Any font is fine for the words: Love Burn.",
            "You can not use Love Burn words or logos on any products for sale.",
            "Usage should align with Love Burn's mission of growing a happy, prosperous community that encourages interactive art.",
          ],
          by: "Love Burn, logos page",
          href: SOURCES.logos,
        },
        {
          t: "yesno",
          yesTitle: "Go ahead",
          yes: ["Gifts for your campmates and new friends", "Art projects for Love Burn events", "The words “Love Burn” in any font you like"],
          noTitle: "Never",
          no: ["Any product for sale", "Anything that is not for a Love Burn event"],
        },
        { t: "p", text: "Love Burn is a registered trademark of The Love Burn, Inc." },
      ],
    },
    {
      id: "files",
      title: "Get the files",
      blocks: [
        {
          t: "p",
          text: "The mark changes every year with the theme. For 2027 it is a heart in a top hat, in three variants, beside the flame wordmark. The official files are in one shared folder.",
        },
        {
          t: "cta",
          items: [{ label: "Open the logo folder on Google Drive", href: DRIVE }],
          note: "This opens Love Burn's own Google Drive folder, linked from their logos page.",
        },
        {
          t: "p",
          text: "This concept uses their marks untouched: not redrawn, not recolored, not cropped. Their 2027 poster art is shown on Home, Tickets, Art grants and History.",
        },
      ],
    },
    {
      id: "why",
      title: "Why they are careful",
      blocks: [
        {
          t: "theirs",
          text: [
            "Love Burn actively protects the event and our community from exploitation and commodification, whether deliberate or accidental. The foundation of that protection is our policies for the use of intellectual property (“IP”) of the Love Burn.",
            "These policies have two objectives:",
            "Defend the concept of decommodification by limiting the use of photos and videos from the event, and of Love Burn's most recognizable words, symbols, and designs.",
            "Protect participants’ right to privacy, freedom of expression, and creative immediacy.",
          ],
          by: "Love Burn, graphics page",
          href: SOURCES.graphics,
        },
        { t: "p", text: "The same thinking covers photos of people. Ask before you shoot, and ask again before you post. See [Consent and conduct](/consent)." },
      ],
    },
    {
      id: "community",
      title: "Community graphics",
      blocks: [
        {
          t: "p",
          text: `Their [graphics page](${SOURCES.graphics}) holds the official 2027 graphics, the 2026 Island of Broken Toys set and more, each as a file you can download for gifts and art.`,
        },
        {
          t: "contacts",
          items: [{ who: "Made something?", email: "art@theloveburn.com", note: "Their ask: “If you created a cool graphic that you want to share, please email it.”" }],
        },
      ],
    },
    {
      id: "video",
      title: "Video",
      blocks: [
        {
          t: "p",
          text: "Their video page holds the after movies from 2023 to 2025 and daily recaps. All of it plays from the Love Burn YouTube channel.",
        },
        { t: "cta", items: [{ label: "Watch on YouTube", href: SOURCES.youtube }], note: "This opens youtube.com." },
      ],
    },
  ],
  sources: [
    { label: "Logos, theloveburn.com/logos", url: SOURCES.logos },
    { label: "Graphics, theloveburn.com/graphics", url: SOURCES.graphics },
    { label: "Videos, theloveburn.com/videos", url: SOURCES.videos },
  ],
  next: [
    { label: "2027 theme", href: "/theme" },
    { label: "News", href: "/news" },
  ],
};
