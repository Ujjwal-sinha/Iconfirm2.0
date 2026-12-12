/**
 * Seed / upsert the iConFIRM admin user into Supabase.
 * Usage: node --env-file=.env scripts/seed-admin.mjs
 */
import bcrypt from "bcryptjs";
import pg from "pg";

const email = process.env.ADMIN_EMAIL ?? "riselab@iitrpr.ac.in";
const password = process.env.ADMIN_PASSWORD;
const name = process.env.ADMIN_NAME ?? "RISE Lab Admin";
const databaseUrl = process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("Missing DATABASE_URL / DIRECT_URL");
  process.exit(1);
}
if (!password) {
  console.error("Set ADMIN_PASSWORD in .env before seeding.");
  process.exit(1);
}

const id = "admin-riselab-00000001";
const passwordHash = await bcrypt.hash(password, 12);

const client = new pg.Client({
  connectionString: databaseUrl,
  ssl: { rejectUnauthorized: false },
});

await client.connect();

try {
  await client.query(
    `INSERT INTO "User" (
      "id", "email", "passwordHash", "name", "affiliation", "role", "createdAt", "updatedAt"
    ) VALUES ($1, $2, $3, $4, $5, 'ADMIN', NOW(), NOW())
    ON CONFLICT ("email") DO UPDATE SET
      "passwordHash" = EXCLUDED."passwordHash",
      "name" = EXCLUDED."name",
      "role" = 'ADMIN',
      "updatedAt" = NOW()`,
    [id, email, passwordHash, name, "MME / RISE Lab, IIT Ropar"]
  );

  console.log(`Admin ready: ${email} (role=ADMIN)`);
} finally {
  await client.end();
}
