-- ============================================================
--  iConFIRM 2.0 — Initial Schema Migration
--  Generated from Prisma 8 contract (src/prisma/contract.prisma)
--
--  Run this ONCE on a fresh Supabase / PostgreSQL 15+ database.
--  supabase db push   OR   psql -d $DATABASE_URL -f this_file.sql
-- ============================================================


-- ────────────────────────────────────────────────────────────
--  0.  Extensions (Supabase already enables these by default)
-- ────────────────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "pgcrypto";   -- gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";  -- uuid_generate_v4() (fallback)


-- ────────────────────────────────────────────────────────────
--  1.  Shared trigger: auto-update "updatedAt" on every UPDATE
-- ────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW."updatedAt" = NOW();
  RETURN NEW;
END;
$$;


-- ────────────────────────────────────────────────────────────
--  2.  ENUM value-sets  (stored as TEXT + CHECK in Prisma 8)
--
--      Prisma 8 uses CHECK constraints rather than PostgreSQL
--      native ENUMs so they are easier to extend later.
-- ────────────────────────────────────────────────────────────

-- Role values used in "User"."role"
-- CHECK is added inline on the column below.

-- PaperStatus values used in "Paper"."status"
-- CHECK is added inline on the column below.


-- ────────────────────────────────────────────────────────────
--  3.  Tables (in dependency order)
-- ────────────────────────────────────────────────────────────

-- ── 3a. User ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS "User" (
  "id"           TEXT         NOT NULL,
  "email"        TEXT         NOT NULL,
  "passwordHash" TEXT         NOT NULL,
  "name"         TEXT         NOT NULL,
  "phone"        TEXT,
  "affiliation"  TEXT,
  "role"         TEXT         NOT NULL DEFAULT 'AUTHOR'
                   CONSTRAINT "User_role_check"
                   CHECK ("role" IN ('AUTHOR', 'REVIEWER', 'ADMIN', 'SUBADMIN')),
  "createdAt"    TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),
  "updatedAt"    TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),

  CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key"
  ON "User" ("email");

CREATE TRIGGER "User_updated_at"
  BEFORE UPDATE ON "User"
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- ── 3b. Participant ─────────────────────────────────────────
--  One row per User. conferenceId = ICONFIRM-2027-XXXXXX (immutable).
CREATE TABLE IF NOT EXISTS "Participant" (
  "id"           TEXT         NOT NULL,
  "conferenceId" TEXT         NOT NULL,
  "userId"       TEXT         NOT NULL,
  "createdAt"    TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),
  "updatedAt"    TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),

  CONSTRAINT "Participant_pkey"           PRIMARY KEY ("id"),
  CONSTRAINT "Participant_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User" ("id")
    ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS "Participant_conferenceId_key"
  ON "Participant" ("conferenceId");

CREATE UNIQUE INDEX IF NOT EXISTS "Participant_userId_key"
  ON "Participant" ("userId");

CREATE TRIGGER "Participant_updated_at"
  BEFORE UPDATE ON "Participant"
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- ── 3c. PaperCounter ────────────────────────────────────────
--  Single-row table used to generate sequential Paper IDs atomically.
CREATE TABLE IF NOT EXISTS "PaperCounter" (
  "id"    INTEGER NOT NULL DEFAULT 1,
  "value" INTEGER NOT NULL DEFAULT 0,

  CONSTRAINT "PaperCounter_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "PaperCounter_single_row"
    CHECK ("id" = 1)   -- enforce exactly one row
);

-- Seed the counter row (safe to run multiple times)
INSERT INTO "PaperCounter" ("id", "value")
VALUES (1, 0)
ON CONFLICT ("id") DO NOTHING;


-- ── 3d. Paper ───────────────────────────────────────────────
--  One row per abstract submission. paperId = PAPER-2027-00001 (immutable).
CREATE TABLE IF NOT EXISTS "Paper" (
  "id"            TEXT         NOT NULL,
  "paperId"       TEXT         NOT NULL,
  "participantId" TEXT         NOT NULL,
  "title"         TEXT         NOT NULL,
  "abstractText"  TEXT         NOT NULL,
  "theme"         TEXT         NOT NULL,
  "keywords"      TEXT,
  "status"        TEXT         NOT NULL DEFAULT 'SUBMITTED'
                    CONSTRAINT "Paper_status_check"
                    CHECK ("status" IN (
                      'DRAFT', 'SUBMITTED', 'UNDER_REVIEW',
                      'REVISION_REQUIRED', 'ACCEPTED', 'REJECTED',
                      'CAMERA_READY_PENDING', 'CAMERA_READY_SUBMITTED',
                      'REGISTERED', 'PAYMENT_PENDING',
                      'PAYMENT_VERIFIED', 'CERTIFICATE_ISSUED'
                    )),
  "adminNotes"    TEXT,
  "submittedAt"   TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),
  "createdAt"     TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),
  "updatedAt"     TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),

  CONSTRAINT "Paper_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Paper_participantId_fkey"
    FOREIGN KEY ("participantId") REFERENCES "Participant" ("id")
    ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS "Paper_paperId_key"
  ON "Paper" ("paperId");

CREATE INDEX IF NOT EXISTS "Paper_participantId_idx_e6c70ceb"
  ON "Paper" ("participantId");

CREATE TRIGGER "Paper_updated_at"
  BEFORE UPDATE ON "Paper"
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- ── 3e. Review ──────────────────────────────────────────────
--  Reviewer's report linked to a paper.
CREATE TABLE IF NOT EXISTS "Review" (
  "id"             TEXT         NOT NULL,
  "paperId"        TEXT         NOT NULL,
  "reviewerId"     TEXT         NOT NULL,
  "recommendation" TEXT         NOT NULL
                     CONSTRAINT "Review_recommendation_check"
                     CHECK ("recommendation" IN (
                       'accept', 'minor_revision', 'major_revision', 'reject'
                     )),
  "comments"       TEXT         NOT NULL,
  "isBlind"        BOOLEAN      NOT NULL DEFAULT TRUE,
  "submittedAt"    TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),
  "createdAt"      TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),
  "updatedAt"      TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),

  CONSTRAINT "Review_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Review_paperId_fkey"
    FOREIGN KEY ("paperId") REFERENCES "Paper" ("id")
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "Review_reviewerId_fkey"
    FOREIGN KEY ("reviewerId") REFERENCES "User" ("id")
    ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "Review_paperId_idx_7a142489"
  ON "Review" ("paperId");

CREATE INDEX IF NOT EXISTS "Review_reviewerId_idx_25a27b4e"
  ON "Review" ("reviewerId");

CREATE TRIGGER "Review_updated_at"
  BEFORE UPDATE ON "Review"
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- ── 3f. Revision ────────────────────────────────────────────
--  Author uploads a revised manuscript after review feedback.
CREATE TABLE IF NOT EXISTS "Revision" (
  "id"          TEXT         NOT NULL,
  "paperId"     TEXT         NOT NULL,
  "fileUrl"     TEXT         NOT NULL,
  "coverLetter" TEXT,
  "submittedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),
  "createdAt"   TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),

  CONSTRAINT "Revision_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Revision_paperId_fkey"
    FOREIGN KEY ("paperId") REFERENCES "Paper" ("id")
    ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "Revision_paperId_idx_7a142489"
  ON "Revision" ("paperId");


-- ── 3g. Registration ────────────────────────────────────────
--  Registration + payment record for an accepted paper.
CREATE TABLE IF NOT EXISTS "Registration" (
  "id"             TEXT         NOT NULL,
  "paperId"        TEXT         NOT NULL,
  "category"       TEXT         NOT NULL
                     CONSTRAINT "Registration_category_check"
                     CHECK ("category" IN ('student', 'professional', 'international')),
  "amount"         INTEGER      NOT NULL,       -- stored in paise (₹1 = 100 paise)
  "currency"       TEXT         NOT NULL DEFAULT 'INR',
  "transactionRef" TEXT,
  "paymentProof"   TEXT,                        -- file URL after upload
  "verifiedAt"     TIMESTAMPTZ(3),
  "createdAt"      TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),
  "updatedAt"      TIMESTAMPTZ(3) NOT NULL DEFAULT NOW(),

  CONSTRAINT "Registration_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Registration_paperId_fkey"
    FOREIGN KEY ("paperId") REFERENCES "Paper" ("id")
    ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "Registration_paperId_idx_7a142489"
  ON "Registration" ("paperId");

CREATE TRIGGER "Registration_updated_at"
  BEFORE UPDATE ON "Registration"
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- ────────────────────────────────────────────────────────────
--  4.  Row-Level Security (Supabase RLS)
--
--  Enable RLS on all tables. The application uses the service-role
--  key (bypasses RLS), so these policies protect direct PostgREST
--  / Supabase JS SDK access from browser clients.
-- ────────────────────────────────────────────────────────────
ALTER TABLE "User"         ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Participant"  ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Paper"        ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PaperCounter" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Review"       ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Revision"     ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Registration" ENABLE ROW LEVEL SECURITY;

-- Only service role can access all tables (Next.js server uses service key).
-- No anonymous / authenticated browser access to raw tables.
-- (Add specific policies here if you ever expose tables via Supabase JS.)


-- ────────────────────────────────────────────────────────────
--  5.  Helpful views (optional — for Supabase Studio dashboard)
--
--  security_invoker = true  → view respects RLS on base tables
--  REVOKE from anon/authenticated → no public PostgREST access
-- ────────────────────────────────────────────────────────────
CREATE OR REPLACE VIEW public.v_submissions
  WITH (security_invoker = true)
AS
SELECT
  p."paperId",
  p."title",
  p."theme",
  p."status",
  p."submittedAt",
  pt."conferenceId",
  u."name"        AS "authorName",
  u."email"       AS "authorEmail",
  u."affiliation" AS "authorAffiliation"
FROM "Paper"       p
JOIN "Participant" pt ON pt."id" = p."participantId"
JOIN "User"        u  ON u."id"  = pt."userId"
ORDER BY p."submittedAt" DESC;

COMMENT ON VIEW public.v_submissions IS
  'Admin dashboard view — all paper submissions with author details. RLS-aware; not exposed to anon/authenticated.';

-- Lock down: only postgres / service_role should read this view
REVOKE ALL ON public.v_submissions FROM PUBLIC;
REVOKE ALL ON public.v_submissions FROM anon;
REVOKE ALL ON public.v_submissions FROM authenticated;
GRANT SELECT ON public.v_submissions TO postgres;
GRANT SELECT ON public.v_submissions TO service_role;


-- ────────────────────────────────────────────────────────────
--  Done ✓
-- ────────────────────────────────────────────────────────────
