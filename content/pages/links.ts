import type { PageDoc } from "@/lib/content";
import { SOURCES } from "@/lib/facts";

const SIGNUP = "https://signup.com/group/41483544022";
const RV_FORM = "https://airtable.com/appJecLYmP14QT8pS/shr7fCQA1foUKr1gT";
const CHILD_FORM = "https://airtable.com/appJecLYmP14QT8pS/shr6A84s5Pni9sTa3";
const FIRE_CIRCLE = "https://docs.google.com/forms/d/e/1FAIpQLSeyN53YCLPNP0m4hUSQbjEklcilx8cHAgqyUPNGcXLAaMkoqA/viewform";
const FIRE_PERIMETER = "https://docs.google.com/forms/d/e/1FAIpQLSe8FaBF3UPDekk7R38NadSNDwHBTSkfijjzGw09t4uXn_CC0A/viewform";
const FLAME_EFFECTS = "https://forms.gle/o5Pi9EDYLVqkJaer5";
const SOPP_SITE = "https://sites.google.com/theloveburn.com/loveburnsopp/sopp";
const SPA_PASS = "https://airtable.com/appcWoxRFXu1uoCwY/shrRsLyMdH7CK4qj8";
const ART_FORM = "https://airtable.com/appZEXWPCFtaKm6NA/pag1ytRqyhwaXdZTE/form";
const APP_IPHONE = "https://apps.apple.com/us/app/love-burn-miami/id1448575957";
const APP_ANDROID = "https://play.google.com/store/apps/details?id=com.app.loveburn";
const FB_NEWBIES = "https://www.facebook.com/groups/8330977950325827/";

// Quick links. The cheat sheet for returning burners.
export const page: PageDoc = {
  path: "/links",
  lede: "Links to everything Love Burn, and who to contact when your show falls apart.",
  grammar: "editorial",
  sections: [
    {
      id: "tickets",
      title: "Tickets and passes",
      blocks: [
        { t: "p", text: "No tickets at the gate. No refunds. Tickets are transferable via the official ticketing site." },
        {
          t: "rows",
          items: [
            { label: "Tickets", line: "The ticket store.", href: SOURCES.store },
            { label: "RV parking passes", line: "The RV pass request form.", href: RV_FORM },
            { label: "Mutant vehicles and accessibility carts (DMV)", line: "What counts and how to register.", href: "/mutant-vehicles" },
            { label: "Children tickets (closed)", line: "Listed as closed. The child ticket request form is still up.", href: CHILD_FORM },
            { label: "Learn about consent", line: "Ask first, always.", href: "/consent" },
          ],
        },
      ],
    },
    {
      id: "playground",
      title: "Find your playground",
      blocks: [
        {
          t: "rows",
          items: [
            { label: "Artists bringing wonder", line: "Art proposals. The form is marked closed for 2027.", href: ART_FORM },
            { label: "Theme camps", line: "The playhouses being built for 2027.", href: "/camps" },
            { label: "Read the theme", line: "SHOWTIME!", href: "/theme" },
          ],
        },
        {
          t: "contacts",
          items: [
            { who: "Need campmates or a camp?", href: SOURCES.facebookGroup, label: "Love Burn Facebook group" },
            { who: "New to burns?", href: FB_NEWBIES, label: "FB Burgin Group for Newbies" },
          ],
        },
      ],
    },
    {
      id: "belong",
      title: "Volunteer and belong",
      blocks: [
        {
          t: "theirs",
          text: "Love Burn is built by volunteers! You, me, us, them. Everyone is asked to volunteer at least 4 hours.",
          by: "Love Burn",
        },
        { t: "p", text: "Placement, LNT, Rangers, Parking, Greeters, Fire Safety, and more." },
        { t: "cta", items: [{ label: "Sign up to volunteer", href: SIGNUP, kind: "solid" }], note: "This opens SignUp.com." },
      ],
    },
    {
      id: "create",
      title: "Create and co-create",
      blocks: [
        {
          t: "rows",
          items: [
            { label: "Theme camp fire circle registration", line: "Google Form.", href: FIRE_CIRCLE },
            { label: "Fire performer and fire safety volunteer signup", line: "Google Form.", href: FIRE_PERIMETER },
            { label: "Submit flame and fire effects", line: "Google Form.", href: FLAME_EFFECTS },
            { label: "Read SOPP for power, ops and theme camps", line: "Site Operations Program Protocols, on a Google Site.", href: SOPP_SITE },
          ],
        },
        {
          t: "callout",
          title: "Deliveries of RVs or anything",
          text: `If someone without a ticket and a wristband is making a delivery to Love Burn, fill out this form once for every delivery and once for every pickup: [Service Provider Alliance Temporary Pass Request](${SPA_PASS}).`,
        },
      ],
    },
    {
      id: "contact",
      title: "“Who to contact when your show falls apart”",
      blocks: [
        {
          t: "theirs",
          text: "Please be very specific and include your phone number, name and pertinent details when emailing any of our leads. There are thousands of participants and only a few of us.",
          by: "Love Burn",
        },
        {
          t: "contacts",
          items: [
            { who: "Ticket questions", email: "tickets@theloveburn.com", note: "OPS and power questions: send details here and they will direct to Ops." },
            { who: "General questions", email: "volunteers@theloveburn.com" },
            { who: "Placement updates", email: "placement@theloveburn.com" },
          ],
        },
      ],
    },
    {
      id: "channels",
      title: "Stay connected",
      blocks: [
        {
          t: "contacts",
          items: [
            { who: "Facebook page", href: SOURCES.facebookPage, label: "@TheLoveBurn" },
            { who: "Facebook group", href: SOURCES.facebookGroup, label: "Love Burn group" },
            { who: "Instagram", href: SOURCES.instagram, label: "@theloveburn" },
            { who: "YouTube", href: SOURCES.youtube, label: "Love Burn channel" },
            { who: "WhatsApp community groups", email: "volunteers@theloveburn.com", note: "Groups by zone and interest. Email for the link, and say which camp or art project you are part of." },
          ],
        },
        { t: "p", text: "Tag your creations. Share your dreams. Join the groups. Build with us." },
      ],
    },
    {
      id: "apps",
      title: "Apps",
      blocks: [
        {
          t: "contacts",
          items: [
            { who: "APP DUST. Download this!", href: SOURCES.dust, label: "dust.events" },
            { who: "App iPhone", href: APP_IPHONE, label: "Love Burn Miami on the App Store" },
            { who: "App Android", href: APP_ANDROID, label: "Love Burn on Google Play" },
            { who: "Privacy Policy App", href: "/privacy", label: "Privacy" },
          ],
        },
      ],
    },
  ],
  sources: [
    { label: "Links to Everything Love Burn", url: SOURCES.links },
    { label: "Ticket questions", url: SOURCES.ticketQuestions },
    { label: "RV pass request", url: SOURCES.rv },
    { label: "Love Burn DMV", url: SOURCES.dmv },
  ],
  next: [
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
};
