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
--  Seed a default admin account.
--  ⚠️  CHANGE THE PASSWORD HASH before going live.
--
--  To generate a bcrypt hash for a new password, run:
--    node -e "const b=require('bcryptjs'); b.hash('YourStrongPassword123', 12).then(console.log)"
--
--  The hash below is for password: "admin@iConfirm2027!" (bcrypt cost 12)
--  Replace it with your own hash before running in production!
--
INSERT INTO "User" (
  "id", "email", "passwordHash", "name", "role", "createdAt", "updatedAt"
)
VALUES (
  'admin-seed-00000001',
  'admin@iconfirm.iitrpr.ac.in',
  '$2a$12$REPLACE_THIS_WITH_REAL_BCRYPT_HASH_OF_YOUR_ADMIN_PASSWORD',
  'iConFIRM Admin',
  'ADMIN',
  NOW(),
  NOW()
)
ON CONFLICT ("id") DO NOTHING;

-- ── Done ────────────────────────────────────────────────────
