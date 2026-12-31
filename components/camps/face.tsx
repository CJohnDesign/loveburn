import { campImg, type Camp, type CampImage, type Dir } from "@/lib/camp-types";

export function CampPic({ i, alt, sizes, eager, className, dir = "camps" }: { dir?: Dir; i: CampImage; alt: string; sizes: string; eager?: boolean; className?: string }) {
  return (
    <img
      className={className}
      src={campImg(i, 960, dir)}
      srcSet={`${campImg(i, 420, dir)} ${Math.min(420, i.w)}w, ${campImg(i, 960, dir)} ${i.w}w${i.wide ? `, ${campImg(i, 1600, dir)} ${Math.round(Math.min(1600, (1800 * i.w) / i.h))}w` : ""}`}
      sizes={sizes}
      width={i.w}
      height={i.h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      style={i.clear ? undefined : { backgroundColor: i.color }}
    />
  );
}

// The face of a camp on its handbill: a photo with the logo pinned on, the logo
// alone on velvet, or the name set as a bill when they sent no picture.
export function CampFace({ c, sizes, dir }: { dir?: Dir; c: Pick<Camp, "name" | "logo" | "photos">; sizes: string }) {
  const photo = c.photos[0];
  if (photo)
    return (
      <span className="bill-face">
        <CampPic dir={dir} i={photo} alt="" sizes={sizes} />
        {c.logo && <CampPic dir={dir} i={c.logo} alt="" sizes="64px" className="bill-pin" />}
      </span>
    );
  if (c.logo)
    return (
      <span className="bill-face is-logo">
        <CampPic dir={dir} i={c.logo} alt="" sizes={sizes} />
      </span>
    );
  return (
    <span className="bill-face is-name" aria-hidden="true">
      <span style={{ fontSize: nameSize(c.name, 11, 78) }}>{c.name}</span>
    </span>
  );
}

// Camp names run from "BMF" to six words. The longest word decides the size, so
// no name ever breaks mid-word or runs off its bill. `fit` is the share of the
// box (cqw) a word may fill.
export function nameSize(name: string, max: number, fit = 92, unit = "cqw") {
  const word = Math.max(...name.split(/[\s-]+/).map((w) => w.length), 4);
  const long = name.length > 34 ? 0.72 : name.length > 22 ? 0.86 : 1;
  return `${Math.min(max * long * (unit === "cqw" ? 1.6 : 1), fit / (word * 0.86)).toFixed(2)}${unit}`;
}
