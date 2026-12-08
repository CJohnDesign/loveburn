import type { PageDoc, Section } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Principles. Grammar: a typographic poster, one principle per screen.
// The ten are printed as Love Burn prints them. Zero and eleven are theirs.
const TEN = "https://burningman.org/about/10-principles/";

const ten: { title: string; text: string }[] = [
  {
    title: "Radical Inclusion",
    text: "Anyone may be a part of our event. We welcome and respect the stranger. No prerequisites exist for participation in our community.",
  },
  {
    title: "Gifting",
    text: "We are devoted to acts of gift giving. The value of a gift is unconditional. Gifting does not contemplate a return or an exchange for something of equal value.",
  },
  {
    title: "Decommodification",
    text: "In order to preserve the spirit of gifting, our community seeks to create social environments that are unmediated by commercial sponsorships, transactions, or advertising. We stand ready to protect our culture from such exploitation. We resist the substitution of consumption for participatory experience.",
  },
  {
    title: "Radical Self-reliance",
    text: "We encourage the individual to discover, exercise and rely on their inner resources.",
  },
  {
    title: "Radical Self-expression",
    text: "Radical self-expression arises from the unique gifts of the individual. No one other than the individual or a collaborating group can determine its content. It is offered as a gift to others. In this spirit, the giver should respect the rights and liberties of the recipient.",
  },
  {
    title: "Communal Effort",
    text: "Our community values creative cooperation and collaboration. We strive to produce, promote and protect social networks, public spaces, works of art, and methods of communication that support such interaction.",
  },
  {
    title: "Civic Responsibility",
    text: "We value civil society. Community members who organize events should assume responsibility for public welfare and endeavor to communicate civic responsibilities to participants. They must also assume responsibility for conducting events in accordance with local, state and federal laws.",
  },
  {
    title: "Leaving No Trace",
    text: "Our community respects the environment. We are committed to leaving no physical trace of our activities wherever we gather. We clean up after ourselves and endeavor, whenever possible, to leave such places in a better state than when we found them.",
  },
  {
    title: "Participation",
    text: "Our community is committed to a radically participatory ethic. We believe that transformative change, whether in the individual or in society, can occur only through the medium of deeply personal participation. We achieve being through doing. Everyone is invited to work. Everyone is invited to play. We make the world real through actions that open the heart.",
  },
  {
    title: "Immediacy",
    text: "Immediate experience is, in many ways, the most important touchstone of value in our culture. We seek to overcome barriers that stand between us and a recognition of our inner selves, the reality of those around us, participation in society, and contact with a natural world exceeding human powers. No idea can substitute for this experience.",
  },
];

const VOLUNTEERING = "https://signup.com/go/aiDcCuM";

// Under a principle: where it shows up at Love Burn, in lines from their own pages.
const here: Record<string, Section["blocks"]> = {
  Decommodification: [{ t: "p", text: "There are NO VENDORS. Nothing is for sale except ice." }],
  "Radical Self-reliance": [{ t: "p", text: "Bring everything you need for the whole stay. The [Survival guide](/guide) has the list." }],
  "Communal Effort": [{ t: "p", text: `Everyone is asked to volunteer at least 4 hours. [Volunteering](${VOLUNTEERING}).` }],
  "Leaving No Trace": [{ t: "p", text: "There are no trash cans. See [Leave no trace](/leave-no-trace)." }],
  Participation: [
    {
      t: "theirs",
      text: "You will not “attend” a burn, but rather, you do “participate.” Doesn’t that just feel better.",
      by: "Love Burn, ticket questions",
    },
  ],
};

const posters: Section[] = ten.map((p, i) => ({
  id: p.title.toLowerCase().replace(/[^a-z]+/g, "-"),
  title: p.title,
  kicker: `Principle ${i + 1}`,
  poster: true,
  band: i % 2 === 0 ? "paper" : "night",
  blocks: [{ t: "p", text: p.text }, ...(here[p.title] ?? [])],
}));

export const page: PageDoc = {
  path: "/principles",
  lede: "Love Burn honors the Principles year round. Ten it is inspired by, and two it added: Radical Accountability and Consent.",
  grammar: "bands",
  sections: [
    {
      id: "where-from",
      title: "Where these come from",
      kicker: "Read first",
      band: "paper",
      blocks: [
        {
          t: "theirs",
          text: "As a camping event for friends, at Love Burn, we were inspired by the following principles and then some. As an event participant, you are upheld to hold the same concepts listed below, at least during the time you are at the event.",
          by: "Love Burn",
        },
        {
          t: "p",
          text: [
            `Inspired by the 10 Principles of Burning Man: [burningman.org/about/10-principles](${TEN}). One of the Burning Man founders, Larry Harvey, wrote the 10 Principles in 2004 as guidelines for what became the Regional Network.`,
            "They were crafted not as a dictate of how people should be and act, but as a reflection of the community's ethos and culture as it had organically developed since the event's inception.",
            "**NOTICE:** Love Burn is no longer affiliated in any way with Burning Man as of 2024.",
          ],
        },
      ],
    },
    {
      id: "video",
      title: "Watch: the principles, with Prosperity",
      kicker: "Video",
      band: "night",
      blocks: [
        { t: "p", text: "Please ignore the Dates and Theme in video. This was produced a few years back and we need to update it." },
        { t: "videos", items: [{ id: "M06QNlY8IcA", title: "Love Burn applies the Ten Principles of Burning Man (with Prosperity)" }] },
      ],
    },
    {
      id: "radical-accountability",
      title: "Radical Accountability",
      kicker: "Principle 0",
      poster: true,
      band: "night",
      blocks: [
        {
          t: "p",
          text: [
            "Accountability means each and every participant is totally and completely accountable for their own actions.",
            "This means that as a community we each individually strive to be self-moderating to the same high standard of behavior of respect and support for one another without personal bias.",
          ],
        },
        { t: "p", text: "In support of this goal we are, collectively and individually, committed to transparently providing the necessary resources to achieve that goal." },
        { t: "p", text: "Proposed by Love Burn as “Principle Zero”." },
      ],
    },
    ...posters,
    {
      id: "consent",
      title: "Consent",
      kicker: "Principle 11",
      poster: true,
      band: "ember",
      blocks: [
        {
          t: "p",
          text: [
            "Our community values the transformative experience of consensual touch, play, and interaction by hearing and honoring the informed consent (or denial thereof) of those we interact with.",
            "We believe that consent plays a vital part in our connectivity and community. Our vision is that all parties feel empowered to participate as they feel comfortable, by “opting in” from a place of enthusiasm and autonomy.",
          ],
        },
        { t: "p", text: "More Principles have emerged since the original 10. The full version, with the Code of Conduct, is on [Consent and conduct](/consent)." },
      ],
    },
    {
      id: "take-it-home",
      title: "Take it home",
      kicker: "After",
      band: "night",
      blocks: [
        {
          t: "theirs",
          text: "If you choose to live by similar concepts, you may learn like us and our amazing friends, that these principles make life more fun, more powerful and just more exciting in general. Bring what you have experienced to your local community.",
          by: "Love Burn",
        },
      ],
    },
    {
      id: "flashback",
      title: "Flashback videos",
      kicker: "Love Burns in the past",
      fold: true,
      blocks: [
        {
          t: "videos",
          items: [
            { id: "f23H2u5D7cE", title: "GET LUCKY! Love Burn 2015 Community Dance Video" },
            { id: "LACJo8uUkbw", title: "Love Burn Art Build: THE SKY BAR" },
          ],
        },
        { t: "cta", items: [{ label: "Watch flashback videos", href: SOURCES.youtube, kind: "outline" }, { label: "Volunteering", href: VOLUNTEERING, kind: "solid" }] },
        {
          t: "theirs",
          text: "We are so grateful to everyone volunteering in so many ways for our team of Rangers, Medic, ESD, DPW, FAPS, DMV, FART, Kitchen, Placement, Porto crew aka SHIT HEADS, LNT, Leave No Trace, Gate, Fire Perimeter and many more.",
          by: "Love Burn",
        },
      ],
    },
  ],
  sources: [
    { label: "Principles", url: SOURCES.principles },
    { label: "Code of conduct and consent", url: SOURCES.consent },
    { label: "Volunteer handbook, 2027", url: SOURCES.handbook },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "The 10 Principles, Burning Man Project", url: TEN },
  ],
  next: [
    { label: "Consent and conduct", href: "/consent" },
    { label: "New here?", href: "/new-here" },
  ],
};
