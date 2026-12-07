// Applies db/migrations/*.sql in name order, once each. Applied files are recorded in
// schema_migrations, so a re-run only applies new files. Each file runs in its own transaction.
//   pnpm migrate            apply pending files
//   pnpm migrate --status   list applied and pending, change nothing
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { pool, sha256 } from "./_db.mjs";

const dir = join(import.meta.dirname, "..", "db", "migrations");
const statusOnly = process.argv.includes("--status");

await pool.query(`create table if not exists schema_migrations (
  filename text primary key,
  checksum text not null,
  applied_at timestamptz not null default now()
)`);

const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
const { rows } = await pool.query("select filename, checksum from schema_migrations");
const applied = new Map(rows.map((r) => [r.filename, r.checksum]));

let ran = 0;
for (const file of files) {
  const text = await readFile(join(dir, file), "utf8");
  const sum = sha256(text);
  if (applied.has(file)) {
    if (applied.get(file) !== sum) console.warn(`! ${file} changed after it was applied (not re-run)`);
    if (statusOnly) console.log(`  applied  ${file}`);
    continue;
  }
  if (statusOnly) {
    console.log(`  pending  ${file}`);
    continue;
  }
  const client = await pool.connect();
  try {
    await client.query("begin");
    await client.query(text);
    await client.query("insert into schema_migrations (filename, checksum) values ($1, $2)", [file, sum]);
    await client.query("commit");
    console.log(`✓ ${file}`);
    ran++;
  } catch (err) {
    await client.query("rollback");
    console.error(`✗ ${file}: ${err.message}`);
    process.exitCode = 1;
    break;
  } finally {
    client.release();
  }
}
if (!statusOnly) console.log(ran ? `Applied ${ran} migration(s).` : "Nothing to apply.");
await pool.end();
