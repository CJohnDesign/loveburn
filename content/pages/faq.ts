import type { PageDoc } from "@/lib/content";
import { SOURCES, parking, ticket } from "@/lib/facts";

// FAQ. Grammar: chaptered editorial. Real questions, short answers,
// each pointing to the page with the full story.
export const page: PageDoc = {
  path: "/faq",
  lede: "Short answers, each pointing to the page with the rest. Please read before you email, text, post or call.",
  grammar: "editorial",
  sections: [
    {
      id: "tickets",
      title: "Tickets",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Can I buy a ticket at the gate?",
              a: "No. No tickets sold at the gate. Buy ahead. Start at [Tickets](/tickets).",
            },
            {
              q: "What does a ticket cost right now?",
              a: `The ${ticket.round} adult ticket is ${ticket.price}, plus ${ticket.fees} in processing and fees and ${ticket.tax} in sales tax. The total is ${ticket.total}. It does not include parking.`,
            },
            {
              q: "Can I get a refund?",
              a: "No. There are no refunds on tickets or parking passes. If the event does not happen for any reason, your ticket moves to the future event.",
            },
            {
              q: "Can I transfer my ticket?",
              a: [
                "Yes, up to 7 days before the event, and only through the official ticket site. The link is on your ticket receipt, sent from loveburn@ticketspice.com.",
                "You get the ticket price back, not the fees or tax. Do not sell to strangers or post your bar code. See [Tickets](/tickets).",
              ],
            },
            {
              q: "Can I volunteer for a free ticket?",
              a: "Not for this year. Everyone buys a ticket and everyone is asked to volunteer at least 4 hours. 20 hours earns a discounted ticket next year. 28 earns a free one. See [Volunteer](/volunteer).",
            },
            {
              q: "Is there a low income ticket?",
              a: "Yes. Discount tickets come with at least 8 volunteer hours. Requests are taken from August to October. See [Low income tickets](/tickets/low-income).",
            },
            {
              q: "What is a DTC?",
              a: "A Directed Theme Camp code. Camp organizers get them by email and pass them to campmates. One code buys one entry ticket. Parking is separate.",
            },
            {
              q: "What do I need at check-in?",
              a: "Your ticket and a legal photo ID, with your waiver already signed online. The names must match. There is no guest list. The waiver link comes by email from loveburn@ticketspice.com after you buy. Questions? Email [tickets@theloveburn.com](mailto:tickets@theloveburn.com).",
            },
          ],
        },
      ],
    },
    {
      id: "camping",
      fold: true,
      title: "Camping",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Where do I sleep?",
              a: "In what you bring. A ticket is a weekend camping pass for one person, and tents are the default. Sleeping in a vehicle needs an RV pass.",
            },
            {
              q: "Do I need to be in a theme camp?",
              a: `No. Open Camping is there for people without a camp. Looking for one? Ask in the [Love Burn Facebook group](${SOURCES.facebookGroup}).`,
            },
            {
              q: "Is there food or drink for sale?",
              a: "No. There are no vendors. Bring all the food and water you need, about 1 gallon of water per person per day. The only thing sold is ice, for cash.",
            },
            {
              q: "Is there power?",
              a: "Bring an outdoor-rated extension cord to power things from distant generators. There are no RV hookups and no power for RVs.",
            },
            {
              q: "What about bugs and weather?",
              a: "Serious mosquitoes, sand fleas and no-see-ums. Pack bug repellant. The full list is in the [Survival guide](/guide).",
            },
            {
              q: "Where do I throw away trash?",
              a: "You don't. Bring trash and recycle bags and take everything home. See [Leave no trace](/leave-no-trace).",
            },
          ],
        },
      ],
    },
    {
      id: "kids",
      fold: true,
      title: "Kids",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Can I bring my kids?",
              a: "Yes, with an approved child ticket for each one. Nobody under 18 comes in on an adult ticket. Buy your own ticket first, then request theirs. See [Kids](/kids).",
            },
            {
              q: "What does a child ticket cost?",
              a: "$50 for children under 13 and $100 for teens 14 to 17. Prices double after January 1.",
            },
            {
              q: "What are the rules for minors?",
              a: "A parent or legal guardian stays with the child the whole time. There is a midnight curfew each night, and kids go only to family-friendly camps and areas. Bring ID for the child. A copy of the birth certificate is preferred.",
            },
          ],
        },
      ],
    },
    {
      id: "vehicles",
      fold: true,
      title: "Vehicles",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Do I need a parking pass?",
              a: `Yes. Every vehicle needs one. A car pass is ${parking.price}, plus ${parking.fees} in processing and fees and ${parking.tax} in sales tax. The total is ${parking.total}. It is for parking only.`,
            },
            {
              q: "When does parking go up?",
              a: "In early January. Ticket questions says Wednesday, January 6, 2027 at 1 PM Eastern. The ticket store says January 1.",
            },
            {
              q: "Can I sleep in my car or van?",
              a: "Only with an RV pass, even in a regular-sized vehicle. You apply for it. See [Parking, RVs and vans](/vehicles).",
            },
            {
              q: "What counts as an RV?",
              a: "Anything longer than a standard car, SUV, minivan or pickup. That includes moving vans, trailers behind a car or truck, and 18-wheelers.",
            },
            {
              q: "Are there RV hookups?",
              a: "No hookups and no power for RVs. RVs must be self-sufficient. Pumpouts can be pre-ordered.",
            },
            {
              q: "Can I bring a golf cart or an art car?",
              a: "Only if it is decorated and registered with the Love Burn DMV by January 11, 2027. There is no registration on site, and unregistered vehicles are impounded. See [Mutant vehicles](/mutant-vehicles).",
            },
            {
              q: "Do bikes need anything?",
              a: "No tag. Decorate it, light it up and lock it. Anything that can go faster than 5 mph keeps to 5 mph.",
            },
          ],
        },
      ],
    },
    {
      id: "rules",
      fold: true,
      title: "Rules",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Can I bring my dog?",
              a: "No. The venue does not allow animals. The only exception is a service animal with proper paperwork, and a fee may apply.",
            },
            {
              q: "Can I sell things, or get paid to perform?",
              a: "No. There is no vending and no commerce of any kind. Anyone caught selling is asked to leave. Workshops, music and classes are gifts.",
            },
            {
              q: "Is it clothing optional?",
              a: "Only in zones 5, 6, 7 and 8. Everywhere else is clothing required. It is a public park in a major city.",
            },
            {
              q: "Can I take photos of people?",
              a: "Ask first. And consent to take a picture is not consent to post it. See [Consent and conduct](/consent).",
            },
            {
              q: "Is this a festival?",
              a: "No. This is NOT a festival. It is a community gathering of like-minded people. You do not attend. You participate.",
            },
            {
              q: "Is Love Burn part of Burning Man?",
              a: "No. Love Burn is no longer affiliated in any way with Burning Man Project as of 2024. It is inspired by the 10 Principles. See [Principles](/principles).",
            },
            {
              q: "What if I lose something?",
              a: "Lost and found is at Quartermaster headquarters in Zone 4. Label everything before you pack it.",
            },
          ],
        },
      ],
    },
    {
      id: "getting-there",
      fold: true,
      title: "Getting there",
      blocks: [
        {
          t: "faq",
          items: [
            {
              q: "Where is it?",
              a: "Historic Virginia Key Beach Park, on Virginia Key in Miami. The check-in address is on [Getting there](/getting-there).",
            },
            {
              q: "When can I arrive?",
              a: "General entry begins Thursday, February 11, 2027 at 10 AM Eastern. Early arrivals must be pre-approved. Check-in, placement, shuttle and gate hours are on [Dates and schedule](/schedule).",
            },
            {
              q: "When do I have to leave?",
              a: "Campers packed up by 2 PM and off site by 5 PM Eastern on Monday, February 15, 2027.",
            },
            {
              q: "How far is the airport?",
              a: "Miami is 14 miles away and Fort Lauderdale is 30. There is no airport shuttle. Ask a friend or take an Uber or Lyft.",
            },
            {
              q: "Is there a shuttle from parking?",
              a: "Yes. Shuttle hours are on [Dates and schedule](/schedule). The 2027 maps are coming soon.",
            },
          ],
        },
      ],
    },
    {
      id: "still-stuck",
      title: "Still stuck?",
      blocks: [
        {
          t: "contacts",
          items: [
            {
              who: "Ticket team",
              email: "tickets@theloveburn.com",
              note: "Answered on work days from 11 AM to 11 PM Eastern.",
            },
            { who: "General questions", email: "volunteers@theloveburn.com" },
          ],
        },
        {
          t: "p",
          text: "Please avoid asking event questions on social media. The Social Media team does not have ticket or RV info. More addresses are on [Contact](/contact).",
        },
      ],
    },
  ],
  sources: [
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "Official ticket store", url: SOURCES.store },
    { label: "Survival guide", url: SOURCES.survival },
    { label: "Code of conduct, ticket policy", url: SOURCES.consent },
    { label: "Child tickets", url: SOURCES.children },
    { label: "RV pass request", url: SOURCES.rv },
    { label: "Love Burn DMV", url: SOURCES.dmv },
    { label: "Links to everything", url: SOURCES.links },
    { label: "Volunteer handbook", url: SOURCES.handbook },
  ],
  next: [
    { label: "Survival guide", href: "/guide" },
    { label: "Contact", href: "/contact" },
  ],
};
