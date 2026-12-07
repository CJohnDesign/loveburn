import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Frame, NavLink } from "@/components/admin-ui";
import { ChatPanel } from "@/components/chat-panel";
import { agentState } from "@/lib/yea/agent";
import { displayName, requireUser } from "@/lib/yea/auth";
import { can, visibleModules } from "@/lib/yea/can";
import { CHAT_COOKIE } from "@/lib/yea/cookies";
import { one } from "@/lib/yea/db";
import { NAV, ROLE_LABELS } from "@/lib/yea/modules";
import "../admin.css";

export const metadata = { title: { default: "Admin", template: "%s | Love Burn admin" } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  // Burners, artists and camp organizers have no admin. Their side is My burn.
  if (user.role === "customer" || user.role === "contractor") redirect("/my");
  const [seen, counts, jar, chatOk] = await Promise.all([
    visibleModules(user, NAV.flatMap((g) => g.items.map((i) => i.module))),
    one<{ leads: number; pipeline: number }>(
      `select (select count(*)::int from leads where stage = 'new' and deleted_at is null) as leads,
              (select count(*)::int from applications where stage = 'submitted' and deleted_at is null) as pipeline`,
    ),
    cookies(),
    can(user, "agents", "view"),
  ]);
  const agent = agentState();
  const badge: Record<string, number | undefined> = { leads: counts?.leads, pipeline: counts?.pipeline };

  return (
    <Frame
      chat={chatOk ? <ChatPanel on={agent.on} reason={agent.reason} startOpen={jar.get(CHAT_COOKIE)?.value === "1"} /> : null}
      nav={
        <>
          <div className="adm-brand">Love Burn</div>
          {NAV.map((g) => {
            const items = g.items.filter((i) => seen.includes(i.module));
            if (!items.length) return null;
            return (
              <div key={g.group ?? "pinned"}>
                {g.group && <h2>{g.group}</h2>}
                {items.map((i) => (
                  <NavLink key={i.href} href={i.href} count={badge[i.module]}>
                    {i.label}
                  </NavLink>
                ))}
              </div>
            );
          })}
          <details className="adm-me">
            <summary>
              <strong>{displayName(user)}</strong>
              <span>{user.role_label ?? ROLE_LABELS[user.role] ?? user.role}</span>
            </summary>
            <div className="adm-me-menu">
              <Link href="/">View the site</Link>
              <form method="post" action="/auth/logout">
                <button type="submit">Sign out</button>
              </form>
            </div>
          </details>
        </>
      }
    >
      <p className="adm-banner">Redesign concept. Every record here is demo data or a test submission. Nothing is sent to anyone.</p>
      {children}
    </Frame>
  );
}
