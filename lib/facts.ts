// Every fact shown on the site, with the page it was read from.
// Read 2026-12-07. Detail: docs/research/event.md. Nothing here is invented.
// If a fact is unknown it is not in this file; see docs/OPEN-QUESTIONS.md.

export const SOURCES = {
  home: "https://theloveburn.com/",
  store: "https://tickets.theloveburn.com/2027",
  ticketQuestions: "https://theloveburn.com/ticketquestions",
  theme: "https://theloveburn.com/theme",
  survival: "https://theloveburn.com/survivalguide",
  art: "https://theloveburn.com/artsubmissions",
  camps: "https://theloveburn.com/themecamp2026",
  finances: "https://theloveburn.com/fulldisclosure",
  report2024: "https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/66fb11c92087e52ccdd5e2b5.pdf",
  handbook: "https://theloveburn.com/handbook",
  children: "https://theloveburn.com/children",
  dmv: "https://theloveburn.com/dmv",
  consent: "https://theloveburn.com/consent",
  signup: "https://theloveburn.com/signup",
  // Added in LB-2. Page text for each is saved in docs/research/pages/.
  principles: "https://theloveburn.com/principles",
  links: "https://theloveburn.com/links",
  workshops: "https://theloveburn.com/workshops",
  rv: "https://theloveburn.com/rv",
  pumpouts: "https://tickets.theloveburn.com/pumpout27",
  lowIncome: "https://theloveburn.com/discountapp",
  map: "https://theloveburn.com/map",
  logos: "https://theloveburn.com/logos",
  graphics: "https://theloveburn.com/graphics",
  volunteer: "https://theloveburn.com/volunteer",
  volunteerTeam: "https://theloveburn.com/volunteer-team",
  campUpdates: "https://theloveburn.com/themecampupdates",
  campDirectory: "https://theloveburn.com/themecamps",
  artProposals: "https://theloveburn.com/artproposals",
  artDirectory: "https://theloveburn.com/artists",
  contact: "https://theloveburn.com/contact",
  newsletters: "https://theloveburn.com/newsletters",
  videos: "https://theloveburn.com/videos",
  donate: "https://theloveburn.com/donation-998281",
  heavyEquipment: "https://theloveburn.com/heavyequipment",
  waiver: "https://theloveburn.com/waiver",
  sopp: "https://theloveburn.com/sopp",
  lnt: "https://theloveburn.com/lnt",
  feedback: "https://theloveburn.com/feedback",
  dmvGuide: "https://theloveburn.com/dmvguide",
  dmvApplication: "https://theloveburn.com/dmvapplication",
  esd: "https://theloveburn.com/esd",
  fireCircle: "https://theloveburn.com/firecircle",
  firePerimeter: "https://theloveburn.com/fireperimeter",
  rangerReports: "https://tickets.loveburnrangers.org/",
  dust: "https://dust.events/",
  facebookGroup: "https://www.facebook.com/groups/loveburngroup",
  facebookPage: "https://www.facebook.com/theloveburn",
  instagram: "https://www.instagram.com/theloveburn/",
  youtube: "https://www.youtube.com/@LoveBurn",
  paypal: "https://www.paypal.com/paypalme/loveburn",
  report2023: "https://storage.googleapis.com/msgsndr/FTZ1auS7AdgWCswfa3l8/media/66fb11c9cce691f3501b314d.pdf",
  park: "https://virginiakeybeachpark.net/park-information/",
  research: "https://github.com/CJohnDesign/loveburn/blob/main/docs/research/event.md",
} as const;

export const event = {
  name: "Love Burn",
  year: 2027,
  theme: "SHOWTIME!",
  posterLine: "You are not the audience. You are part of the show.",
  themeLine: "Step into the spotlight. The world is our stage, and every act of creativity makes the show.",
  themeBy: "Jack Trash, Love Burn Art Director",
  datesShort: "Feb 11-14, 2027",
  datesLong: "Thursday to Sunday, February 11 to 14, 2027",
  startISO: "2027-02-11",
  endISO: "2027-02-14",
  venue: "Historic Virginia Key Beach Park",
  city: "Miami, Florida",
  what: "Love Burn is a weekend participatory arts event in Miami. A mini city of creativity, community and self-expression brought to life by thousands of dreamers like you.",
  mission: "To grow a happy, prosperous community that encourages small to large-scale interactive art.",
  notAFestival: "This is NOT a festival. It is a community gathering of like-minded people.",
  status: "Love Burn is an independent, volunteer-run interactive art event. It is not affiliated with Burning Man Project.",
  since: 2014,
};

export const ticket = {
  onSale: true,
  round: "OMG round",
  // One price for every page. total = 499.00 + 61.25 + 39.22 (given by the org, December 29, 2026).
  // Never show price without total beside it.
  price: "$499",
  fees: "$61.25",
  tax: "$39.22",
  total: "$599.47",
  storeUrl: SOURCES.store,
  readOn: "December 7, 2026",
};

// Car parking pass. total = 150.00 + 15.64 + 11.59 (given by the org, December 29, 2026).
// The price goes up in January 2027: update all four together.
export const parking = {
  price: "$150",
  fees: "$15.64",
  tax: "$11.59",
  total: "$177.23",
};

export type KeyDate = { when: string; iso: string; what: string; source: string };
export const keyDates: KeyDate[] = [
  { when: "Fri, Jan 1", iso: "2027-01-01", what: "Child ticket prices double after this date.", source: SOURCES.children },
  { when: "Wed, Jan 6, 1 PM ET", iso: "2027-01-06", what: "Parking pass price goes up. Every vehicle needs one.", source: SOURCES.ticketQuestions },
  { when: "Mon, Jan 11", iso: "2027-01-11", what: "Last day to register a mutant vehicle with the Love Burn DMV. No on-site registration.", source: SOURCES.dmv },
  { when: "Thu, Feb 11, 10 AM ET", iso: "2027-02-11", what: "General entry begins. Early arrival must be approved ahead of time.", source: SOURCES.store },
  { when: "Thu to Sun, Feb 11-14", iso: "2027-02-11", what: "Love Burn 2027: SHOWTIME!", source: SOURCES.home },
  { when: "Mon, Feb 15, 5 PM ET", iso: "2027-02-15", what: "Everyone off site.", source: SOURCES.store },
];

export const numbers = [
  { value: "429+", label: "art proposals came in for 2027", source: SOURCES.art },
  { value: "1,000", label: "art projects granted, out of more than 1,584 proposals", source: SOURCES.finances },
  { value: "$1.42M", label: "in art grant value to 210 artists in the 2024 report", source: SOURCES.report2024 },
  { value: "2014", label: "onward, a profit and loss report published for every year", source: SOURCES.finances },
];

export const volunteerLadder = [
  { hours: "4 hours", shifts: "1 shift", reward: "Swag. And it is the ask of everyone who comes." },
  { hours: "20 hours", shifts: "5 shifts", reward: "A discounted ticket next year." },
  { hours: "28 hours", shifts: "7 shifts", reward: "A free ticket next year." },
];

export const shortVersion = [
  { rule: "No tickets at the gate.", more: "Buy ahead. No refunds. Transfers only through the official ticket site.", source: SOURCES.store },
  { rule: "Bring everything you need.", more: "You are camping for the entire stay. Tents are the default.", source: SOURCES.home },
  { rule: "No vendors.", more: "Nothing is for sale. The one exception is ice, and it is cash.", source: SOURCES.survival },
  { rule: "No animals.", more: "The park does not allow them. Service animals only.", source: SOURCES.store },
  { rule: "Ask first, always.", more: "A hug, a photo, a costume, a climb on the art. Ask.", source: SOURCES.store },
  { rule: "Leave no trace.", more: "Only bring what you can carry home.", source: SOURCES.store },
  { rule: "Kids need a child ticket.", more: "Nobody under 18 comes in on an adult ticket.", source: SOURCES.children },
  { rule: "Every vehicle needs a pass.", more: "Cars need a parking pass. Anything you sleep in needs an RV pass.", source: SOURCES.ticketQuestions },
];
