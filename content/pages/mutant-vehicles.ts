import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

// Mutant vehicles. Grammar: bands. The state up top, four steps, then the small wheels.
export const page: PageDoc = {
  path: "/mutant-vehicles",
  lede: "Art cars, mutant vehicles and golf carts all register with the Love Burn DMV before the burn. There is no registration on site.",
  chip: { label: "Open", kind: "open" },
  headFacts: [
    { k: "Apply by", v: "Mon, Jan 11, 2027" },
    { k: "On site", v: "No registration" },
    { k: "Speed limit", v: "5 mph" },
    { k: "Questions", v: "dmv@theloveburn.com" },
  ],
  hero: { name: "poof-dragon", alt: "A dragon art car lit in purple and orange at night, breathing a jet of fire." },
  gallery: {"title": "Art cars at Love Burn", "kicker": "From their DMV page", "items": [{"name": "scrubby-bubbles", "alt": "An art car shaped like a purple dome with a glowing red brim, parked at night.", "caption": "Scrubby Bubbles by Eddy Bullock. Photo by Chris Pelletier."}, {"name": "art-car-steampunkin", "alt": "A card showing the Steampunkin art car: a pumpkin-shaped carriage lit green and purple at night.", "caption": "Steampunkin MV. Artist Stacey McGuyver, @thesteampunkin."}, {"name": "dmv-badge", "alt": "A round badge in marquee bulbs reading Love Burn 2027, SHOWTIME!, DMV.", "caption": "The 2027 DMV badge. Graphic by Love Burn, not a photo."}]},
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
          href: SOURCES.dmv,
        },
        {
          t: "p",
          text: [
            "A mutant vehicle or art car is a highly mutated, modified or decorated vehicle that drives around the event and welcomes people to ride or interact.",
            "A plain vehicle may not drive around the event. That includes golf carts, and electric cycles without pedals.",
          ],
        },
        {
          t: "callout",
          title: "No tag, no driving",
          text: "Unregistered vehicles driven during the event are impounded until it ends.",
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
      blocks: [
        {
          t: "steps",
          items: [
            {
              title: "Read the guide",
              text: `The [Love Burn DMV Info Guide](${SOURCES.dmvGuide}) says what the DMV looks for.`,
            },
            {
              title: "Apply",
              text: "Applications are open from October 2026 to January 11, 2027. Send yours early so the volunteers have time to review it.",
            },
            {
              title: "Mutate it",
              text: "The vehicle has to be decorated before it rolls. A bare golf cart does not pass.",
            },
            {
              title: "Pass inspection on site",
              text: "The DMV inspects the vehicle at the event and gives it an LBDMV tag. Then you can drive.",
            },
          ],
        },
        {
          t: "cta",
          items: [
            { label: "Apply on the official site", href: SOURCES.dmvApplication },
            { label: "Read the DMV guide", href: SOURCES.dmvGuide },
          ],
          note: "Both open the official Love Burn site. Nothing is sent from this concept site.",
        },
      ],
    },
    {
      id: "golf-carts",
      title: "Golf carts",
      band: "night",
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
      title: "Bikes, e-bikes and Onewheels",
      band: "paper",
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
        { t: "p", text: "Sleeping in a vehicle is a different pass. See [Parking, RVs and vans](/vehicles)." },
      ],
    },
    {
      id: "help",
      title: "Need some help?",
      band: "night",
      blocks: [
        { t: "contacts", items: [{ who: "DMV volunteers", email: "dmv@theloveburn.com" }] },
        {
          t: "p",
          text: "Unsafe driving, in an art car, on a golf cart or on a bike, is grounds for removal from the event. So is ignoring the DMV rules.",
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
