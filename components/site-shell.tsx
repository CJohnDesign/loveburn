import { SiteNav } from "@/components/site-nav";
import { Footer } from "@/components/footer";
import { Show } from "@/components/show/show";
import { Analytics } from "@/components/analytics";

// The public site's frame: skip link, nav, main, footer. The admin has its own shell.
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Show />
      <SiteNav />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
