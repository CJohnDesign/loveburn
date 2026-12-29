import Link from "@/components/link";
import { SiteShell } from "@/components/site-shell";

export default function NotFound() {
  return (
    <SiteShell>
    <section className="page-head band-night lost">
      <div className="wrap">
        <p className="stamp">404</p>
        <h1 className="h1">Lost in the sand.</h1>
        <p className="lede">That page is not here. The menu has everything that is.</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
        </div>
      </div>
    </section>
    </SiteShell>
  );
}
