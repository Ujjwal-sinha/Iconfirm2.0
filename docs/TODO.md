# iConFIRM 2.0 — Complete Build Todo List

**Source of truth:** `docs/ARCHITECTURE.md`  
**Last updated:** 10 December 2026  

Legend: ✅ done · ❌ left · 🟡 partial  

---

## Summary

| Area | Status |
|------|--------|
| Public marketing site | ✅ ~100% |
| Author auth + abstract submit | 🟡 ~85% |
| Admin console | ❌ 0% |
| Reviewer desk | ❌ 0% |
| Registration & payment | ❌ ~5% (schema stub only) |
| Camera-ready → certificate | ❌ 0% |
| Logistics | ❌ 0% |
| Email templates (14) | ❌ 0% |
| **Overall portal** | **~25–30% done · ~70–75% left** |

---

## Priority order

1. [x] **P0** — Live Supabase `.env` + migrations + admin seed  
2. [ ] **P1** — Resend + submission confirmation email  
3. [ ] **P2a** — `/portal/papers` + paper detail page  
4. [x] **P2b** — Admin screening (`/admin`, `/admin/papers/[id]`) — core done  

5. [ ] **P2c** — Reviewer assign + desk + review form  
6. [ ] **P2d** — Revision upload + workflow emails  
7. [ ] **P3** — Registration + payment + admin payment verification  
8. [ ] **P4** — Camera-ready + schedule + attendance + certificates  
9. [ ] **P5** — Accommodation / travel / helpdesk  
10. [ ] **NF** — Role guards, AuditLog, EmailLog, signed URLs, domain verify  
11. [ ] **QA** — Testing (unit / integration / E2E / UAT) before production  

---

## A. Public marketing site

- [x] Home, themes, hero, CTAs  
- [x] Committee, Speakers, Schedule, Dates  
- [x] Abstract info, Registration info pages  
- [x] Venue, Sponsors, Tourist, Contact  
- [x] Navbar / Footer / Brand  
- [x] CTAs → portal signup/login  

---

## B. Infrastructure / Auth

- [x] Prisma 8 schema (Phase 1 models)  
- [x] Supabase SQL migrations + RLS  
- [x] Lock `v_submissions` view  
- [x] NextAuth email + password  
- [x] Roles in schema: AUTHOR / REVIEWER / ADMIN  
- [x] Edge `proxy.ts` portal guard  
- [x] Conference ID on signup  
- [x] Paper ID on abstract submit  
- [x] `.env` / `.env.example` (Supabase)  
- [x] Real Supabase `.env` filled + DB connected  
- [x] Migrations applied on live Supabase project  
- [x] Seed real admin user (valid bcrypt hash) — `riselab@iitrpr.ac.in`  

- [ ] Role guards on every admin / reviewer action  
- [ ] `AuditLog` table + status-change logging  
- [ ] `EmailLog` table  
- [ ] Supabase Storage bucket + signed upload URLs  
- [ ] Resend domain verify (SPF / DKIM / DMARC)  

---

## C. Author portal — pages

- [x] `/portal/signup`  
- [x] `/portal/login`  
- [x] `/portal/dashboard` (Conference ID home)  
- [x] `/portal/submit-abstract` (≈ papers/new)  
- [x] Logout action  
- [ ] `/portal/papers` — list author’s papers  
- [ ] `/portal/papers/[paperId]` — status, reviews, revise, camera-ready  
- [ ] `/portal/registration`  
- [ ] `/portal/payment`  
- [ ] `/portal/accommodation`  
- [ ] `/portal/travel`  
- [ ] `/portal/certificates`  

---

## D. Admin console — pages

- [x] `/admin` — admin home (stats overview)  
- [x] `/admin/papers` — screening queue + filters/search  
- [x] `/admin/papers/[paperId]` — decisions + admin notes  
- [x] `/admin/users` — user list  
- [x] Admin-only layout + nav + role guard  
- [x] Admin actions: under review / accept / reject / revision required  
- [ ] `/admin/payments` — bank verification queue (stub page only)  
- [ ] `/admin/registrations` (stub page only)  
- [ ] `/admin/schedule` — presentation slots (stub page only)  
- [ ] `/admin/certificates` — issue certificates (stub page only)  
- [ ] `/admin/users` — manage roles (promote reviewer/admin)  
- [ ] Assign reviewers on paper detail  
- [ ] Admin bank verification approve / reject  
- [ ] Admin final manuscript verify / correction request  
- [ ] Admin attendance marking  
- [ ] Admin certificate issue  

---

## E. Reviewer desk — pages (all left)

- [ ] `/reviewer` — assigned papers list  
- [ ] `/reviewer/papers/[paperId]` — review form  
- [ ] Reviewer-only layout + nav  
- [ ] Submit recommendation (accept / minor / major / reject)  
- [ ] Blind review UI  

---

## F. Database entities

| Entity | Status |
|--------|--------|
| `User` | ✅ |
| `Participant` (Conference ID) | ✅ |
| `Paper` + `PaperCounter` | ✅ |
| `Review` | 🟡 schema only — no UI |
| `Revision` | 🟡 schema only — no UI |
| `Registration` | 🟡 schema only — no UI |
| `PaperAuthor` (co-authors) | ❌ |
| `PaperVersion` (INITIAL / REVISION / CAMERA_READY) | ❌ |
| `ReviewAssignment` | ❌ |
| `Payment` | ❌ |
| `PaymentProof` | ❌ |
| `Attendance` | ❌ |
| `Certificate` | ❌ |
| `Accommodation` / `Travel` | ❌ |
| `EmailLog` / `AuditLog` / Helpdesk | ❌ |

### Left to add

- [ ] `PaperAuthor`  
- [ ] `PaperVersion`  
- [ ] `ReviewAssignment`  
- [ ] `Payment`  
- [ ] `PaymentProof`  
- [ ] `Attendance`  
- [ ] `Certificate`  
- [ ] `Accommodation`  
- [ ] `Travel`  
- [ ] `EmailLog`  
- [ ] `AuditLog`  
- [ ] Helpdesk / tickets  

---

## G. Workflow features (master chain)

### G1. Signup → abstract

- [x] Login / signup required before submit  
- [x] Generate Conference ID  
- [x] Submit abstract + generate Paper ID  
- [ ] Submission confirmation email  

### G2. Admin initial check

- [ ] Admin screening UI  
- [ ] Mark under review / admin notes  
- [ ] Screening update email (optional)  

### G3. Reviewer assignment + peer review

- [ ] Assign reviewer(s) to paper  
- [ ] Reviewer assignment email  
- [ ] Reviewer submits recommendation  
- [ ] Blind review support (field exists, no UI)  

### G4. Admin final decision

- [ ] Accept + acceptance email  
- [ ] Reject + rejection email  
- [ ] Revision required + comments + email  

### G5. Revision loop

- [ ] Author uploads revision (same Conference ID + Paper ID)  
- [ ] Re-assign reviewer  
- [ ] Peer review again → final decision  

### G6. Registration & payment

- [ ] Author registration (same Conference ID)  
- [ ] Fee calculation from `lib/content`  
- [ ] Bank / UPI payment form (UTR, date, amount, payer, method)  
- [ ] Upload payment screenshot / receipt  
- [ ] Payment acknowledgement email  
- [ ] Admin bank verification  
- [ ] Payment rejected → author corrects → resubmit loop  
- [ ] Payment approved + official receipt email  

### G7. Camera-ready → certificate

- [ ] Camera-ready invitation email  
- [ ] Camera-ready form / file upload  
- [ ] Final manuscript verification  
- [ ] Correction request email + author resubmit  
- [ ] Final MS approval  
- [ ] Presentation scheduling + email  
- [ ] Attendance marking  
- [ ] Certificate generation + email  

### G8. Logistics

- [ ] Accommodation / room allocation / check-in  
- [ ] Travel pickup / drop  
- [ ] Helpdesk tickets (keyed by Conference ID)  

---

## H. Email templates (Resend) — 14 left

- [ ] 1. Submission confirmation  
- [ ] 2. Admin screening update  
- [ ] 3. Reviewer assignment  
- [ ] 4. Revision required  
- [ ] 5. Acceptance  
- [ ] 6. Rejection  
- [ ] 7. Payment acknowledgement  
- [ ] 8. Payment approved  
- [ ] 9. Payment rejected  
- [ ] 10. Official receipt  
- [ ] 11. Camera-ready invitation  
- [ ] 12. Camera-ready correction  
- [ ] 13. Presentation schedule  
- [ ] 14. Certificate  

Every email must include Conference ID (always) and Paper ID (when manuscript-related), and be logged in `EmailLog`.

---

## I. Routes still missing

```
/portal/papers
/portal/papers/[paperId]
/portal/registration
/portal/payment
/portal/accommodation
/portal/travel
/portal/certificates

/admin
/admin/papers
/admin/papers/[paperId]
/admin/payments
/admin/registrations
/admin/schedule
/admin/certificates
/admin/users

/reviewer
/reviewer/papers/[paperId]
```

---

## J. Non-functional requirements

- [ ] Auth required for all portal / admin / reviewer routes  
- [ ] Role checks on every admin / reviewer server action  
- [ ] Signed upload URLs for manuscripts & payment proofs  
- [ ] Audit log: status changes with actor + timestamp  
- [ ] Idempotency: resubmits never mint new Conference / Paper IDs  
- [ ] Resend domain verified before production mail  
- [ ] Database + uploaded file backups  
- [ ] Manuscript access restricted to author, assigned reviewers, admins  

---

## Quick counts (left only)

| Category | Items left (approx.) |
|----------|----------------------|
| Infra / env / security | ~8 |
| Author pages | ~6 |
| Admin pages + actions | ~14 |
| Reviewer pages + actions | ~5 |
| New DB entities | ~12 |
| Workflow steps | ~30 |
| Email templates | 14 |
| Logistics | 3 |
| Non-functional | 8 |
| Testing / QA | ~25 |

---

## K. Testing (QA) — all left

### K1. Setup

- [ ] Test framework setup (Playwright and/or Vitest / Jest)  
- [ ] Test Supabase project or local seed DB  
- [ ] Seed fixtures: author, reviewer, admin users + sample papers  
- [ ] CI job: lint + typecheck + unit tests on PR  
- [ ] CI job: E2E smoke on main / staging  

### K2. Auth & portal smoke

- [ ] Signup creates User + Participant + Conference ID  
- [ ] Duplicate email rejected  
- [ ] Login success → dashboard  
- [ ] Login failure (wrong password)  
- [ ] Unauthenticated user redirected from `/portal/dashboard`  
- [ ] Authenticated user redirected away from login/signup  
- [ ] Logout clears session  

### K3. Abstract / Paper ID

- [ ] Submit abstract creates Paper + sequential Paper ID  
- [ ] Validation: title / theme / abstract length  
- [ ] Dashboard lists papers with correct status  
- [ ] Paper detail page shows immutable IDs  
- [ ] Concurrent submits do not duplicate Paper ID sequences  

### K4. Admin

- [ ] Non-admin cannot open `/admin/*`  
- [ ] Screening queue lists submitted papers  
- [ ] Admin can set under review / accept / reject / revision  
- [ ] `adminNotes` saved and visible to author when appropriate  
- [ ] Assign reviewer creates `ReviewAssignment`  
- [ ] Payment verification approve / reject updates status  

### K5. Reviewer

- [ ] Non-reviewer cannot open `/reviewer/*`  
- [ ] Reviewer only sees assigned papers  
- [ ] Submit recommendation + comments  
- [ ] Blind review hides author identity where required  

### K6. Revision / payment / camera-ready

- [ ] Revision upload keeps same Conference ID + Paper ID  
- [ ] Registration fee matches `lib/content`  
- [ ] Payment form validation (UTR, amount, proof file)  
- [ ] Payment reject → resubmit loop  
- [ ] Camera-ready upload + correction loop  
- [ ] Certificate only after attendance / approved path  

### K7. Emails

- [ ] Each of 14 templates renders with Conference ID / Paper ID  
- [ ] EmailLog records send status  
- [ ] Failed send does not break the user action (graceful error)  

### K8. Security & access

- [ ] Author A cannot read Author B’s paper / files  
- [ ] Reviewer cannot access unassigned papers  
- [ ] Service role / secrets never exposed to client  
- [ ] Signed upload URLs expire  
- [ ] RLS / view access: `v_submissions` not public  

### K9. UI / responsive

- [ ] Signup / login fit viewport (desktop + mobile)  
- [ ] Navbar: Register on site; Back to Site / Dashboard only when signed in  
- [ ] Admin + reviewer layouts usable on tablet  
- [ ] Forms show clear validation errors  

### K10. UAT / production readiness

- [ ] Full happy path dry-run (signup → abstract → review → accept → pay → camera-ready → certificate)  
- [ ] Revision path dry-run  
- [ ] Rejection path dry-run  
- [ ] Payment rejection path dry-run  
- [ ] Load check: many abstract submits (PaperCounter)  
- [ ] Backup restore drill (DB + storage)  
- [ ] Staging sign-off by MME / conference organizers  

---

**Built by:** Xstoxservices Technologies Private Limited  
**Conference:** iConFIRM 2.0 · MME, IIT Ropar · 6–9 December 2027  
