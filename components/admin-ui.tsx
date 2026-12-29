"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useFormStatus } from "react-dom";

/** A submit button that shows it heard the tap. */
export function Submit({ children, primary = true, pending = "Saving" }: { children: React.ReactNode; primary?: boolean; pending?: string }) {
  const s = useFormStatus();
  return (
    <button type="submit" className={`adm-btn${primary ? " adm-btn-primary" : ""}`} aria-disabled={s.pending}>
      {s.pending ? pending : children}
    </button>
  );
}

export function NavLink({ href, children, count }: { href: string; children: React.ReactNode; count?: number }) {
  const path = usePathname();
  const on = href === "/admin" ? path === "/admin" : path === href || path.startsWith(href + "/");
  return (
    <Link href={href} aria-current={on ? "page" : undefined}>
      <span>{children}</span>
      {count ? <span className="adm-count">{count}</span> : null}
    </Link>
  );
}

/** Phones: the nav slides in from the left and closes on any navigation. */
export function Frame({ nav, children, chat }: { nav: React.ReactNode; children: React.ReactNode; chat: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  return (
    <div className={`adm${open ? " adm-nav-open" : ""}`} onClick={(e) => open && !(e.target as HTMLElement).closest(".adm-nav") && !(e.target as HTMLElement).closest(".adm-menu-btn") && setOpen(false)}>
      <nav className="adm-nav" aria-label="Admin">
        {nav}
      </nav>
      <main className="adm-main" id="main">
        <button type="button" className="adm-btn adm-menu-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} style={{ marginBottom: "0.75rem" }}>
          Menu
        </button>
        {children}
      </main>
      {chat}
    </div>
  );
}
