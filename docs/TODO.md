# iConFIRM 2.0 — Complete Build Todo List

**Source of truth:** `docs/ARCHITECTURE.md`  
**Last updated:** 14 December 2026 *(verified against codebase)*  

Legend: ✅ done · ❌ left · 🟡 partial  

---

## Summary

| Area | Status |
|------|--------|
| Public marketing site | ✅ ~100% |
| Author auth + abstract submit | 🟡 ~85% (submit works; confirmation email not wired) |
| Admin console | 🟡 ~45% (screening + users + subadmins done; payments/etc. stubs) |
| Reviewer desk | ❌ 0% (no `/reviewer` routes) |
| Registration & payment | ❌ ~5% (`Registration` schema only; no Payment tables / UI) |
| Camera-ready → certificate | ❌ 0% |
| Logistics | ❌ 0% |
| Email templates (14) | ❌ 0% (`resend` package + env placeholders only) |
| Testing / QA | ❌ 0% (no Vitest / Playwright / CI tests) |
| **Overall portal** | **~35–40% done · ~60–65% left** |

---

## Priority order (what’s left)

1. [x] **P0** — Live Supabase `.env` + migrations + admin seed  
2. [x] **P2b** — Admin screening + decisions + notes  
3. [x] **P2b+** — Subadmin role + `/admin/subadmins` section  
4. [ ] **P1** — Wire Resend send path + submission confirmation email *(dep installed; no send code yet)*  
5. [ ] **P2a** — `/portal/papers` + paper detail *(dashboard has a basic list only)*  
6. [ ] **P2c** — Reviewer assign + desk + review form  
7. [ ] **P2d** — Revision upload + workflow emails  
8. [ ] **P3** — Registration + payment + admin payment verification  
9. [ ] **P4** — Camera-ready + schedule + attendance + certificates  
10. [ ] **P5** — Accommodation / travel / helpdesk  
11. [ ] **NF** — AuditLog, EmailLog, signed URLs, domain verify  
12. [ ] **QA** — Testing (unit / integration / E2E / UAT) before production  

---

## A. Public marketing site — done

- [x] Home, themes, hero, CTAs  
- [x] Committee, Speakers, Schedule, Dates  
- [x] Abstract info, Registration info pages  
- [x] Venue, Sponsors, Tourist, Contact  
- [x] Navbar / Footer / Brand  
- [x] CTAs → portal signup/login  

---

## B. Infrastructure / Auth

### Done

- [x] Prisma 8 schema (Phase 1 models)  
- [x] Supabase SQL migrations + RLS  
- [x] Lock `v_submissions` view  
- [x] NextAuth email + password  
- [x] Roles: `AUTHOR` / `REVIEWER` / `ADMIN` / `SUBADMIN`  
- [x] Edge `proxy.ts` for `/portal/*` + `/admin/*`  
- [x] Conference ID on signup  
- [x] Paper ID on abstract submit  
- [x] `.env` / `.env.example` (Supabase)  
- [x] Live Supabase DB connected  
- [x] Admin seed — `riselab@iitrpr.ac.in`  
- [x] Fixed staff password for new subadmins (no UI change)  
- [x] Admin / subadmin role guards on admin layout + actions  
- [x] `resend` npm dependency + `RESEND_*` in `.env.example`  

### Left

- [ ] Role guards for **reviewer** routes / actions (`proxy.ts` matcher still only `/portal/*` + `/admin/*`)  
- [ ] Wire Resend client + actually send mail (no `new Resend` / template senders yet)  
- [ ] `AuditLog` table + status-change logging  
- [ ] `EmailLog` table  
- [ ] Supabase Storage bucket + signed upload URLs  
- [ ] Resend domain verify (SPF / DKIM / DMARC)  
- [ ] Next.js security upgrade (`next upgrade --agent=security`)  

---

## C. Author portal — pages

### Done

- [x] `/portal/signup`  
- [x] `/portal/login`  
- [x] `/portal/dashboard` (Conference ID home)  
- [x] `/portal/submit-abstract`  
- [x] Logout action  

### Left

- [ ] `/portal/papers` — dedicated list *(🟡 dashboard already shows a basic “My Submissions” table)*  
- [ ] `/portal/papers/[paperId]` — status, reviews, revise, camera-ready  
- [ ] `/portal/registration`  
- [ ] `/portal/payment`  
- [ ] `/portal/accommodation`  
- [ ] `/portal/travel`  
- [ ] `/portal/certificates`  

---

## D. Admin console

### Done

- [x] `/admin` — overview stats  
- [x] `/admin/papers` — screening queue + filters/search  
- [x] `/admin/papers/[paperId]` — decisions + admin notes  
- [x] `/admin/users` — all users list  
- [x] `/admin/subadmins` — **separate section** to create/list subadmins  
- [x] Admin layout + nav (Site / Sign out; no duplicate top-nav CTAs)  
- [x] Staff role access: `ADMIN` + `SUBADMIN`  
- [x] Decisions: under review / accept / reject / revision required  

### Left (stubs exist — need real logic)

- [ ] `/admin/payments` — bank verification queue (stub only)  
- [ ] `/admin/registrations` (stub only)  
- [ ] `/admin/schedule` (stub only)  
- [ ] `/admin/certificates` (stub only)  
- [ ] Assign reviewers on paper detail  
- [ ] Promote / demote roles from Users UI  
- [ ] Delete / disable subadmin  
- [ ] Admin bank verification approve / reject  
- [ ] Admin final manuscript verify / correction request  
- [ ] Admin attendance marking  
- [ ] Admin certificate issue  

---

## E. Reviewer desk — all left

- [ ] `/reviewer` — assigned papers list  
- [ ] `/reviewer/papers/[paperId]` — review form  
- [ ] Reviewer-only layout + nav  
- [ ] Submit recommendation (accept / minor / major / reject)  
- [ ] Blind review UI  
- [ ] `ReviewAssignment` wiring  

---

## F. Database entities

| Entity | Status |
|--------|--------|
| `User` (+ `SUBADMIN` role) | ✅ |
| `Participant` | ✅ |
| `Paper` + `PaperCounter` | ✅ |
| `Review` | 🟡 schema only — no UI |
| `Revision` | 🟡 schema only — no UI |
| `Registration` | 🟡 schema only — no UI |
| `PaperAuthor` | ❌ |
| `PaperVersion` | ❌ |
| `ReviewAssignment` | ❌ |
| `Payment` / `PaymentProof` | ❌ |
| `Attendance` / `Certificate` | ❌ |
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

- [x] Admin screening UI  
- [x] Mark under review / admin notes  
- [ ] Screening update email (optional)  

### G3. Reviewer assignment + peer review — left

- [ ] Assign reviewer(s) to paper  
- [ ] Reviewer assignment email  
- [ ] Reviewer submits recommendation  
- [ ] Blind review UI  

### G4. Admin final decision

- [x] Accept / reject / revision (status + notes in UI)  
- [ ] Acceptance email  
- [ ] Rejection email  
- [ ] Revision required email  

### G5. Revision loop — left

- [ ] Author uploads revision (same IDs)  
- [ ] Re-assign reviewer  
- [ ] Peer review again → final decision  

### G6. Registration & payment — left

- [ ] Author registration  
- [ ] Fee calculation from `lib/content`  
- [ ] Payment form + proof upload  
- [ ] Payment emails  
- [ ] Admin bank verification + reject/resubmit loop  
- [ ] Official receipt  

### G7. Camera-ready → certificate — left

- [ ] Camera-ready invite / upload / MS verify / correction  
- [ ] Presentation scheduling + email  
- [ ] Attendance  
- [ ] Certificate generation + email  

### G8. Logistics — left

- [ ] Accommodation / room allocation / check-in  
- [ ] Travel pickup / drop  
- [ ] Helpdesk tickets  

---

## H. Email templates (Resend) — 14 left

*(Package + env keys exist; none of these are implemented as senders.)*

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

---

## I. Routes still missing / incomplete

```
# Author — missing as dedicated routes
/portal/papers              # dashboard has a basic list only
/portal/papers/[paperId]
/portal/registration
/portal/payment
/portal/accommodation
/portal/travel
/portal/certificates

# Admin — ComingSoon stubs only (pages exist, no real workflow yet)
/admin/payments
/admin/registrations
/admin/schedule
/admin/certificates

# Reviewer — missing entirely (also not in proxy matcher yet)
/reviewer
/reviewer/papers/[paperId]
```

### Routes already live

```
/portal/signup | /portal/login | /portal/dashboard | /portal/submit-abstract
/admin | /admin/papers | /admin/papers/[paperId]
/admin/users | /admin/subadmins
```

---

## J. Non-functional — left

- [x] Auth required for portal / admin  
- [x] Staff role checks on admin actions  
- [ ] Reviewer role checks  
- [ ] Signed upload URLs  
- [ ] Audit log of status changes  
- [ ] Idempotency verified under load (PaperCounter)  
- [ ] Resend domain verified  
- [ ] DB + file backups  
- [ ] Manuscript access privacy (author / reviewer / admin only)  

---

## K. Testing (QA) — all left

### K1. Setup

- [ ] Playwright and/or Vitest  
- [ ] Seed fixtures (author / reviewer / admin / sample papers)  
- [ ] CI: lint + typecheck + unit tests  
- [ ] CI: E2E smoke  

### K2–K10 (high level)

- [ ] Auth / signup / login smoke  
- [ ] Abstract + Paper ID smoke  
- [ ] Admin screening tests  
- [ ] Subadmin create + login tests  
- [ ] Reviewer access tests  
- [ ] Payment / camera-ready / certificate paths  
- [ ] All 14 email templates  
- [ ] Security: cross-author isolation, RLS  
- [ ] UI / responsive checks  
- [ ] Full UAT dry-runs + staging sign-off  

---

## Quick counts — what’s left

| Category | Left (approx.) |
|----------|----------------|
| Infra / security / email setup | ~7 |
| Author pages (dedicated routes) | 7 |
| Admin real workflows (beyond screening) | ~10 |
| Reviewer desk | 5 |
| New DB entities | 12 |
| Workflow steps (email + revision + pay + CR) | ~25 |
| Email templates | 14 |
| Logistics | 3 |
| Testing / QA | ~25 |

---

## Next recommended builds

1. **Resend** — submission confirmation (Conference ID + Paper ID)  
2. **Author paper pages** — `/portal/papers` + detail  
3. **Reviewer desk** — assign + review form  
4. **Revision upload** via Supabase Storage  
5. **Registration / payment** + admin verify  

---

**Built by:** Xstoxservices Technologies Private Limited  
**Conference:** iConFIRM 2.0 · MME, IIT Ropar · 6–9 December 2027  
