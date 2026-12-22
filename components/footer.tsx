import Link from "@/components/link";
import { groups, pagesIn, CONCEPT_LINE, OFFICIAL_SITE } from "@/lib/site";
import { event } from "@/lib/facts";
import { LIVE } from "@/lib/live";

export function Footer() {
  return (
    <footer className="footer band-night">
      <div className="flame-line" aria-hidden="true" />
      <div className="wrap">
        <div className="footer-top">
          <img
            className="footer-wordmark"
            src="/img/wordmark-flame-960.webp"
            srcSet="/img/wordmark-flame-480.webp 480w, /img/wordmark-flame-960.webp 960w"
            sizes="(max-width: 700px) 78vw, 480px"
            width={960}
            height={224}
            alt="Love Burn"
            loading="lazy"
          />
          <p className="script">Welcome home.</p>
          <p className="footer-consent">
            <strong>Ask first, always.</strong> A hug, a photo, a costume, a climb on the art.{" "}
            <Link href="/consent">Consent and conduct</Link>
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          {groups.map((g) => (
            <div key={g.key}>
              <h2 className="stamp">{g.label}</h2>
              <ul>
                {pagesIn(g.key).map((p) => (
                  <li key={p.path}>
                    <Link href={p.path}>{p.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer-base">
          {!LIVE && (
            <p className="concept">
              <strong>{CONCEPT_LINE}</strong> The official Love Burn site is{" "}
              <a href={OFFICIAL_SITE} rel="noopener">
                theloveburn.com
              </a>
              . Facts here were read from it on December 7, 2026 and may have changed.
            </p>
          )}
          <p>{event.status} Inspired by the 10 Principles.</p>
          <p>
            Questions? Email <a href="mailto:tickets@theloveburn.com">tickets@theloveburn.com</a>.{" "}
            <a href="mailto:volunteers@theloveburn.com">Contact</a> <Link href="/media#videos">Archive</Link>
          </p>
          <p>
            &copy; 2014-2026 Love Burn. Love Burn is a registered trademark of The Love Burn, Inc.
            {!LIVE && " The logo and photos belong to Love Burn and the photographers, and are shown here for this concept only. Photographer credits are pending."}
          </p>
        </div>
      </div>
    </footer>
  );
}
