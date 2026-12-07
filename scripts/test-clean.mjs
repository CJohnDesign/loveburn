// Removes what the e2e script and hand tests leave behind: any person whose email starts with zztest, and their
// runs, requests, applications and notes. Demo and real submissions are not touched.
//   node scripts/test-clean.mjs
import { pool } from "./_db.mjs";

const { rows } = await pool.query("select id from people where email ilike 'zztest%'");
const ids = rows.map((r) => r.id);
if (ids.length) {
  await pool.query("delete from notes where (subject_kind = 'lead' and subject_id in (select id from leads where person_id = any($1))) or (subject_kind = 'application' and subject_id in (select id from applications where person_id = any($1))) or (subject_kind = 'person' and subject_id = any($1))", [ids]);
  await pool.query("delete from leads where person_id = any($1)", [ids]);
  await pool.query("delete from applications where person_id = any($1)", [ids]);
  await pool.query("delete from consents where person_id = any($1)", [ids]);
  await pool.query("delete from intake_runs where person_id = any($1)", [ids]);
  await pool.query("delete from people where id = any($1)", [ids]);
}
console.log(`Removed ${ids.length} test people and their records.`);
await pool.end();
