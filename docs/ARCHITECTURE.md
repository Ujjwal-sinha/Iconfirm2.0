# iConFIRM 2.0 — Portal Architecture & Workflow

**Conference:** 2nd International Conference on Fundamental and Industrial Research in Materials  
**Host:** Department of Metallurgical and Materials Engineering (MME), IIT Ropar  
**Dates:** 6–9 December 2027  
**Public site:** Next.js marketing website (this repository)  
**Portal:** Authenticated author / reviewer / admin system (to be built on top of this app)  
**Built by:** [Xstoxservices Technologies Private Limited](https://www.xstoxservices.com/)

---

## 1. Current codebase (what exists today)

The repository is a **public marketing website only**:

| Layer | Status |
|---|---|
| Next.js 16 + React 19 + Tailwind | ✅ Live |
| Content (`lib/content.ts`) — themes, fees, dates, programme | ✅ Live |
| Pages — home, abstracts, registration, venue, contact, etc. | ✅ Live |
| Auth / database / file uploads / email / admin | ❌ Not present |
| Conference ID / Paper ID system | ❌ Not present |

Existing CTAs (`Submit Abstract`, `Register`) currently point to contact or info pages. They will later redirect into the portal.

---

## 2. Target system overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Public Marketing Site                    │
│         (home, themes, dates, fees, venue, contact)          │
└──────────────────────────┬──────────────────────────────────┘
                           │ CTAs → Login / Portal
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                         Portal                               │
│  Author Dashboard │ Reviewer Desk │ Admin Console            │
└────────────┬─────────────┬─────────────┬────────────────────┘
             │             │             │
             ▼             ▼             ▼
        PostgreSQL      File Storage    Resend Email
        (Prisma)     (S3 / R2 / Supabase)  (primary)
```

**Keep the marketing site.** Add portal routes, API/server actions, database, storage, and email in the same Next.js app (or a monorepo split later if needed).

---

## 3. Complete user flow (source specification)

This is the full end-to-end user journey from the first click on the website through abstract review, registration, payment, camera-ready, attendance, and certificate.

> **Terminology (locked):**  
> **“Submit paper” / “Initial Paper Submission” = Abstract submission (add abstract).**  
> The first author action is to **add/submit an abstract**, not upload a full paper.  
> Full / camera-ready manuscript comes later (after acceptance + payment).

> **Prerequisite:** User must **login / sign up first**. No anonymous abstract submission.  
> On first signup, system generates **Conference ID**.  
> On each new abstract submit, system generates **Paper ID** (tracks that abstract → later manuscript).  
> Both IDs are sent in relevant emails and **never change**.

### 3.1 Main flow (start → admin decision)

```
Homepage
  → Login / Sign up (required)
  → Conference ID generated (if new user)
  → Initial Abstract Submission (Submit / Add Abstract)
  → Paper ID generated (for this abstract)
  → Submission Confirmation Email
      (includes Conference ID + Paper ID)
  → Admin Initial Check
  → Reviewer Assignment
  → Reviewer Assignment Email
  → Peer Review
  → Reviewer Submits Recommendation
  → Admin Final Decision
```

### 3.2 Branch A — If Revision Required

```
Admin Final Decision = Revision Required
  → Revision Comments
  → Revision Email to Author
      (same Conference ID + same Paper ID)
  → Author Updates Paper
  → Resubmission using SAME Conference ID
  → Resubmission using SAME Paper ID
  → Admin Assigns Reviewer Again
  → Peer Review Again
  → Final Decision
      → (may loop back to Revision / Rejected / Accepted)
```

### 3.3 Branch B — If Rejected

```
Admin Final Decision = Rejected
  → Rejection Email to Author
      (Conference ID + Paper ID)
  → Paper Workflow Closed
  → Conference ID remains active for:
      • other papers
      • registration / attendance (if applicable)
```

### 3.4 Branch C — If Accepted → Registration & Payment

```
Admin Final Decision = Accepted
  → Acceptance Email
      (Conference ID + Paper ID)
  → Author Registration using SAME Conference ID
  → Fee Calculation
  → Bank / UPI Payment
  → Payment Verification Form
        • Transaction ID / UTR Number
        • Payment Date
        • Amount
        • Payer Name
        • Payment Method
  → Upload Payment Screenshot / Receipt
  → Payment Proof Submission
  → Payment Acknowledgement Email
      (Conference ID + linked Paper ID)
  → Admin Bank Verification
```

### 3.5 Branch C1 — If Payment Rejected

```
Admin Bank Verification = Rejected
  → Payment Rejection Email
  → Author Corrects Payment Details
      and / or Uploads Correct Proof
  → Payment Verification Form Resubmission
      (SAME Conference ID)
  → Admin Bank Verification Again
      → (may loop until approved or abandoned)
```

### 3.6 Branch C2 — If Payment Approved → Camera-Ready → Certificate

```
Admin Bank Verification = Approved
  → Payment Approval Email
  → Official Receipt Generation
  → Camera-Ready Invitation Email
  → Camera-Ready Form using SAME Conference ID
  → Camera-Ready upload linked to SAME Paper ID
  → Final Manuscript Verification
  → Correction Request if Needed
      → Author Resubmits Corrected Manuscript
         using SAME Conference ID + SAME Paper ID
      → Final Manuscript Verification again
  → Final Manuscript Approval
  → Presentation Scheduling Email
  → Conference Attendance
  → Certificate Generation
  → Certificate Email
      (Conference ID; Paper ID reference if applicable)
```

### 3.7 One-line master chain (as originally shared)

```
Homepage
→ Initial Abstract Submission (Submit / Add Abstract)
→ Generate Conference ID
→ Submission Confirmation Email
→ Admin Initial Check
→ Reviewer Assignment
→ Reviewer Assignment Email
→ Peer Review
→ Reviewer Submits Recommendation
→ Admin Final Decision
→ [Revision Required] Revision Comments → Revision Email → Author Updates Paper
     → Resubmission (SAME Conference ID) → Admin Assigns Reviewer Again
     → Peer Review Again → Final Decision
→ [Rejected] Rejection Email → Paper Workflow Closed
→ [Accepted] Acceptance Email → Author Registration (SAME Conference ID)
     → Fee Calculation → Bank/UPI Payment → Payment Verification Form
     → Upload Payment Screenshot/Receipt → Payment Proof Submission
     → Payment Acknowledgement Email → Admin Bank Verification
     → [Payment Rejected] Payment Rejection Email → Author Corrects Proof
          → Form Resubmission → Admin Bank Verification Again
     → [Payment Approved] Payment Approval Email → Official Receipt
          → Camera-Ready Invitation Email → Camera-Ready Form (SAME Conference ID)
          → Final Manuscript Verification → Correction Request if Needed
          → Author Resubmits Corrected Manuscript (SAME Conference ID)
          → Final Manuscript Approval → Presentation Scheduling Email
          → Conference Attendance → Certificate Generation → Certificate Email
```

### 3.8 Actor map for the same flow

| Step | Actor |
|---|---|
| Homepage / Login / Submit abstract | Author |
| Submission confirmation email | System (Resend) |
| Admin initial check | Admin |
| Reviewer assignment + email | Admin + System |
| Peer review + recommendation | Reviewer |
| Final decision / revision / reject / accept | Admin |
| Registration + payment form + proof upload | Author |
| Bank verification / receipt | Admin + System |
| Camera-ready submit / corrections | Author |
| Final MS approval + scheduling | Admin |
| Attendance + certificate | Admin + System |

### 3.9 ID usage across the flow

| Stage | Conference ID | Paper ID |
|---|---|---|
| Signup / login | Created (once) | — |
| Initial submission | Used | Created |
| Confirmation / review / revision emails | Included | Included |
| Resubmission / camera-ready / corrections | Same | Same |
| Registration / payment / receipt | Same | Linked paper(s) |
| Accommodation / travel / attendance | Same | Not required |
| Certificate | Same | Optional paper reference |

---

## 4. Core identity model

### 4.1 Conference ID (Master Tracking ID)

**Purpose:** Tracks the complete author/participant lifecycle.

| Property | Rule |
|---|---|
| Generated when | First signup / first participant profile creation |
| Count | **One per person** |
| Mutable? | **Never** after creation |
| Example format | `ICONFIRM-2027-A7K2M9` |

**Used for:**

1. Author / participant profile management
2. Initial paper submission tracking
3. Multiple paper submission tracking
4. Author registration
5. Registration fee calculation
6. Payment submission and verification
7. Payment acknowledgement and official receipt
8. Accommodation / hotel / guest house booking
9. Room allocation and stay details
10. Check-in and check-out tracking
11. Travel and transportation details
12. Airport / railway pickup and drop
13. Conference attendance tracking
14. Workshop and event participation
15. Presentation schedule and session details
16. Participant communication and email history
17. Helpdesk and support requests
18. Certificate generation and distribution
19. Overall conference participation status

### 4.2 Paper ID (Manuscript Tracking ID)

**Purpose:** Tracks one research manuscript through review and publication.

| Property | Rule |
|---|---|
| Generated when | Each new **abstract** submission |
| Count | **One per abstract / manuscript track** |
| Mutable? | **Never** (revisions keep the same Paper ID) |
| Example format | `PAPER-2027-00481` |
| Linked to | Submitting author’s Conference ID |

**Used for:**

1. Initial abstract submission  
2. Abstract / manuscript details and file management  
3. Abstract metadata and author details  
4. Admin initial paper screening
5. Reviewer assignment
6. Reviewer assignment notifications
7. Peer review process
8. Reviewer comments and recommendations
9. Revision requests
10. Revised manuscript submission
11. Re-review process
12. Final acceptance / rejection decision
13. Acceptance / rejection notifications
14. Camera-ready manuscript submission
15. Final manuscript verification
16. Manuscript correction requests
17. Final manuscript approval
18. Presentation paper mapping
19. Publication and proceedings tracking

### 4.3 Relationship rules

| Scenario | Conference ID | Paper ID |
|---|---|---|
| One author, one paper | 1 | 1 |
| One author, multiple papers | 1 | Multiple |
| Multiple co-authors | Shared participant / registration association | Same manuscript ID |
| Revision | Same | Same |
| Payment correction | Same | Linked paper(s) |
| Accommodation | Same | Not required |
| Travel | Same | Not required |
| Attendance | Same | Optional |
| Certificate | Same | Paper reference if applicable |

**Core rule**

- **Conference ID** = everything related to the participant and their conference journey  
- **Paper ID** = everything related to an individual research manuscript  
- Both IDs remain unchanged throughout their respective workflows

---

## 5. Authentication rule (login first)

Users **must log in (or sign up) before submitting** a paper.

**Auth method (locked):** email + password only.  
**Not used:** email OTP, SMS OTP, magic link, social login.

```
Public “Submit Abstract” CTA
        ↓
Not logged in? → /portal/login (signup or login)
        ↓
Logged in → Conference ID exists (created on signup if new)
        ↓
Dashboard → “Submit / Add Abstract”
        ↓
Abstract form (+ optional file if required) → Paper ID created
```

### New user

1. Sign up with **email + password only** (no OTP)
2. Create User account
3. Create Participant profile
4. Generate **Conference ID** (immutable)
5. Show Author Dashboard

### Returning user

1. Login
2. Same Conference ID
3. May submit additional abstracts → new Paper IDs, same Conference ID

---

## 6. End-to-end workflows (summary)

> Detailed branched flow is in **Section 3**. This section is a short recap.

### 6.1 Master happy path

```
Homepage
  → Initial Abstract Submission (after login)
  → Generate Conference ID (if new) + Paper ID
  → Submission Confirmation Email
  → Admin Initial Check
  → Reviewer Assignment
  → Reviewer Assignment Email
  → Peer Review
  → Reviewer Submits Recommendation
  → Admin Final Decision
```

### 6.2 If revision required

```
Revision Comments
  → Revision Email to Author (Conference ID + Paper ID)
  → Author Updates Paper
  → Resubmission using SAME Conference ID + SAME Paper ID
  → Admin Assigns Reviewer Again
  → Peer Review Again
  → Final Decision
```

### 6.3 If rejected

```
Rejection Email to Author
  → Paper workflow closed
  → Conference ID remains active (other papers / registration / attendance still possible)
```

### 6.4 If accepted → registration & payment

```
Acceptance Email
  → Author Registration using SAME Conference ID
  → Fee Calculation (from registration fee table)
  → Bank / UPI Payment (offline / manual)
  → Payment Verification Form
        • Transaction ID / UTR Number
        • Payment Date
        • Amount
        • Payer Name
        • Payment Method
  → Upload Payment Screenshot / Receipt
  → Payment Proof Submission
  → Payment Acknowledgement Email
  → Admin Bank Verification
```

### 6.5 If payment rejected

```
Payment Rejection Email
  → Author corrects payment details / uploads correct proof
  → Payment Verification Form resubmission
  → Admin Bank Verification again
  → (same Conference ID)
```

### 6.6 If payment approved → camera-ready → certificate

```
Payment Approval Email
  → Official Receipt Generation
  → Camera-Ready Invitation Email
  → Camera-Ready Form using SAME Conference ID + SAME Paper ID
  → Final Manuscript Verification
  → Correction Request if needed
  → Author resubmits corrected manuscript (SAME IDs)
  → Final Manuscript Approval
  → Presentation Scheduling Email
  → Conference Attendance
  → Certificate Generation
  → Certificate Email
```

---

## 7. State machines

### 7.1 Paper status (Paper ID)

Suggested statuses:

| Status | Meaning |
|---|---|
| `DRAFT` | Started but not submitted |
| `SUBMITTED` | Initial submission received |
| `SCREENING` | Admin initial check |
| `UNDER_REVIEW` | With reviewer(s) |
| `REVISION_REQUIRED` | Author must revise |
| `RESUBMITTED` | Revised version uploaded |
| `ACCEPTED` | Accepted for conference |
| `REJECTED` | Rejected; paper workflow closed |
| `CAMERA_READY_INVITED` | Invited after payment approval |
| `CAMERA_READY_SUBMITTED` | Final MS uploaded |
| `CAMERA_READY_CORRECTION` | Admin requested fixes |
| `CAMERA_READY_APPROVED` | Final MS approved |
| `SCHEDULED` | Presentation slotted |
| `PUBLISHED` | Proceedings / publication tracked |

### 7.2 Participant status (Conference ID)

Suggested statuses:

| Status | Meaning |
|---|---|
| `REGISTERED_ACCOUNT` | Signed up; Conference ID issued |
| `PROFILE_COMPLETE` | Profile details filled |
| `REGISTRATION_STARTED` | Registration form in progress |
| `PAYMENT_PENDING` | Awaiting payment proof |
| `PAYMENT_SUBMITTED` | Proof uploaded; awaiting admin |
| `PAYMENT_REJECTED` | Must correct and resubmit |
| `PAYMENT_APPROVED` | Fee verified; receipt issued |
| `ATTENDING` | Confirmed for conference |
| `CHECKED_IN` | On-site check-in |
| `CERTIFICATE_ISSUED` | Certificate generated / emailed |

---

## 8. Technical architecture

### 8.1 Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 (App Router) — same repo |
| UI | React 19 + Tailwind (reuse brand components) |
| Database | PostgreSQL + Prisma |
| Auth | Auth.js / NextAuth — **email + password only** (no OTP, no magic link) |
| Roles | `author`, `reviewer`, `admin` |
| File storage | S3-compatible (AWS S3 / Cloudflare R2 / Supabase Storage) |
| Email (primary) | **Resend** |
| Email fallback | Institute SMTP (only if IIT IT requires) |
| Payments (v1) | Manual Bank / UPI + admin verification (no auto gateway required first) |

### 8.2 Email (Resend)

**Primary provider:** Resend  

**From address (preferred):** `iconfirm2.0@iitrpr.ac.in`  
(Domain must be verified: SPF, DKIM, DMARC)

**Every send should:**

- Use a named template  
- Include Conference ID (always when participant-related)  
- Include Paper ID (when manuscript-related)  
- Be logged in `EmailLog` (to, template, IDs, provider message id, status)

**Key templates** (workflow emails only — auth is email+password, no OTP mail)

1. Submission confirmation  
2. Admin screening update (optional)  
3. Reviewer assignment (to reviewer)  
4. Revision required (to author)  
5. Acceptance  
6. Rejection  
7. Payment acknowledgement  
8. Payment approved  
9. Payment rejected  
10. Official receipt  
11. Camera-ready invitation  
12. Camera-ready correction request  
13. Presentation schedule  
14. Certificate  

### 8.3 Suggested portal routes

```
/portal/login
/portal/signup
/portal/dashboard                 → Conference ID home
/portal/papers                    → list Paper IDs
/portal/papers/new                → submit / add abstract
/portal/papers/[paperId]          → status, reviews, revise abstract, camera-ready later
/portal/registration              → fee + registration
/portal/payment                   → payment form + proof upload
/portal/accommodation             → (phase 2)
/portal/travel                    → (phase 2)
/portal/certificates

/admin                            → admin home
/admin/papers                     → screening queue
/admin/papers/[paperId]           → assign reviewers, decisions
/admin/payments                   → bank verification queue
/admin/registrations
/admin/schedule
/admin/certificates

/reviewer                         → assigned papers
/reviewer/papers/[paperId]        → review form
```

### 8.4 Core data entities

```
User
  id, email, passwordHash, role, createdAt

Participant (Conference profile)
  id, userId, conferenceId (unique), name, affiliation,
  phone, category, status, createdAt

Paper
  id, paperId (unique), conferenceId, title, themeId,
  abstractText, status, correspondingAuthorUserId, createdAt

PaperAuthor
  id, paperId, name, email, affiliation, isCorresponding

PaperVersion
  id, paperId, versionNumber, type (INITIAL|REVISION|CAMERA_READY|CORRECTION),
  fileUrl, uploadedBy, createdAt

ReviewAssignment
  id, paperId, reviewerUserId, status, assignedAt, dueAt

Review
  id, assignmentId, recommendation, comments, submittedAt

Registration
  id, conferenceId, category, feeAmount, status, createdAt

Payment
  id, conferenceId, amount, method, utr, paymentDate,
  payerName, status, createdAt

PaymentProof
  id, paymentId, fileUrl, uploadedAt

Accommodation / Travel / Attendance / Certificate / EmailLog / AuditLog
  (as needed per phase)
```

**Immutability:** `conferenceId` and `paperId` are never updated.  
Retries create new `PaperVersion` or `Payment` / `PaymentProof` rows.

---

## 9. Integration with the existing public site

| Existing asset | Portal use |
|---|---|
| `lib/content.ts` → `registrationFees` | Fee calculation |
| `lib/content.ts` → `themes` | Theme dropdown on submit |
| `lib/content.ts` → `importantDates` | Deadline enforcement / UI |
| `/abstract-submission` | Keep brochure; primary CTA → `/portal/papers/new` (via login) |
| `/registration` | Keep fee table; CTA → `/portal/registration` |
| Navbar | Add **Author Login** / **Dashboard** |
| Brand (`BrandName`, colors, logos) | Reuse in portal chrome |
| Contact email | Align Resend “from” with conference mailbox |

---

## 10. Build phases

### Phase 1 — Foundation

- Prisma schema + migrations  
- Auth + roles  
- Conference ID generator on signup  
- Author dashboard shell

### Phase 2 — Abstract workflow

- Submit / add abstract + Paper ID generator  
- Optional file upload (if required)  
- Resend submission confirmation  
- Admin screening  
- Reviewer assignment + peer review  
- Revision / accept / reject paths

### Phase 3 — Registration & payment

- Registration using Conference ID  
- Fee calculation from content table  
- Payment verification form + screenshot upload  
- Admin bank verification  
- Acknowledgement / approval / rejection emails + receipt

### Phase 4 — Camera-ready → certificate

- Camera-ready invite after payment approval  
- Final MS verify / correction loop (same IDs)  
- Presentation scheduling  
- Attendance  
- Certificate generation + email

### Phase 5 — Stay / travel / logistics

- Accommodation, room allocation, check-in/out  
- Travel, pickup/drop  
- Helpdesk tickets  
(All keyed by Conference ID)

---

## 11. Non-functional requirements

- **Security:** Auth required for portal; role checks on every admin/reviewer action; signed upload URLs  
- **Audit:** Log status changes with actor + timestamp  
- **Idempotency:** Resubmits do not mint new IDs  
- **Deliverability:** Verify domain on Resend before production mail  
- **Backups:** Database + uploaded manuscripts  
- **Privacy:** Restrict manuscript access to author, assigned reviewers, and admins

---

## 12. Summary

| Item | Decision |
|---|---|
| Public site | Keep current Next.js marketing site |
| Portal | Add authenticated routes in same app |
| Login before submit | **Required** |
| Auth method | **Email + password only** (no OTP) |
| Conference ID | 1 per participant, immutable, created at signup |
| Initial submit | **Abstract add / abstract submission** (not full paper) |
| Paper ID | 1 per abstract track, immutable, created at abstract submit |
| Revisions / payment retries | Same IDs, new version/attempt records |
| Email | **Resend (primary)**; institute SMTP only if required |
| Payments (v1) | Manual Bank/UPI + admin verification |
| Website / portal builder | **Xstoxservices Technologies Private Limited** |

This document is the source of truth for implementing the iConFIRM 2.0 author–review–registration–certificate system.

---

## 13. Document completeness checklist

| Topic | Present |
|---|---|
| Current marketing site vs portal | ✅ Section 1–2 |
| Full user flow from Homepage (source spec) | ✅ Section 3 |
| Revision / Rejected / Accepted branches | ✅ Section 3.2–3.4 |
| Payment form fields (UTR, date, amount, payer, method) | ✅ Section 3.4 |
| Payment screenshot / proof upload | ✅ Section 3.4 |
| Payment rejected → resubmit → verify again | ✅ Section 3.5 |
| Payment approved → receipt → camera-ready → certificate | ✅ Section 3.6 |
| One-line master chain (original share) | ✅ Section 3.7 |
| Actor map (Author / Admin / Reviewer / System) | ✅ Section 3.8 |
| Conference ID purpose + 19 uses | ✅ Section 4.1 |
| Paper ID purpose + 19 uses | ✅ Section 4.2 |
| Relationship matrix + core ID rule | ✅ Section 4.3 |
| Login first before abstract submit | ✅ Section 5 |
| Submit paper = add abstract (not full paper first) | ✅ Section 3 |
| Auth = email + password only (no OTP) | ✅ Section 5, 8.1, 12 |
| ID generation timing (signup vs submit) | ✅ Section 3, 5 |
| Same IDs on revision / payment correction / camera-ready | ✅ Section 3–4 |
| Paper + participant state machines | ✅ Section 7 |
| Stack (Next.js, Prisma, Auth, storage) | ✅ Section 8.1 |
| Resend primary email + from address | ✅ Section 8.2 |
| Portal / admin / reviewer routes | ✅ Section 8.3 |
| Core data entities | ✅ Section 8.4 |
| Public site integration (fees, themes, CTAs) | ✅ Section 9 |
| Build phases 1–5 | ✅ Section 10 |
| Security / audit / privacy | ✅ Section 11 |
| Built by Xstoxservices Technologies Private Limited | ✅ Header + footer |

---

## Document footer

**iConFIRM 2.0** — Architecture & Workflow Specification  

Organised by the Department of Metallurgical and Materials Engineering (MME), Indian Institute of Technology Ropar.

**Built by [Xstoxservices Technologies Private Limited](https://www.xstoxservices.com/)**  
Website: [www.xstoxservices.com](https://www.xstoxservices.com/)  
