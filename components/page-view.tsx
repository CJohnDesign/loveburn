import Link from "@/components/link";
import type { PageDoc, Section, Img } from "@/lib/content";
import type { Page } from "@/lib/site";
import { groups, pagesIn, OFFICIAL_SITE } from "@/lib/site";
import { LIVE } from "@/lib/live";
import { Arrow, Flourish } from "@/components/mark";
import { Photo } from "@/components/photo";
import images from "@/lib/images.json";
import { CampDirectory } from "@/components/camps/directory";
import { CrewWall } from "@/components/camps/crew";
import { Lineup } from "@/components/camps/lineup";
import { camps } from "@/lib/camps";
import { art } from "@/lib/art";
import crewData from "@/lib/crew.json";
import type { Crew } from "@/lib/camp-types";
import { Blocks, ChipTag, rich, A } from "@/components/blocks";

// Research files live in the private repo. A visitor cannot open them, so they are named, not linked.
const PRIVATE_REPO = "https://github.com/CJohnDesign/loveburn";

// The photo behind a page title when the page does not name one.
const GROUP_HERO: Record<string, Img> = {
  burn: { name: "fire-performer", alt: "A fire performer swinging a burning staff under purple and orange light." },
  tickets: { name: "dome-fire-line", alt: "A DJ under a geodesic dome with a line of flames burning along the front of the booth." },
  part: { name: "costume-neon", alt: "A person in a gold jacket and a flower crown walking into a camp lit in neon." },
  guide: { name: "fireworks", alt: "Fireworks over the bay at night, seen past two people in hats on the shore." },
  about: { name: "jellyfish", alt: "A tall jellyfish sculpture made of hanging strands of colored light." },
};

// Opens a folded section when the address points at it or inside it.
const openFold = `(function(){function o(){var h=location.hash.slice(1);if(!h)return;var e=document.getElementById(h);if(!e)return;var d=e.closest("details");if(d&&!d.open){d.open=true;e.scrollIntoView()}}o();addEventListener("hashchange",o)})()`;

// Camps with photos lead the wall, then logos, then names. A to Z inside each.
const rank = (c: (typeof camps)[number]) => (c.photos.length ? 0 : c.logo ? 1 : 2);
const wall = [...camps]
  .sort((a, b) => rank(a) - rank(b))
  .map((c) => ({
    slug: c.slug, name: c.name, from: c.from, regions: c.regions, logo: c.logo, photos: c.photos.slice(0, 1),
    find: `${c.name} ${c.slug.replace(/-/g, "")} ${c.from} ${c.regions.join(" ")}`.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase(),
  }));
const artWall = [...art]
  .sort((a, b) => Number(!a.photos.length) - Number(!b.photos.length))
  .map((a) => ({
    slug: a.slug, name: a.name, from: a.artist, regions: [], logo: a.photos.length ? null : a.logo, photos: a.photos.slice(0, 1),
    find: `${a.name} ${a.artist} ${a.camps.join(" ").replace(/-/g, " ")}`.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase(),
  }));
const regions = [...new Set(camps.flatMap((c) => c.regions))]
  .map((name) => ({ name, n: camps.filter((c) => c.regions.includes(name)).length }))
  .sort((a, b) => b.n - a.n);

// Renders one page from its content file: a big word over a photo, the
// essentials as large short lines, one or two open sections, and the long
// detail folded behind its titles.
export function PageView({ page, doc }: { page: Page; doc: PageDoc }) {
  const group = groups.find((g) => g.key === page.group)!;
  const siblings = pagesIn(page.group).filter((p) => p.path !== page.path);
  const hero = doc.hero ?? GROUP_HERO[page.group];
  const openCount = doc.grammar === "editorial" ? 1 : 2;
  const isFolded = (s: Section, i: number) => s.fold ?? (!s.poster && i >= openCount);
  const open = doc.sections.filter((s, i) => !isFolded(s, i));
  const folded = doc.sections.filter((s, i) => isFolded(s, i));
  // The details band alternates after the gallery band, when there is one.
  const bandsBefore = open.length + (doc.gallery ? 1 : 0);

  return (
    <>
      <section className={`page-head has-img band-night${doc.wall ? " is-short" : ""}`}>
        <Photo name={hero.name} alt={hero.alt} sizes="100vw" priority />
        <div className="wrap">
          {group.label !== page.title && <p className="mark">{group.label}</p>}
          <h1 className="h1">{page.title}</h1>
          <Flourish />
          <p className="lede">
            {doc.chip && <ChipTag chip={doc.chip} />}
            {rich(doc.lede)}
          </p>
          {doc.cta && (
            <div className="hero-actions">
              <A href={doc.cta.href} className={`btn btn-${doc.cta.kind ?? "primary"} btn-lg`}>
                {doc.cta.label}
              </A>
            </div>
          )}
        </div>
      </section>

      {doc.wall && (
        <section className="section band-night camps-band" id="directory" aria-labelledby="directory-t">
          <div className="wrap">
            <div className="band-head">
              <h2 className="sr" id="directory-t">
                {doc.wall.title}
              </h2>
              {doc.wall.line && <p className="lede">{rich(doc.wall.line)}</p>}
            </div>
            {doc.wall.of === "camps" && <CampDirectory cards={wall} regions={regions} />}
            {doc.wall.of === "art" && <CampDirectory cards={artWall} regions={[]} dir="art" many="art projects" hint="Find art or an artist" none="No art matches that. Try one word of its name." />}
            {doc.wall.of === "crew" && <CrewWall crew={crewData.crew as Crew[]} />}
            {doc.wall.of === "events" && <Lineup />}
          </div>
        </section>
      )}

      {(doc.essentials || doc.headFacts) && (
        <section className="essentials-band band-paper" aria-label="The essentials">
          <div className="wrap">
            {doc.essentials && (
              <ul className="essentials">
                {doc.essentials.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            )}
            {doc.headFacts && (
              <dl className="head-facts">
                {doc.headFacts.map((f) => (
                  <div key={f.k}>
                    <dt className="fact-k">{f.k}</dt>
                    <dd className={f.v.includes("@") ? "fact-v fact-v-long" : "fact-v"}>{f.v}</dd>
                    {f.note && <dd className="fact-sub">{f.note}</dd>}
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}

      {open.map((s, i) => (
        <section
          className={`section band-${s.band === "ember" ? "ember bulbs" : i % 2 ? "paper" : "night"} band-section${s.poster ? " poster" : ""}${s.image ? " has-img" : ""}${i % 2 ? " flip" : ""}`}
          id={s.id}
          key={s.id}
          aria-labelledby={`${s.id}-t`}
        >
          <div className="wrap band-in">
            {s.image && (
              <figure className="band-img">
                <Photo name={s.image.name} alt={s.image.alt} sizes="(max-width: 1024px) 92vw, 38vw" />
              </figure>
            )}
            <div>
              <div className="band-head">
                {s.kicker && <p className="mark">{s.kicker}</p>}
                <h2 className={s.poster ? "poster-title" : "h2"} id={`${s.id}-t`}>
                  {s.title}
                </h2>
                <Flourish />
              </div>
              <div className="band-body">
                <Blocks blocks={s.blocks} />
              </div>
            </div>
          </div>
        </section>
      ))}

      {doc.gallery && (
        <section className={`section band-${open.length % 2 ? "paper" : "night"} gallery-band`} aria-labelledby="gallery-band-t">
          <div className="wrap">
            <div className="band-head">
              {doc.gallery.kicker && <p className="mark">{doc.gallery.kicker}</p>}
              <h2 className="h2" id="gallery-band-t">
                {doc.gallery.title}
              </h2>
              <Flourish />
            </div>
            <div className="gallery">
              {doc.gallery.items.map((g) => {
                const m = images[g.name];
                const pic = <Photo name={g.name} alt={g.alt} sizes={g.wide ? "(max-width: 1024px) 92vw, 70rem" : "(max-width: 640px) 92vw, 34rem"} />;
                return (
                  <figure key={g.name} className={g.wide ? "wide" : undefined}>
                    {g.full ? (
                      <a href={`/img/${g.name}-${m.widths[m.widths.length - 1]}.webp`} aria-label={`Open full size: ${g.caption}`}>
                        {pic}
                      </a>
                    ) : (
                      pic
                    )}
                    <figcaption className="strip-note">{g.caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <div className="orn-hearts" aria-hidden="true" />

      {folded.length > 0 && (
        <section className={`section band-${bandsBefore % 2 ? "paper" : "night"}`} aria-labelledby="details-t">
          <div className="wrap">
            <div className="folds">
              <div className="folds-head">
                <p className="mark">All of it</p>
                <h2 className="h2" id="details-t">
                  The details
                </h2>
                <Flourish />
              </div>
              {folded.map((s) => (
                <details className="fold" id={s.id} key={s.id}>
                  <summary>{s.title}</summary>
                  <div className="fold-body">
                    <Blocks blocks={s.blocks} />
                  </div>
                </details>
              ))}
            </div>
          </div>
          <script dangerouslySetInnerHTML={{ __html: openFold }} />
        </section>
      )}

      <section className="section band-night after" aria-label="Where to go next">
        <div className="wrap after-grid">
          <div>
            {doc.next && doc.next.length > 0 && (
              <>
                <h2 className="stamp after-h">Next</h2>
                <ul className="next-list">
                  {doc.next.map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>
                        <span>{l.label}</span> <Arrow />
                      </A>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {!LIVE && (
            <details className="sources">
              <summary className="stamp">Where this comes from</summary>
              <p>
                Read on December 7, 2026 from the pages below. This is a concept, so if anything differs,{" "}
                <a href={OFFICIAL_SITE} rel="noopener" className="ext">
                  the official site
                </a>{" "}
                is right.
              </p>
              <ul>
                {doc.sources.map((s) => (
                  <li key={s.url}>
                    {s.url.startsWith(PRIVATE_REPO) ? (
                      <span>{s.label} (in the project files, not public)</span>
                    ) : (
                      <a href={s.url} rel="noopener" className="ext">
                        {s.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </details>
            )}
          </div>
          <nav className="planned-side" aria-label={`More in ${group.label}`}>
            <h2 className="stamp">More in {group.label}</h2>
            <ul>
              {siblings.map((s) => (
                <li key={s.path}>
                  <Link href={s.path}>
                    {s.title} <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
