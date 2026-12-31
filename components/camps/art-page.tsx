import Link from "@/components/link";
import { Arrow, Flourish } from "@/components/mark";
import { CampPic, nameSize } from "@/components/camps/face";
import { Words } from "@/components/camps/words";
import { art, artLine, artYear } from "@/lib/art";
import type { Art } from "@/lib/camp-types";
import { findCamp } from "@/lib/camps";
import { PRIMARY } from "@/lib/site";

// One piece of art: its photo and title as the head, the artist's own words,
// its pictures, the camp it stands with, and the next pieces on the wall.
export function ArtPage({ a }: { a: Art }) {
  const hero = a.photos[0];
  const rest = a.photos.slice(1);
  const at = art.findIndex((x) => x.slug === a.slug);
  const near = [...new Set([at - 1, at + 1, at + 2].map((i) => art[(i + art.length) % art.length]))].filter((x) => x.slug !== a.slug);
  const homes = a.camps.map(findCamp).filter((c) => !!c);

  return (
    <article>
      <section className={`page-head camp-head band-night${hero ? " has-img" : " is-plain"}`}>
        {hero && (
          <picture>
            <CampPic dir="art" i={hero} alt={`${a.name}.`} sizes="100vw" eager />
          </picture>
        )}
        <div className="wrap">
          {!hero && a.logo && <CampPic dir="art" i={a.logo} alt={`${a.name}.`} sizes="350px" eager className={`camp-logo${a.logo.clear ? " is-clear" : ""}`} />}
          <p className="mark">Art at Love Burn</p>
          <h1 className="h1" style={{ fontSize: `min(${nameSize(a.name, 9.5, 88, "vw")}, 8rem)` }}>
            {a.name}
          </h1>
          <Flourish />
          <p className="lede">
            <span className={`chip ${a.gone ? "chip-next" : "chip-open"}`}>{a.gone ? "Past art" : `Coming in ${artYear}`}</span>
            {a.artist && <>By {a.artist}</>}
          </p>
          {a.links.length > 0 && (
            <div className="hero-actions">
              {a.links.map((l) => (
                <a key={l.href} href={l.href} rel="noopener nofollow ugc" className="btn btn-outline btn-lg ext">
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section band-paper camp-about" aria-label={`About ${a.name}`}>
        <div className="wrap">
          <Words text={artLine(a)} />
          {homes.length > 0 && (
            <p className="art-home">
              Find it with{" "}
              {homes.map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && " and "}
                  <Link href={`/camps/${c.slug}`}>{c.name}</Link>
                </span>
              ))}
              .
            </p>
          )}
        </div>
      </section>

      {rest.length > 0 && (
        <section className="section band-night" aria-label={`Pictures of ${a.name}`}>
          <div className="wrap">
            <div className={`camp-photos n${rest.length}`}>
              {rest.map((p, i) => (
                <figure key={p.file}>
                  <CampPic dir="art" i={p} alt={`${a.name}, picture ${i + 2}.`} sizes="(max-width: 640px) 92vw, 34rem" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section band-night after" aria-label="Where to go next">
        <div className="wrap after-grid">
          <div>
            <h2 className="stamp after-h">More art</h2>
            <ul className="next-list">
              {near.map((n) => (
                <li key={n.slug}>
                  <Link href={`/art/${n.slug}`}>
                    <span>{n.name}</span> <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="camp-end">
            <Link href="/art" className="btn btn-solid btn-lg">
              All the art
            </Link>
            <Link href={PRIMARY.href} className="btn btn-outline btn-lg">
              {PRIMARY.label}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
