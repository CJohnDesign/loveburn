import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// News. Their newsletters page: Instagram for the latest, videos, the 2024 Starlogs,
// the updates form, the news submission form and the service animal FAQ.
const LC = "https://services.leadconnectorhq.com/emails/builder/preview/FTZ1auS7AdgWCswfa3l8/";
// Their links for Starlogs 5 to 9 use beta.services.msgsndr.com, which answers 502 today. The same letters open from this host.
const MS = LC;
// Their own "Get Updates or Have Questions?" form, the one on their newsletters page. It feeds their list.
const UPDATES_FORM = "https://api.leadconnectorhq.com/widget/form/c0fksYxLa8lvzvY1Gjzp";
const NEWS_FORM = "https://airtable.com/appLcEusZjNNvB0mi/shrIP4597hYhHed1Q";

export const page: PageDoc = {
  path: "/news",
  lede: "Follow us on Instagram for the latest updates. Newsletters are Old School. Video is the new everything star.",
  cta: { label: "Follow @theloveburn", href: "https://www.instagram.com/theloveburn/" },
  grammar: "editorial",
  sections: [
    {
      id: "latest",
      title: "Latest updates",
      blocks: [
        { t: "p", text: "Follow Us On Instagram for Latest Updates for Love Burn 2026. Updated 10/13/2025." },
        {
          t: "cta",
          items: [
            { label: "Instagram: @theloveburn", href: "https://www.instagram.com/theloveburn/" },
            { label: "YouTube page", href: "https://www.youtube.com/loveburn", kind: "outline" },
            { label: "Get updates", href: "#updates", kind: "outline" },
          ],
        },
        {
          t: "contacts",
          items: [
            { who: "Join our FB community", href: "https://www.facebook.com/theloveburn", label: "@TheLoveBurn" },
            { who: "Join our FB group", href: "https://www.facebook.com/groups/loveburngroup", label: "Love Burn group" },
          ],
        },
      ],
    },
    {
      id: "updates",
      title: "Get updates or have questions?",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "Fill out the form below to get signed into the updates for all event info (even if you are already on the old list). Ticket dates and prices are on [Tickets](/tickets).",
        },
        { t: "embed", title: "Get updates: Love Burn contact form", src: UPDATES_FORM, open: UPDATES_FORM, height: 760 },
      ],
    },
    {
      id: "videos",
      title: "Videos",
      fold: true,
      blocks: [
        {
          t: "p",
          text: [
            "**Love Burn 2025 videos.** We are receiving news reports from the Underworld but they are stuck in the Frame. These messages will be posted as soon as we can find coins to reverse the messages and bring them back to the Default World for your viewing pleasure.",
            "**Love Burn past videos.** The Outer Intergalactic Federation CONTROLLED all media on Planet VirKey. Do Not Resist!",
          ],
        },
        {
          t: "videos",
          items: [
            { id: "Qqr6Igp5zmc", title: "Love Burn 2024 Notice from Outer Intergalactic Federation for Burnalians of Planet VirKey" },
            { id: "BxfcV_l5dj8", title: "Love Burn: Message from Outer Intergalactic Federation" },
            { id: "CcH8wCUG0Ek", title: "Outer Intergalactic Federation: Noise Ordinance" },
            { id: "poPhv_FruBA", title: "Dr. Kwuantom and the Goon Squad" },
          ],
        },
        { t: "p", text: "After movies and daily recaps are on [Logos, graphics and video](/media#videos)." },
      ],
    },
    {
      id: "starlogs",
      title: "Love Burn 2024 newsletters: the Starlogs",
      fold: true,
      blocks: [
        {
          t: "p",
          text: "2024 Starlog Reports from the Burnalians of Planet VirKey. News before the invasion of Dr. Kwuantom and the Goon Squad. Don't drink the Hypnojuice!",
        },
        {
          t: "facts",
          rows: [
            { k: "09.23.2023", v: `[Starlog 1: Who What When Where How Why](${LC}64c2c72bdcc05e2a1f7d18e0)` },
            { k: "09.30.2023", v: `[Starlog 2: Deadlines & Registration Links](${LC}64c2f7860d2f567e77dcf672)` },
            { k: "10.06.2023", v: `[Starlog 3: Tickets & Principles](${LC}64c2a15c8cb5de21d12a7019)` },
            { k: "10.12.2023", v: `[Starlog 4: Who's Coming?](${LC}64c2d928dcc05e163d7d218c)` },
            { k: "10.19.2023", v: `[Starlog 5: Volunteers are Sexy](${MS}64c2ed7625516e0ecf5fef57)` },
            { k: "10.26.2023", v: `[Starlog 6: What is a Burn?](${MS}64c403f45395f37b89fc071b)` },
            { k: "11.2.2023", v: `[Starlog 7: Theme Camps](${MS}64c537a45395f37187fc3104)` },
            { k: "11.8.2023", v: `[Starlog 8: Survival Guide](${MS}64c5473a1ebb2d72351152b8)` },
            { k: "11.17.2023", v: `[Starlog 9: Survival Guide](${MS}64c5473a1ebb2d72351152b8)` },
          ],
        },
      ],
    },
    {
      id: "submit",
      title: "Send us your event worthy news",
      fold: true,
      blocks: [
        { t: "p", text: "Art highlights, weddings, events. Have news or something to share?" },
        { t: "cta", items: [{ label: "Send us your news", href: NEWS_FORM }] },
        { t: "embed", title: "Love Burn news submission form", src: "https://airtable.com/embed/appLcEusZjNNvB0mi/shrIP4597hYhHed1Q", open: NEWS_FORM, height: 900 },
        { t: "contacts", items: [{ who: "Ticket questions", email: "tickets@theloveburn.com", note: "The email team responds from 11am to 11pm EST." }] },
      ],
    },
    {
      id: "animals",
      title: "FAQ: pets and service animals",
      fold: true,
      blocks: [
        { t: "p", text: "Pets and domestic animals not permitted in park." },
        {
          t: "faq",
          items: [
            {
              q: "Service animals",
              a: [
                "Guests with service animals are welcome. Service animals are “dogs that are individually trained to do work or perform tasks with people with disabilities,” according to the [Revised Americans with Disabilities Act Service Animal Requirements](https://www.ada.gov/service_animals_2010.htm).",
                "Service animals in a working capacity are allowed in all public areas of the park when accompanied by a visitor with a disability.",
                "Under the ADA, service animals must be harnessed, leashed or tethered, unless these devices interfere with the service animal’s work or the individual’s disability prevents using these devices. In that case, the individual must maintain control of the animal through voice, signal, or other effective controls.",
                "Service animals are working animals, not pets. The work or a task a dog has been trained to provide must be directly related to the person’s disability.",
                "It is now a second-degree misdemeanor in Florida to misrepresent an animal as a service animal. Misdemeanors of the second degree in Florida can result in a jail term of up to 60 days and a fine up to $500.",
                "Service animals can use any outdoor area for relief as long as the owner picks up after the animal and properly disposes it.",
                "ADA regulations have separate provisions about miniature horses that have been individually trained to do work or perform tasks for people with disabilities.",
                "If you are bringing a service animal to the event venue, we ask that you let a staff member know that you have a service animal upon check-in.",
                "If the service animal’s behavior is out of control and the owner does not take effective action to control it, he or she will be asked to remove the animal from the premises.",
              ],
            },
            {
              q: "Comfort and emotional support animals",
              a: [
                "The venue has the right to turn away comfort or emotional support animals. We ask that you do not bring these animals to the park.",
                "Dogs whose sole function is to provide comfort or emotional support do not qualify as service animals under ADA service animal guidelines.",
              ],
            },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Newsletters, theloveburn.com/newsletters", url: SOURCES.newsletters },
    { label: "News submissions, theloveburn.com/newsletter-submissions", url: "https://theloveburn.com/newsletter-submissions" },
  ],
  next: [
    { label: "Logos, graphics and video", href: "/media" },
    { label: "Contact", href: "/contact" },
  ],
};
