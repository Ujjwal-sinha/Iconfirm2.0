-- ============================================================
--  iConFIRM 2.0 — Seed Data
--
--  Run after the migration to seed baseline data.
--  supabase db seed   OR   psql -d $DATABASE_URL -f seed.sql
-- ============================================================


-- ── PaperCounter ────────────────────────────────────────────
--  Ensure the counter row exists (also done in migration, but safe to repeat)
INSERT INTO "PaperCounter" ("id", "value")
VALUES (1, 0)
ON CONFLICT ("id") DO NOTHING;


-- ── Admin User ──────────────────────────────────────────────
--  Prefer: npm run db:seed-admin  (hashes password safely)
--  Or upsert below after generating a bcrypt hash.
--
INSERT INTO "User" (
  "id", "email", "passwordHash", "name", "affiliation", "role", "createdAt", "updatedAt"
)
VALUES (
  'admin-riselab-00000001',
  'riselab@iitrpr.ac.in',
  '$2b$12$N4t5kq2KLPxgtK947DTiz.JrDKYLT8R4uEsvUZ8/EcY8gusGGXPPG',
  'RISE Lab Admin',
  'MME / RISE Lab, IIT Ropar',
  'ADMIN',
  NOW(),
  NOW()
)
ON CONFLICT ("email") DO UPDATE SET
  "passwordHash" = EXCLUDED."passwordHash",
  "role" = 'ADMIN',
  "name" = EXCLUDED."name",
  "updatedAt" = NOW();

-- ── Done ────────────────────────────────────────────────────
