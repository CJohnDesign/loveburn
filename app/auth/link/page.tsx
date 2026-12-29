import "../../admin/admin.css";

export const metadata = { title: "Sign in" };

// A link opened by a mail scanner or a preview must not spend itself, so signing in takes one press.
export default async function LinkPage({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  return (
    <main className="adm-gate">
      <form className="adm-gate-card" method="post" action="/auth/consume">
        <p className="adm-brand">Love Burn admin</p>
        <h1>Finish signing in</h1>
        <p>This link works once.</p>
        <input type="hidden" name="t" value={t ?? ""} />
        <button className="adm-btn adm-btn-primary" type="submit" data-test="consume">
          Sign in
        </button>
      </form>
    </main>
  );
}
