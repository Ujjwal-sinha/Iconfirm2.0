-- ============================================================
--  Fix: v_submissions was UNRESTRICTED (bypassed RLS)
--
--  Run this if you already applied 20270101000000_init_iconfirm.sql
--  before the security_invoker + REVOKE changes.
-- ============================================================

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

REVOKE ALL ON public.v_submissions FROM PUBLIC;
REVOKE ALL ON public.v_submissions FROM anon;
REVOKE ALL ON public.v_submissions FROM authenticated;
GRANT SELECT ON public.v_submissions TO postgres;
GRANT SELECT ON public.v_submissions TO service_role;
