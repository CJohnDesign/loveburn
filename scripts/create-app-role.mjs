// Gives loveburn_app (migration 0001) a login and prints its connection string once. Run as the owner.
// The deployed app uses that string as DATABASE_URL. Migrations and scripts keep using the owner login.
import { randomBytes } from "node:crypto";
import { pool } from "./_db.mjs";

const password = randomBytes(24).toString("base64url");
await pool.query(`alter role loveburn_app with login password '${password}'`);
const url = new URL(process.env.OWNER_DATABASE_URL);
url.username = "loveburn_app";
url.password = password;
console.log(url.toString());
await pool.end();
