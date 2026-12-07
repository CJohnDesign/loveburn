// Makes a one-time sign-in link for an existing user and prints it. This is how anyone signs in: the concept has
// no mail sender, so the link never leaves this terminal (or the server log, when asked for on the sign-in page).
//   node scripts/admin-link.mjs                          a link for the DEMO producer
//   node scripts/admin-link.mjs demo.art@loveburn.example
//   node scripts/admin-link.mjs --list                   who can sign in
//   APP_ORIGIN=http://localhost:3000 node scripts/admin-link.mjs
import { APP_ORIGIN, newToken, pool, sha256, tenant } from "./_db.mjs";

const t = await tenant();
const arg = process.argv[2];
if (arg === "--list") {
  const { rows } = await pool.query("select u.email, u.name, u.role, r.label from users u left join roles r on r.tenant_id = u.tenant_id and r.key = u.role_key where u.tenant_id = $1 order by u.id", [t.id]);
  for (const r of rows) console.log(`${r.email.padEnd(40)} ${r.role.padEnd(10)} ${r.label ?? ""}`);
} else {
  const email = arg || "demo.producer@loveburn.example";
  const { rows } = await pool.query("select id, name from users where tenant_id = $1 and lower(email) = lower($2)", [t.id, email]);
  if (!rows[0]) {
    console.error(`No user ${email}. Try --list.`);
    process.exitCode = 1;
  } else {
    const token = newToken();
    await pool.query("insert into login_tokens (token_hash, user_id, expires_at) values ($1, $2, now() + interval '30 minutes')", [sha256(token), rows[0].id]);
    console.log(`${APP_ORIGIN}/auth/link?t=${token}`);
  }
}
await pool.end();
