// Kept apart from lib/camps.ts so the browser never downloads the whole list.
export type CampImage = { file: string; w: number; h: number; color: string; clear?: boolean; wide?: boolean };
export type Camp = {
  slug: string;
  // Old addresses of a renamed camp. They redirect.
  was: string[];
  name: string;
  from: string;
  regions: string[];
  about: string;
  // Placement said yes. Until then the page says the camp has applied.
  approved: boolean;
  gone?: boolean;
  links: { label: string; href: string }[];
  logo: CampImage | null;
  photos: CampImage[];
  art: { slug: string; title: string; artist: string; image: CampImage | null }[];
};

export type Art = {
  slug: string;
  was: string[];
  name: string;
  artist: string;
  about: string;
  gone?: boolean;
  links: { label: string; href: string }[];
  // Slugs of the camps it stands with.
  camps: string[];
  logo: CampImage | null;
  photos: CampImage[];
};
export type Crew = { id: string; name: string; team: string; quote: string; face: CampImage | null };
export type Event = { id: string; name: string; start: string; end: string | null; where: string; camp: string; by: string; type: string; about: string };
export type Dir = "camps" | "art" | "crew";
export const campImg = (i: CampImage, size: 420 | 960 | 1600, dir: Dir = "camps") => `/${dir}/${i.file}-${size}.avif`;
