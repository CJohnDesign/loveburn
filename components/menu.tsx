"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Group = { key: string; label: string; blurb: string; links: { path: string; title: string }[] };

// The full menu. A native <dialog> opened with showModal(): the browser
// traps focus, closes on Esc and returns focus to the button.
export function Menu({ groups, cta }: { groups: Group[]; cta: { label: string; href: string } }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Close when the route changes.
    if (ref.current?.open) ref.current.close();
  }, [pathname]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => setOpen(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const show = () => {
    ref.current?.showModal();
    setOpen(true);
  };

  return (
    <>
      <button type="button" className="menu-btn" aria-haspopup="dialog" aria-expanded={open} aria-controls="site-menu" onClick={show}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
        Menu
      </button>
      <dialog
        ref={ref}
        id="site-menu"
        className="menu band-night"
        aria-label="Site menu"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="menu-in">
          <div className="menu-top">
            <span className="stamp">Love Burn 2027 / menu</span>
            <button type="button" className="menu-close" onClick={() => ref.current?.close()}>
              Close
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </button>
          </div>
          <nav className="menu-groups" aria-label="All pages">
            {groups.map((g, i) => (
              <section key={g.key} className="menu-group">
                <h2>
                  <span className="mark-n">{String(i + 1).padStart(2, "0")}</span> {g.label}
                </h2>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.path}>
                      <Link href={l.path} aria-current={pathname === l.path ? "page" : undefined}>
                        {l.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </nav>
          <div className="menu-foot">
            <Link href={cta.href} className="btn btn-primary">
              {cta.label}
            </Link>
            <Link href="/new-here" className="btn btn-ghost">
              New here?
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
