import type { Metadata } from "next";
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
  UNDER_REVIEW: { label: "Under Review", color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950" },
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
  const session = await auth();
  if (!session?.user?.id) redirect("/portal/login");

  const params = await searchParams;

  // Fetch user + participant + papers
  const user = await db.orm.public.User
    .where({ id: session.user.id })
    .first();

  if (!user) redirect("/portal/login");
  if (user.role === "ADMIN" || user.role === "SUBADMIN") redirect("/admin");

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
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {/* Welcome Banner */}
      {params.submitted && (
        <div className="mb-6 rounded-xl bg-green-50 border border-green-200 px-5 py-4 text-green-800 dark:bg-green-950 dark:border-green-700 dark:text-green-200">
          🎉 <strong>Abstract submitted successfully!</strong> You will receive a confirmation email shortly.
        </div>
      )}

      {/* Header row */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold sm:text-3xl">
            Welcome, {user.name}
          </h1>
          <p className="mt-1 text-sm opacity-60">{user.email}</p>
          {user.affiliation && (
            <p className="text-sm opacity-60">{user.affiliation}</p>
          )}
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="rounded-lg border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] px-4 py-2 text-sm font-semibold opacity-70 hover:opacity-100 transition-opacity"
          >
            Sign Out
          </button>
        </form>
      </div>

      {/* Conference ID Card */}
      <div className="mb-8 rounded-2xl border border-[color-mix(in_srgb,var(--accent)_30%,transparent)] bg-[color-mix(in_srgb,var(--accent)_6%,transparent)] p-6">
        <p className="mb-1 text-xs font-bold uppercase tracking-widest opacity-50">
          Your Conference ID
        </p>
        {participant ? (
          <>
            <p className="font-mono text-2xl font-bold tracking-wider text-[var(--accent)]">
              {participant.conferenceId}
            </p>
            <p className="mt-2 text-xs opacity-50">
              This ID is permanent and unique to you. Use it in all correspondence with organisers.
            </p>
          </>
        ) : (
          <p className="text-sm opacity-60">Conference ID not found. Contact support.</p>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/portal/submit-abstract"
          className="group flex items-center gap-4 rounded-2xl border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[color-mix(in_srgb,var(--background)_98%,var(--foreground)_2%)] p-5 transition hover:border-[var(--accent)] hover:shadow-sm"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-2xl">
            📄
          </span>
          <div>
            <p className="font-bold">Submit Abstract</p>
            <p className="text-xs opacity-60">Add a new paper submission</p>
          </div>
        </Link>

        <Link
          href="/contact"
          className="group flex items-center gap-4 rounded-2xl border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[color-mix(in_srgb,var(--background)_98%,var(--foreground)_2%)] p-5 transition hover:border-[var(--accent)] hover:shadow-sm"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-2xl">
            📬
          </span>
          <div>
            <p className="font-bold">Contact Organisers</p>
            <p className="text-xs opacity-60">Get help with your submission</p>
          </div>
        </Link>
      </div>

      {/* Submissions Table */}
      <div>
        <h2 className="mb-4 font-display text-xl font-bold">My Submissions</h2>

        {papers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] px-6 py-12 text-center">
            <p className="text-4xl mb-3">📝</p>
            <p className="font-semibold">No submissions yet</p>
            <p className="mt-1 text-sm opacity-60">
              Submit your first abstract to get started.
            </p>
            <Link
              href="/portal/submit-abstract"
              className="mt-4 inline-block rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-bold text-white hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] transition-colors"
            >
              Submit Abstract →
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {papers.map((paper) => {
              const s = STATUS_LABEL[paper.status] ?? {
                label: paper.status,
                color: "text-gray-500 bg-gray-100",
              };
              return (
                <div
                  key={paper.id}
                  className="rounded-2xl border border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[color-mix(in_srgb,var(--background)_98%,var(--foreground)_2%)] p-5"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug">{paper.title}</p>
                      <p className="mt-1 text-xs opacity-50">
                        <strong className="font-mono">{paper.paperId}</strong>
                        {" · "}
                        {paper.theme}
                        {" · "}
                        Submitted {new Date(paper.submittedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${s.color}`}
                    >
                      {s.label}
                    </span>
                  </div>

                  {paper.adminNotes && (
                    <div className="mt-3 rounded-lg bg-amber-50 border border-amber-100 px-3 py-2 text-xs dark:bg-amber-950 dark:border-amber-800">
                      <strong>Reviewer note:</strong> {paper.adminNotes}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
