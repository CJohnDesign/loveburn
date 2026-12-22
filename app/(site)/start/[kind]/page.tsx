import Link from "@/components/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mark } from "@/components/mark";
import { IntakeForm } from "@/components/intake-form";
import { findKind, kinds } from "@/lib/intake";
import { LIVE } from "@/lib/live";

export const dynamicParams = false;
export function generateStaticParams() {
  return kinds.map((k) => ({ kind: k.slug }));
}

type Props = { params: Promise<{ kind: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const kind = findKind((await params).kind);
  return { title: kind?.title ?? "Not found", description: kind?.lede };
}

export default async function StartKind({ params }: Props) {
  const kind = findKind((await params).kind);
  // Phase 2 demo. Off the real site until the org chooses it.
  if (!kind || LIVE) notFound();
  return (
    <>
      <section className="page-head band-night">
        <div className="wrap">
          <Mark n="01">Get started</Mark>
          <h1 className="h1">{kind.title}</h1>
          <p className="lede">{kind.lede}</p>
        </div>
      </section>
      <section className="section band-paper">
        <div className="wrap start-form">
          <IntakeForm kind={kind} />
          <aside>
            <h2 className="h3" style={{ marginTop: 0 }}>What happens next</h2>
            <p className="muted">
              {kind.department ? `This lands with ${kind.department}.` : kind.slug === "contact" ? "This lands with the department for the topic you pick." : "This adds you to the list."} In this concept
              it shows up in the admin and stops there.
            </p>
            <p style={{ marginTop: "1.5rem" }}>
              <Link href="/start" className="link-arrow" style={{ marginTop: 0 }}>
                All forms
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
