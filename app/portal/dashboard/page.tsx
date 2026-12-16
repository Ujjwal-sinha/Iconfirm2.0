import type { Metadata } from "next";
import { connection } from "next/server";
import { auth } from "@/auth";

// Dashboard reads live session + DB — opt out of static prerendering
export const instant = false;
import { db } from "@/src/prisma/db";
import Link from "next/link";
import { redirect } from "next/navigation";
import { logoutAction } from "@/app/actions/auth";

export const metadata: Metadata = { title: "Dashboard" };

const STATUS_LABEL: Record<string, { label: string; color: string }> = {
  DRAFT: { label: "Draft", color: "text-gray-500 bg-gray-100 dark:bg-gray-800" },
  SUBMITTED: { label: "Submitted", color: "text-blue-600 bg-blue-50 dark:bg-blue-950" },
  UNDER_REVIEW: { label: "Shortlisted", color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950" },
  REVISION_REQUIRED: { label: "Revision Required", color: "text-amber-600 bg-amber-50 dark:bg-amber-950" },
  ACCEPTED: { label: "Accepted ✓", color: "text-green-600 bg-green-50 dark:bg-green-950" },
  REJECTED: { label: "Rejected", color: "text-red-600 bg-red-50 dark:bg-red-950" },
  CAMERA_READY_PENDING: { label: "Camera-Ready Pending", color: "text-purple-600 bg-purple-50 dark:bg-purple-950" },
  CAMERA_READY_SUBMITTED: { label: "Camera-Ready Submitted", color: "text-purple-600 bg-purple-100 dark:bg-purple-900" },
  REGISTERED: { label: "Registered", color: "text-teal-600 bg-teal-50 dark:bg-teal-950" },
  PAYMENT_PENDING: { label: "Payment Pending", color: "text-orange-600 bg-orange-50 dark:bg-orange-950" },
  PAYMENT_VERIFIED: { label: "Payment Verified ✓", color: "text-green-600 bg-green-100 dark:bg-green-900" },
  CERTIFICATE_ISSUED: { label: "Certificate Issued 🎓", color: "text-green-700 bg-green-100 dark:bg-green-900" },
};

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ submitted?: string }>;
}) {
  await connection();
  const session = await auth();
  if (!session?.user?.id) redirect("/portal/login");

  const params = await searchParams;

  // Fetch user + participant + papers
  const user = await db.orm.public.User
    .where({ id: session.user.id })
    .first();

  if (!user) redirect("/portal/login");
  if (user.role === "ADMIN" || user.role === "SUBADMIN") redirect("/admin");
  if (user.role === "REVIEWER") redirect("/admin/papers");

  const participant = await db.orm.public.Participant
    .where({ userId: user.id })
    .first();

  const papers = participant
    ? await db.orm.public.Paper
        .where({ participantId: participant.id })
        .orderBy((p) => p.submittedAt.desc())
        .all()
    : [];

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      {params.submitted && (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <strong>Abstract submitted.</strong> A confirmation email with your Paper ID is on its way.
        </div>
      )}

      <section className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[0_8px_28px_rgba(10,61,98,0.07)]">
        <div className="flex flex-col gap-4 bg-[linear-gradient(135deg,#0a3d62_0%,#062848_100%)] px-5 py-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="min-w-0">
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-[var(--accent-soft)] uppercase">
              Author portal
            </p>
            <h1 className="display-font mt-1 text-2xl font-bold tracking-tight sm:text-[1.7rem]">
              Welcome, {user.name}
            </h1>
            <p className="mt-1 truncate text-sm text-white/75">{user.email}</p>
            {user.affiliation ? (
              <p className="truncate text-sm text-white/60">{user.affiliation}</p>
            ) : null}
          </div>
          <form action={logoutAction} className="shrink-0">
            <button
              type="submit"
              className="rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Sign out
            </button>
          </form>
        </div>

        <div className="grid gap-px bg-[var(--line)] sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="bg-white px-5 py-4 sm:px-6">
            <p className="text-[0.65rem] font-bold tracking-[0.14em] text-[var(--muted)] uppercase">
              Conference ID
            </p>
            {participant ? (
              <>
                <p className="mt-1 font-mono text-xl font-bold tracking-[0.08em] text-[var(--accent)] sm:text-2xl">
                  {participant.conferenceId}
                </p>
                <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                  Permanent. Use this ID in every email to the organisers.
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-[var(--muted)]">
                Conference ID not found. Contact support.
              </p>
            )}
          </div>
          <div className="flex items-center justify-between bg-[#f8f4ea] px-5 py-4 sm:flex-col sm:items-start sm:justify-center sm:px-6">
            <p className="text-[0.65rem] font-bold tracking-[0.14em] text-[#8a6a12] uppercase">
              Submissions
            </p>
            <p className="display-font text-3xl font-bold text-[var(--primary)]">
              {papers.length}
            </p>
          </div>
        </div>
      </section>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          href="/portal/submit-abstract"
          className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-4 py-4 shadow-[0_4px_16px_rgba(10,61,98,0.05)] transition hover:border-[var(--accent)]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--primary)]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" />
              <path d="M14 3.5V8h4.5M8.5 12.5h7M8.5 16h5" />
            </svg>
          </span>
          <span>
            <span className="block text-sm font-bold text-[var(--primary)]">Submit abstract</span>
            <span className="block text-xs text-[var(--muted)]">Add a new paper</span>
          </span>
        </Link>
        <Link
          href="/contact"
          className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-4 py-4 shadow-[0_4px_16px_rgba(10,61,98,0.05)] transition hover:border-[var(--accent)]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--primary)]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M4 7.5h16v10H4z" />
              <path d="m4.5 8 7.5 6 7.5-6" />
            </svg>
          </span>
          <span>
            <span className="block text-sm font-bold text-[var(--primary)]">Contact organisers</span>
            <span className="block text-xs text-[var(--muted)]">Help with your submission</span>
          </span>
        </Link>
      </div>

      <section className="mt-6">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="display-font text-lg font-bold text-[var(--primary)]">My submissions</h2>
          <p className="text-xs font-semibold text-[var(--muted)]">
            {papers.length === 0 ? "None yet" : `${papers.length} paper${papers.length === 1 ? "" : "s"}`}
          </p>
        </div>

        {papers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--line)] bg-white px-6 py-10 text-center">
            <p className="text-sm font-bold text-[var(--primary)]">No submissions yet</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-[var(--muted)]">
              Submit your first abstract. You will receive a Paper ID by email.
            </p>
            <Link
              href="/portal/submit-abstract"
              className="mt-4 inline-block rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)]"
            >
              Submit abstract
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {papers.map((paper) => {
              const s = STATUS_LABEL[paper.status] ?? {
                label: paper.status,
                color: "text-gray-600 bg-gray-100",
              };
              return (
                <article
                  key={paper.id}
                  className="rounded-2xl border border-[var(--line)] bg-white px-5 py-4 shadow-[0_4px_16px_rgba(10,61,98,0.04)]"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug text-[var(--primary)]">{paper.title}</p>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        <strong className="font-mono text-[var(--foreground)]">{paper.paperId}</strong>
                        {" · "}
                        {paper.theme}
                        {" · "}
                        {new Date(paper.submittedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <span className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-bold ${s.color}`}>
                      {s.label}
                    </span>
                  </div>
                  {paper.adminNotes ? (
                    <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950">
                      <strong>Note: </strong>
                      {paper.adminNotes}
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
