import Link from "@/components/link";
import ReactDOM from "react-dom";
import { Photo, photoSrcSet } from "@/components/photo";
import { Embed } from "@/components/embed";
import { Arrow, Flourish, Star } from "@/components/mark";
import { PRIMARY } from "@/lib/site";
import { event, ticket } from "@/lib/facts";
import { LIVE, OG } from "@/lib/live";

export const metadata = LIVE ? { alternates: { canonical: "/" }, openGraph: { ...OG, url: "/" } } : {};

// Home. Six bands, each one image or one big line, one short sentence, one action:
// the bill (their 2027 poster, lettering as real text) > what it is > tickets >
// take part > the guide > footer. Dates, the rules and the numbers live on
// their own pages.

const ART_SIZES = "(max-aspect-ratio: 1/1) 180vw, 100vw";

const tiles = [
  {
    href: "/camps",
    label: "Camps",
    name: "costume-neon",
    alt: "A person in a gold jacket and a flower crown walking into a camp lit in neon.",
  },
  {
    href: "/art",
    label: "Art",
    name: "jellyfish",
    alt: "A tall jellyfish sculpture made of hanging strands of colored light, with people standing under it.",
  },
  {
    href: "/volunteer",
    label: "Volunteer",
    name: "volunteer-night",
    alt: "Five volunteers on a utility cart at night. One makes a heart with her hands.",
  },
] as const;

export default function Home() {
  ReactDOM.preload("/img/hero-art-1122.avif", {
    as: "image",
    type: "image/avif",
    imageSrcSet: photoSrcSet("hero-art"),
    imageSizes: ART_SIZES,
    fetchPriority: "high",
  });

  return (
    <>
      {/* 1. The bill */}
      <section className="hero band-night" aria-labelledby="hero-title">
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
        <div className="hero-top">
          <img
            className="hero-mark"
            src="/img/mark-profile-256.webp"
            srcSet="/img/mark-profile-256.webp 256w, /img/mark-profile-512.webp 512w"
            sizes="(max-width: 768px) 64px, 104px"
            width={900}
            height={1080}
            alt=""
          />
          <p className="hero-over">
            Love Burn {event.year}
          </p>
          <h1 id="hero-title" className="hero-title">
            Showtime!
          </h1>
          <p className="hero-line">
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
          <p className="hero-credit">Art: Love Burn, 2027 SHOWTIME! poster</p>
        </div>
      </section>

      {/* 2. What it is */}
      <section className="what split-img band-night" aria-labelledby="what-title">
        <figure>
          <Photo
            name="fire-spinner"
            alt="A fire spinner at night, the flames drawn into rings of light by a long exposure."
            sizes="(max-width: 960px) 100vw, 50vw"
          />
        </figure>
        <div className="split-copy center">
          <p className="script">This is not a festival.</p>
          <h2 id="what-title" className="big">
            <span>No vendors.</span> <span>No animals.</span> <span className="foil">No whiners.</span>
          </h2>
          <Flourish />
          <p className="lede">A mini city of art on the beach, built by the people who come.</p>
          <div className="hero-actions">
            <Link href="/new-here" className="btn btn-ghost btn-lg">
              New here? Start here
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Tickets */}
      <section className="section tix band-ember bulbs" aria-labelledby="tix-title">
        <div className="wrap tix-grid">
          <Link href="/theme" className="tix-poster" aria-label="The 2027 theme: SHOWTIME!">
            <Photo
              name="poster-showtime"
              alt="Love Burn's 2027 poster. SHOWTIME! You are not the audience. You are part of the show. February 11-14, 2027, Miami, Florida."
              sizes="(max-width: 960px) 64vw, 384px"
            />
          </Link>
          <div>
            <p className="script">Step into the show.</p>
            <h2 id="tix-title" className="big">
              Tickets on sale now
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
      <section className="section band-night" aria-labelledby="part-title">
        <div className="wrap">
          <div className="center">
            <p className="script">Nobody attends.</p>
            <h2 id="part-title" className="big foil">
              Everybody participates
            </h2>
          </div>
          <ul className="tiles">
            {tiles.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="tile">
                  <Photo name={t.name} alt={t.alt} sizes="(max-width: 768px) 92vw, 30vw" />
                  <span className="tile-in">
                    <span className="tile-label">{t.label}</span>
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. The after movie, the same one their home page plays */}
      <section className="section band-paper" aria-labelledby="movie-title">
        <div className="wrap">
          <div className="center">
            <p className="script">A history of magic</p>
            <h2 id="movie-title" className="big">
              Love Burn 2025 after movie
            </h2>
          </div>
          <div className="home-movie">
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
        </div>
      </section>

      {/* 6. The guide */}
      <section className="full band-night" aria-labelledby="guide-title">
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
            <Link href="/guide" className="btn btn-ghost btn-lg">
              Read the guide
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
