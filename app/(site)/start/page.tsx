import Link from "@/components/link";
import type { Metadata } from "next";
import { Mark } from "@/components/mark";
import { notFound } from "next/navigation";
import { kinds } from "@/lib/intake";
import { LIVE } from "@/lib/live";

export const metadata: Metadata = { title: "Get started", description: "Volunteer, register a theme camp, apply for an art grant, get the newsletter or ask a question." };

export default function Start() {
  // Phase 2 demo. Off the real site until the org chooses it.
  if (LIVE) notFound();
  return (
    <>
      <section className="page-head band-night">
        <div className="wrap">
          <Mark n="01">Take part</Mark>
          <h1 className="h1">Get started</h1>
          <p className="lede">Five forms, one place. Each one lands with the department that handles it.</p>
        </div>
      </section>
      <section className="section band-paper">
        <div className="wrap">
          <div className="start-grid">
            {kinds.map((k) => (
              <Link key={k.slug} href={`/start/${k.slug}`} className="start-card">
                <strong>{k.title}</strong>
                <span>{k.lede}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
