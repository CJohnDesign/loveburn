// One content file per page. The route reads this list.
import type { PageDoc } from "@/lib/content";
import { page as newHere } from "./pages/new-here";
import { page as theme } from "./pages/theme";
import { page as schedule } from "./pages/schedule";
import { page as map } from "./pages/map";
import { page as art } from "./pages/art";
import { page as camps } from "./pages/camps";
import { page as workshops } from "./pages/workshops";
import { page as tickets } from "./pages/tickets";
import { page as ticketsLowIncome } from "./pages/tickets-low-income";
import { page as kids } from "./pages/kids";
import { page as vehicles } from "./pages/vehicles";
import { page as waiver } from "./pages/waiver";
import { page as participate } from "./pages/participate";
import { page as volunteer } from "./pages/volunteer";
import { page as volunteerHandbook } from "./pages/volunteer-handbook";
import { page as artGrants } from "./pages/art-grants";
import { page as campsOrganize } from "./pages/camps-organize";
import { page as sopp } from "./pages/sopp";
import { page as mutantVehicles } from "./pages/mutant-vehicles";
import { page as fire } from "./pages/fire";
import { page as guide } from "./pages/guide";
import { page as gettingThere } from "./pages/getting-there";
import { page as faq } from "./pages/faq";
import { page as accessibility } from "./pages/accessibility";
import { page as sound } from "./pages/sound";
import { page as leaveNoTrace } from "./pages/leave-no-trace";
import { page as links } from "./pages/links";
import { page as crew } from "./pages/crew";
import { page as about } from "./pages/about";
import { page as principles } from "./pages/principles";
import { page as consent } from "./pages/consent";
import { page as report } from "./pages/report";
import { page as finances } from "./pages/finances";
import { page as history } from "./pages/history";
import { page as news } from "./pages/news";
import { page as media } from "./pages/media";
import { page as donate } from "./pages/donate";
import { page as contact } from "./pages/contact";
import { page as feedback } from "./pages/feedback";
import { page as privacy } from "./pages/privacy";

const all: PageDoc[] = [
  newHere,
  theme,
  schedule,
  map,
  art,
  camps,
  workshops,
  tickets,
  ticketsLowIncome,
  kids,
  vehicles,
  waiver,
  participate,
  volunteer,
  volunteerHandbook,
  artGrants,
  campsOrganize,
  sopp,
  mutantVehicles,
  fire,
  guide,
  gettingThere,
  faq,
  accessibility,
  sound,
  leaveNoTrace,
  links,
  about,
  crew,
  principles,
  consent,
  report,
  finances,
  history,
  news,
  media,
  donate,
  contact,
  feedback,
  privacy,
];

export const docs = new Map(all.map((d) => [d.path, d]));
