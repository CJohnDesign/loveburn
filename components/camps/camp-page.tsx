import Link from "@/components/link";
import { Arrow, Flourish } from "@/components/mark";
import { CampPic, nameSize } from "@/components/camps/face";
import { Words } from "@/components/camps/words";
import { camps, campLine, campYear, type Camp } from "@/lib/camps";
import { PRIMARY } from "@/lib/site";

// One theme camp: its photo and name as the head, where it is from and its
// links, its pictures, its art, and the camps beside it on the wall.
export function CampPage({ c }: { c: Camp }) {
  const hero = c.photos[0];
  const rest = c.photos.slice(1);
  const at = camps.findIndex((x) => x.slug === c.slug);
  const near = [...new Set([at - 1, at + 1, at + 2].map((i) => camps[(i + camps.length) % camps.length]))].filter((x) => x.slug !== c.slug);
  const status = c.gone ? "Past camp" : c.approved ? `Love Burn ${campYear}` : `Applied for ${campYear}`;

  return (
    <article>
      <section className={`page-head camp-head band-night${hero ? " has-img" : " is-plain"}`}>
        {hero && (
          <picture>
            <CampPic i={hero} alt={`A photo from ${c.name}.`} sizes="100vw" eager />
          </picture>
        )}
        <div className="wrap">
          {c.logo && <CampPic i={c.logo} alt={`${c.name} logo.`} sizes="180px" eager className={`camp-logo${c.logo.clear ? " is-clear" : ""}`} />}
          <p className="mark">Theme camp</p>
          <h1 className="h1" style={{ fontSize: `min(${nameSize(c.name, 9.5, 88, "vw")}, 8rem)` }}>
            {c.name}
          </h1>
          <Flourish />
          <p className="lede">
            <span className={`chip ${c.approved ? "chip-open" : "chip-next"}`}>{status}</span>
            {c.from && <>From {c.from}</>}
          </p>
          {c.links.length > 0 && (
            <div className="hero-actions">
              {c.links.map((l) => (
                <a key={l.href} href={l.href} rel="noopener nofollow ugc" className="btn btn-outline btn-lg ext">
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section band-paper camp-about" aria-label={`About ${c.name}`}>
        <div className="wrap">
          <Words text={c.about || campLine(c)} />
          {!c.approved && !c.gone && <p className="muted">Placement is still reviewing camps for {campYear}. Being listed here does not mean a camp has been placed.</p>}
        </div>
      </section>

      {rest.length > 0 && (
        <section className="section band-night" aria-labelledby="camp-photos">
          <div className="wrap">
            <div className="band-head">
              <h2 className="h2" id="camp-photos">
                Inside the camp
              </h2>
              <Flourish />
            </div>
            <div className={`camp-photos n${rest.length}`}>
              {rest.map((p, i) => (
                <figure key={p.file}>
                  <CampPic i={p} alt={`${c.name}, photo ${i + 2}.`} sizes="(max-width: 640px) 92vw, 34rem" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.art.length > 0 && (
        <section className="section band-paper" aria-labelledby="camp-art">
          <div className="wrap">
            <div className="band-head">
              <h2 className="h2" id="camp-art">
                Art with this camp
              </h2>
              <Flourish />
            </div>
            <ul className="camp-art">
              {c.art.map((a) => (
                <li key={a.slug}>
                  <Link href={`/art/${a.slug}`}>
                  {a.image ? <CampPic dir="art" i={a.image} alt={`${a.title}, art by ${a.artist}.`} sizes="(max-width: 640px) 92vw, 24rem" /> : null}
                  <h3>{a.title}</h3>
                  {a.artist && <p>{a.artist}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section band-night after" aria-label="Where to go next">
        <div className="wrap after-grid">
          <div>
            <h2 className="stamp after-h">More camps</h2>
            <ul className="next-list">
              {near.map((n) => (
                <li key={n.slug}>
                  <Link href={`/camps/${n.slug}`}>
                    <span>{n.name}</span> <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="camp-end">
            <Link href="/camps" className="btn btn-solid btn-lg">
              All theme camps
            </Link>
            <Link href={PRIMARY.href} className="btn btn-outline btn-lg">
              {PRIMARY.label}
            </Link>
            <p className="muted">
              Is this your camp? Change your photos, links or name with the <Link href="/camps/organize">camp updates form</Link>.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
