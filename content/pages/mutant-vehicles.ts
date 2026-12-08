import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const GUIDE_DRIVE = "https://drive.google.com/file/d/122q3ToAZJw1MxvR1ILmsTGRaEei59Wuj/view?usp=sharing";
const GUIDE_PDF = "/files/love-burn-dmv-guide.pdf";
const APP_FORM = "https://airtable.com/appcWoxRFXu1uoCwY/pag2nt1aZA9vkbtOu/form";

// Mutant vehicles. Grammar: bands. The state up top, four steps, then the small wheels.
export const page: PageDoc = {
  path: "/mutant-vehicles",
  lede: "Welcome to the Love Burn Department of Mutant Vehicles. 2027 applications are open to January 11, 2027. No on-site registration.",
  chip: { label: "Applications open", kind: "open" },
  cta: { label: "Fill out the DMV application", href: "#apply" },
  headFacts: [
    { k: "Apply by", v: "Mon, Jan 11, 2027" },
    { k: "On site", v: "No registration" },
    { k: "Speed limit", v: "5 mph" },
    { k: "Questions", v: "dmv@theloveburn.com" },
  ],
  hero: { name: "poof-dragon", alt: "A dragon art car lit in purple and orange at night, breathing a jet of fire." },
  gallery: {"title": "Art cars at Love Burn", "kicker": "From the DMV", "items": [{"name": "scrubby-bubbles", "alt": "An art car shaped like a purple dome with a glowing red brim, parked at night.", "caption": "Scrubby Bubbles by Eddy Bullock. Photo by Chris Pelletier."}, {"name": "art-car-steampunkin", "alt": "A card showing the Steampunkin art car: a pumpkin-shaped carriage lit green and purple at night.", "caption": "Steampunkin MV. Artist Stacey McGuyver, @thesteampunkin."}, {"name": "dmv-badge", "alt": "A round badge in marquee bulbs reading Love Burn 2027, SHOWTIME!, DMV.", "caption": "The 2027 DMV badge."}]},
  grammar: "bands",
  sections: [
    {
      id: "what",
      title: "What counts",
      band: "paper",
      blocks: [
        {
          t: "theirs",
          text: "Our mission at the Love Burn Department of Mutant Vehicles is to foster artistic locomotion safely and responsibly.",
          by: "Love Burn DMV",
        },
        {
          t: "p",
          text: [
            "A mutant vehicle or art car is a highly mutated, modified or decorated vehicle that drives around the event and welcomes people to ride or interact.",
            "Unmutated vehicles are not permitted to drive around the event. That includes golf carts, and electric cycles without human-powered pedals.",
            "All of them pre-register with the DMV and pass inspection at the event to get an LBDMV tag.",
          ],
        },
        {
          t: "callout",
          title: "No on-site registration",
          text: "Unregistered vehicles driven during the event will be impounded for the duration of the event.",
        },
      ],
    },
    {
      id: "gallery",
      title: "Artistic locomotion",
      band: "night",
      blocks: [
        {
          t: "photos",
          items: [
            {
              name: "art-car-octopus",
              alt: "A golf cart rebuilt as a pink octopus, its arms outlined in red and purple lights.",
              credit: "Art car by Chris Gibbs. Photo: Beth Salaman.",
            },
            {
              name: "art-car-xuza",
              alt: "XUZA, an art car shaped like a huge white dragon skull with a glowing orange eye.",
              credit: "XUZA by Mike Ceragioli, @xuzaartcar.",
            },
            {
              name: "dragon-art-car",
              alt: "A blue dragon art car at night with a fire performer and a crowd beside it.",
            },
          ],
        },
      ],
    },
    {
      id: "steps",
      title: "Four steps to a tag",
      band: "paper",
      fold: false,
      blocks: [
        {
          t: "steps",
          items: [
            {
              title: "Read the guide",
              text: `Read the [DMV Info Guide 2027](${GUIDE_DRIVE}) in its entirety. Or [download the PDF guide](${GUIDE_PDF}).`,
            },
            {
              title: "Apply by January 11, 2027",
              text: "Complete the online 2027 DMV Registration Application. Applications are open from October 2026. Submit sooner so the team has time to review.",
            },
            {
              title: "Stop by the LBDMV at the event",
              text: "Show your driver's license and sign the Love Burn Driving Agreement. Open Wednesday 6pm-9pm, Thursday 12pm-8pm, Friday 12pm-5pm.",
            },
            {
              title: "Pass inspection",
              text: "Your MV or art car must pass an inspection that ensures the intent of your application was carried out safely.",
            },
          ],
        },
        {
          t: "cta",
          items: [
            { label: "Read the DMV guide", href: GUIDE_DRIVE },
            { label: "Fill out the DMV application", href: "#apply", kind: "outline" },
          ],
          note: "You must apply online BEFORE the deadline.",
        },
      ],
    },
    {
      id: "apply",
      title: "DMV application",
      band: "night",
      fold: true,
      blocks: [
        {
          t: "p",
          text: [
            "No mailed-in applications. None accepted at the event. The form takes about 1 hour, less if your vehicle is simple (a single layer, no trailers, lasers or flame effects).",
            "Put your best foot forward! Better pictures and a complete description give you a better chance. You must pull off what you submit to pass on site.",
            "ALL non-emergency vehicles, golf carts included, MUST be mutated so that no branding or advertisements are visible, and be well lit AT ALL TIMES. Vehicles that fall short are subject to immediate impound or a lock and key until they are suitably mutated.",
          ],
        },
        {
          t: "embed",
          title: "Love Burn DMV application",
          src: "https://airtable.com/embed/appcWoxRFXu1uoCwY/pag2nt1aZA9vkbtOu/form",
          open: APP_FORM,
          height: 760,
        },
        { t: "p", text: `Having form issues? [Open the DMV application in Airtable directly](${APP_FORM}).` },
      ],
    },
    {
      id: "golf-carts",
      title: "What about golf carts?",
      band: "night",
      fold: true,
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Registration", v: "Golf carts pre-register with the DMV too, by the same January deadline." },
            { k: "Before you drive", v: "The cart must be decorated, pass inspection, and get its tag on site." },
            {
              k: "Parking pass",
              v: "Most golf carts and art cars will not need one.",
              note: "It depends on the vehicle, its use and where it parks during the event. Every one needs a DMV tag to move.",
            },
            {
              k: "Deliveries",
              v: "If a golf cart is being delivered, you or an authorized signer must be on site to receive it.",
              note: "If nobody is there, the delivery is turned away. A delivery does not get you early entry or preferred placement.",
            },
          ],
        },
      ],
    },
    {
      id: "small-wheels",
      title: "What about Onewheels and bikes?",
      band: "paper",
      fold: true,
      blocks: [
        {
          t: "facts",
          rows: [
            { k: "Bikes", v: "No tag needed.", note: "The venue is flat and easy on two wheels. Decorate it, light it up and lock it." },
            {
              k: "E-bikes",
              v: "Most need no tag, if they have pedals you can use.",
              note: "Electric cycles without pedals must be mutated and registered with the DMV.",
            },
            { k: "Onewheels", v: "No tag needed." },
            { k: "Speed", v: "5 mph for anything that can go faster." },
          ],
        },
        {
          t: "p",
          text: "RV or large vehicle? That is a different pass: [Yes, I need an RV Pass](https://airtable.com/appJecLYmP14QT8pS/shr7fCQA1foUKr1gT). See [Parking, RVs and vans](/vehicles).",
        },
      ],
    },
    {
      id: "help",
      title: "Need some help?",
      band: "night",
      fold: true,
      blocks: [
        { t: "contacts", items: [{ who: "DMV volunteers", email: "dmv@theloveburn.com" }] },
        {
          t: "p",
          text: "Unsafe biking or driving, art cars, bikes and golf carts included, and failure to comply with DMV regulations are grounds for removal from the event.",
        },
      ],
    },
  ],
  sources: [
    { label: "Love Burn Department of Mutant Vehicles", url: SOURCES.dmv },
    { label: "DMV Info Guide", url: SOURCES.dmvGuide },
    { label: "Code of conduct", url: SOURCES.consent },
  ],
  next: [
    { label: "Fire and flame effects", href: "/fire" },
    { label: "Parking, RVs and vans", href: "/vehicles" },
  ],
};
