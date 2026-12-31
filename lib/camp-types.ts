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
  art: { id: string; title: string; artist: string; image: CampImage | null }[];
};

export const campImg = (i: CampImage, size: 420 | 960 | 1600) => `/camps/${i.file}-${size}.avif`;
