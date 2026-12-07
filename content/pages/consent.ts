import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Consent and conduct. Grammar: a typographic poster. Their words lead.
const BY = "Love Burn, code of conduct";

export const page: PageDoc = {
  path: "/consent",
  lede: "Ask first, always. A hug, a photo, a costume, a climb on the art. If you cannot ask, do not do it.",
  grammar: "bands",
  sections: [
    {
      id: "ask-first",
      title: "Ask first, always",
      kicker: "The rule",
      poster: true,
      band: "paper",
      blocks: [
        {
          t: "theirs",
          text: "Wanna hug, touch a costume, take a picture, climb on art, or play with a toy? Always ask first. Kindness + consent are the rules here.",
          by: "Love Burn, ticket store",
          href: SOURCES.store,
        },
        {
          t: "theirs",
          text: "Whether you are offering a cup or tea or a booty call, you must ask for and get consent before pouring that cup of tea, taking a picture or tapping that you know what.",
          by: BY,
          href: SOURCES.consent,
        },
      ],
    },
    {
      id: "no-means-no",
      title: "No means no",
      kicker: "So does maybe",
      poster: true,
      band: "night",
      blocks: [
        { t: "p", text: "If you don’t know, you must assume the other party did not give consent." },
        {
          t: "list",
          items: [
            "If they say no, it means no.",
            "If they say maybe, it means no.",
            "If they say nothing or stay quiet, it means no.",
            "If they are asleep, it means no.",
            "If they say yes and then change their mind, it means no.",
            "If they are too drunk or out of it to answer you in their clear mind, it means no.",
          ],
        },
        {
          t: "theirs",
          text: "If you ask for consent, and they say yes and mean it, then it is a yes. And you must get a yes every time. Never assume that because they wanted that cup of tea an hour ago, means they want another cup of tea now.",
          by: BY,
          href: SOURCES.consent,
        },
      ],
    },
    {
      id: "fries",
      title: "Consent is FRIES",
      kicker: "Remember it",
      poster: true,
      band: "ember",
      blocks: [
        {
          t: "steps",
          items: [
            { title: "Freely given", text: "Opting in, from a place of enthusiasm and autonomy." },
            { title: "Reversible", text: "Consent can be revoked once it’s been given." },
            { title: "Informed", text: "Say what is in the gift, the food, the plan." },
            { title: "Enthusiastic", text: "A yes they mean. Maybe means no." },
            { title: "Specific", text: "Consent for one thing isn’t consent for another." },
          ],
        },
      ],
    },
    {
      id: "more-than-sex",
      title: "It is not only about sex",
      kicker: "Everywhere",
      band: "paper",
      blocks: [
        { t: "p", text: "Their words: “Enthusiastic Consent applies to more than just sexual encounters.”" },
        {
          t: "facts",
          rows: [
            { k: "Touch", v: "Just because you hugged someone yesterday doesn’t mean you can surprise them with a hug today.", note: "“Surprise contact” isn’t always wanted, even if it’s affectionate." },
            { k: "Kink", v: "Consent for one thing isn’t consent for another." },
            { k: "Sex", v: "Consent can be revoked once it’s been given." },
            { k: "Gifts", v: "Disclose what is in your gifts, even if it’s just essential oils.", note: "Some people have sensitivities." },
            { k: "Food", v: "Disclose the ingredients.", note: "One person’s innocuous ingredient can be someone else’s allergy." },
            { k: "Photos", v: "Ask before taking pictures.", note: "Consent to take a picture is NOT consent to post it." },
          ],
        },
        {
          t: "theirs",
          text: "If for any reason you cannot ask first, do not pursue that activity. This includes taking photos or videos from afar, dancing with new friends in loud spaces, giving food or drinks, hugging, etc.",
          by: BY,
          href: SOURCES.consent,
        },
      ],
    },
    {
      id: "conduct",
      title: "The code of conduct",
      kicker: "The basics",
      band: "night",
      blocks: [
        {
          t: "list",
          items: [
            "You are responsible for your own behavior.",
            "Report abusive, intimidating, threatening or unsafe behavior to a Ranger or an event producer.",
            "Report physical hazards, such as unsafe art or fires, to a Ranger or anyone with an event radio.",
            "Anyone under 18 is with a parent or legal guardian at all times.",
            "Consent about another person’s body or property is reached when someone clearly agrees, gives permission, or says “Yes”.",
            "Stop when someone says “No”.",
            "Your wristband stays on. No wristband, no event.",
          ],
        },
        {
          t: "p",
          text: "Entry also needs a signed waiver. If you decline it, you cannot enter, and the ticket is not refunded. Read it on the [Waiver](/waiver) page.",
        },
      ],
    },
    {
      id: "removal",
      title: "What gets you removed",
      kicker: "At the discretion of production",
      band: "paper",
      blocks: [
        {
          t: "list",
          items: [
            "Failing to respect someone’s boundaries, even when it is not physically aggressive or sexual.",
            "Photographing or filming someone without their consent, or publishing it.",
            "Unsafe biking or driving, including art cars and golf carts, and ignoring [DMV rules](/mutant-vehicles).",
            "Damaging structures, facilities or land, including plants and animals: digging, cutting trees or limbs, moving park infrastructure, diverting ocean water, interfering with beach life.",
            "Ignoring Love Burn policies, including [Sound](/sound), Laser, [Fire](/fire) and Service Animal policies.",
            "Vending or commerce of any kind.",
            "Breaking the perimeter at the Effigy, the Temple or any burn.",
          ],
        },
      ],
    },
    {
      id: "help",
      title: "If you need help, ask now",
      kicker: "On site",
      band: "night",
      blocks: [
        {
          t: "theirs",
          text: "If at any point you need support for yourself or another participant, seek help from other participants, Rangers or other staff.",
          by: BY,
          href: SOURCES.consent,
        },
        {
          t: "facts",
          rows: [
            { k: "Rangers", v: "Find a Ranger, or go to the Ranger Station.", note: "The quickest route for anything happening now." },
            { k: "COC station", v: "The Code of Conduct station at Gate." },
            { k: "Consent team", v: "In the Greeter tent." },
            { k: "Sanctuary", v: "A volunteer department listed in the handbook." },
            { k: "Medical", v: "ESD runs two medical stations." },
            { k: "Anyone with a radio", v: "Producers and leads carry event radios for emergencies." },
          ],
        },
        { t: "unknown", text: "Where each of these sits on the 2027 map. The 2027 map is not out." },
        { t: "cta", items: [{ label: "File a report", href: "/report", kind: "primary" }] },
      ],
    },
  ],
  sources: [
    { label: "Code of conduct and consent", url: SOURCES.consent },
    { label: "Official ticket store", url: SOURCES.store },
    { label: "Volunteer handbook, 2027", url: SOURCES.handbook },
  ],
  next: [
    { label: "File a report", href: "/report" },
    { label: "Principles", href: "/principles" },
  ],
};
