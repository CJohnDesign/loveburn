import Link from "next/link";
import "../admin.css";

export const metadata = { title: "No access" };

export default async function NoAccess({ searchParams }: { searchParams: Promise<{ module?: string }> }) {
  const { module } = await searchParams;
  return (
    <main className="adm-gate">
      <div className="adm-gate-card">
        <p className="adm-brand">Love Burn admin</p>
        <h1>Your role does not include this</h1>
        <p>{module ? `Your role has no access to ${module.replace(/[^a-z_]/g, "")}.` : "Your role has no access to that page."} A producer can change it on Team.</p>
        <Link className="adm-btn" href="/admin">
          Back to home
        </Link>
      </div>
    </main>
  );
}
