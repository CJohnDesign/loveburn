import Link from "@/components/link";
import ReactDOM from "react-dom";
import { Photo, photoSrcSet } from "@/components/photo";
import { Embed } from "@/components/embed";
import { Arrow, Star } from "@/components/mark";
import { Bulbs } from "@/components/show/bulbs";
import { OpeningCurtain, Velvet } from "@/components/show/curtain";
import { HomeShow } from "@/components/show/home-show";
import { PRIMARY } from "@/lib/site";
import { event, ticket } from "@/lib/facts";
import { LIVE, OG } from "@/lib/live";

export const metadata = LIVE ? { alternates: { canonical: "/" }, openGraph: { ...OG, url: "/" } } : {};

// Home, staged as a show: the curtain opens on their 2027 poster, the poster
// burns through to the fire spinner, tickets hang against velvet, take part
// crosses the stage as a parade, the movie, fireworks. Motion lives in
// components/show; this file reads in order without it. Dates, the rules and the numbers live on
// their own pages.

const ART_SIZES = "(max-aspect-ratio: 1/1) 180vw, 100vw";

const tiles = [
  { href: "/camps", label: "Camps", name: "costume-neon", alt: "A person in a gold jacket and a flower crown walking into a camp lit in neon." },
  { href: "/art", label: "Art", name: "jellyfish", alt: "A tall jellyfish sculpture made of hanging strands of colored light, with people standing under it." },
  { href: "/mutant-vehicles", label: "Mutant vehicles", name: "art-car-octopus", alt: "An art car built as a glowing octopus, at night." },
  { href: "/fire", label: "Fire", name: "fire-performer", alt: "A fire performer swinging a burning staff under purple and orange light." },
  { href: "/volunteer", label: "Volunteer", name: "volunteer-night", alt: "Five volunteers on a utility cart at night. One makes a heart with her hands." },
] as const;

const SHOWTIME = [..."Showtime!"];

export default function Home() {
  ReactDOM.preload("/img/hero-art-1122.avif", {
    as: "image",
    type: "image/avif",
    imageSrcSet: photoSrcSet("hero-art"),
    imageSizes: ART_SIZES,
    fetchPriority: "high",
  });

  return (
    <HomeShow>
      <OpeningCurtain />

      {/* 1 and 2. The bill burns away and the fire spinner is behind it */}
      <div className="act-open">
        <div className="act-stage">
          <section className="hero bill band-night" aria-labelledby="hero-title">
            <div className="hero-art">
              <picture>
                <source type="image/avif" srcSet={photoSrcSet("hero-art")} sizes={ART_SIZES} />
                <source type="image/webp" srcSet={photoSrcSet("hero-art", "webp")} sizes={ART_SIZES} />
                <img
                  src="/img/hero-art-1122.webp"
                  alt="The art from Love Burn's 2027 poster: a crowd around a glowing heart sculpture with wings, a fire spinner, and aerialists above."
                  width={1122}
                  height={596}
                  fetchPriority="high"
                  decoding="sync"
                />
              </picture>
            </div>
            <canvas className="bill-gl" aria-hidden="true" />
            <div className="bill-text">
              <div className="hero-top bill-tilt">
                <div className="hero-top-rest">
                  <img
                    className="hero-mark"
                    src="/img/mark-profile-256.webp"
                    srcSet="/img/mark-profile-256.webp 256w, /img/mark-profile-512.webp 512w"
                    sizes="(max-width: 768px) 64px, 104px"
                    width={900}
                    height={1080}
                    alt=""
                  />
                  <p className="hero-over">Love Burn {event.year}</p>
                </div>
                <h1 id="hero-title" className="hero-title">
                  <span className="sr">Showtime!</span>
                  {SHOWTIME.map((c, i) => {
                    const d = (i - (SHOWTIME.length - 1) / 2) / ((SHOWTIME.length - 1) / 2);
                    return (
                      <span className="gl" key={i} aria-hidden="true" style={{ "--d": d, "--dd": +(d * d).toFixed(3) } as React.CSSProperties}>
                        <span className="gl-arch">
                          <span className="gl-in" data-c={c}>
                            {c}
                          </span>
                        </span>
                      </span>
                    );
                  })}
                </h1>
                <p className="hero-line hero-top-rest">
                  <span>You are not the audience.</span> <span>You are part of the show.</span>
                </p>
              </div>
              <div className="hero-foot">
                <p className="hero-date">
                  <time dateTime={event.startISO}>February 11-14, 2027</time>
                </p>
                <p className="hero-place">
                  Virginia Key <Star /> Miami
                </p>
                <div className="hero-actions">
                  <Link href={PRIMARY.href} className="btn btn-primary btn-lg">
                    {PRIMARY.label}
                    <Arrow />
                  </Link>
                  <Link href="/theme" className="btn btn-ghost btn-lg">
                    The theme
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="what band-night" aria-labelledby="what-title">
            <div className="spin-photo">
              <Photo name="fire-spinner" alt="A fire spinner at night, the flames drawn into rings of light by a long exposure." sizes="(max-aspect-ratio: 4/5) 90vh, 110vw" />
            </div>
            <div className="spin-dim" />
            <div className="what-in center">
              <p className="script">This is not a festival.</p>
              <h2 id="what-title" className="what-big" data-own>
                <span className="slam">No vendors.</span> <span className="slam">No animals.</span> <span className="slam foil">No whiners.</span>
              </h2>
              <div className="what-end">
                <p className="lede">A mini city of art on the beach, built by the people who come.</p>
                <div className="hero-actions">
                  <Link href="/new-here" className="btn btn-ghost btn-lg">
                    New here? Start here
                    <Arrow />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* 3. Tickets */}
      <section className="tix band-ember" aria-labelledby="tix-title">
        <Velvet />
        <div className="wrap tix-grid">
          <div className="hang">
            <Link href="/theme" className="tix-poster" aria-label="The 2027 theme: SHOWTIME!">
              <Photo
                name="poster-showtime"
                alt="Love Burn's 2027 poster. SHOWTIME! You are not the audience. You are part of the show. February 11-14, 2027, Miami, Florida."
                sizes="(max-width: 960px) 64vw, 420px"
              />
            </Link>
          </div>
          <div className="sign">
            <Bulbs />
            <p className="script">Step into the show.</p>
            <h2 id="tix-title" className="sign-big" data-own>
              <span className="sign-lit">Tickets</span> <span className="sign-lit">on sale</span> <span className="sign-lit">now</span>
            </h2>
            <p className="lede">
              <span className="tix-price">{ticket.price}</span> plus fees and tax ({ticket.total} total). No tickets at the gate.
            </p>
            <div className="hero-actions">
              <Link href={PRIMARY.href} className="btn btn-primary btn-lg">
                {PRIMARY.label}
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Take part */}
      <section className="parade band-night" aria-labelledby="part-title">
        <div className="parade-stage">
          <div className="parade-track">
            <div className="parade-head">
              <p className="script">Nobody attends.</p>
              <h2 id="part-title" className="big foil">
                Everybody<br /> participates
              </h2>
            </div>
            <ul className="floats">
              {tiles.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="tile float">
                    <Photo name={t.name} alt={t.alt} sizes="(max-width: 768px) 90vw, 60vw" />
                    <span className="tile-in">
                      <span className="tile-label">{t.label}</span>
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. The after movie, the same one their home page plays */}
      <section className="section cinema band-night" aria-labelledby="movie-title">
        <div className="center wrap">
          <p className="script">A history of magic</p>
          <h2 id="movie-title" className="big">
            Love Burn 2025 after movie
          </h2>
        </div>
        <div className="screen">
          <Bulbs />
          <Embed
            src="https://www.youtube-nocookie.com/embed/M_yBYiPMBMg"
            title="Love Burn After Movie 2025"
            open="https://www.youtube.com/watch?v=M_yBYiPMBMg"
            ratio="16 / 9"
          />
        </div>
        <div className="hero-actions">
          <Link href="/media#videos" className="btn btn-outline btn-lg">
            Watch more videos
            <Arrow />
          </Link>
        </div>
      </section>

      {/* 6. The guide */}
      <section className="full sky band-night" aria-labelledby="guide-title">
        <Photo
          name="fireworks"
          alt="Fireworks over the bay at night. Two people in hats, one hat ringed with lights, watch from the shore."
          sizes="100vw"
        />
        <div className="wrap full-in center">
          <p className="script">Before you pack</p>
          <h2 id="guide-title" className="big foil">
            The survival guide
          </h2>
          <p className="lede">You are camping for the entire stay. Bring everything you need.</p>
          <div className="hero-actions">
            <Link href="/guide" className="btn btn-primary btn-lg">
              Read the guide
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </HomeShow>
  );
}
