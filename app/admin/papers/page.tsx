import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/src/prisma/db";
import { STATUS_LABEL } from "@/lib/paperStatus";
import ScreeningActions from "./ScreeningActions";

export const metadata: Metadata = { title: "Papers" };
export const instant = false;

type SubmissionRow = {
  paperId: string;
  title: string;
  theme: string;
  status: string;
  submittedAt: Date | string;
  conferenceId: string;
  authorName: string;
  authorEmail: string;
};

export default async function AdminPapersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  await connection();

  const params = await searchParams;
  const status = params.status?.trim() || "";
  const q = params.q?.trim() || "";

  const rows = (await db.query(
    db.raw.sql`
      SELECT
        p."paperId",
        p."title",
        p."theme",
        p."status",
        p."submittedAt",
        pt."conferenceId",
        u."name" AS "authorName",
        u."email" AS "authorEmail"
      FROM "Paper" p
      JOIN "Participant" pt ON pt."id" = p."participantId"
      JOIN "User" u ON u."id" = pt."userId"
      WHERE
        (${status} = '' OR p."status" = ${status})
        AND (
          ${q} = ''
          OR p."paperId" ILIKE ${"%" + q + "%"}
          OR p."title" ILIKE ${"%" + q + "%"}
          OR u."name" ILIKE ${"%" + q + "%"}
          OR u."email" ILIKE ${"%" + q + "%"}
          OR pt."conferenceId" ILIKE ${"%" + q + "%"}
        )
      ORDER BY p."submittedAt" DESC
      LIMIT 200
    `
      .returnsRow({
        paperId: "pg/text@1",
        title: "pg/text@1",
        theme: "pg/text@1",
        status: "pg/text@1",
        submittedAt: "pg/timestamptz-date@1",
        conferenceId: "pg/text@1",
        authorName: "pg/text@1",
        authorEmail: "pg/text@1",
      })
      .build()
  )) as SubmissionRow[];

  const filters = [
    { label: "All", value: "" },
    { label: "Submitted", value: "SUBMITTED" },
    { label: "Shortlisted", value: "UNDER_REVIEW" },
    { label: "Revision", value: "REVISION_REQUIRED" },
    { label: "Accepted", value: "ACCEPTED" },
    { label: "Rejected", value: "REJECTED" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="display-font text-xl font-bold text-[var(--primary)]">
            Paper screening
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {rows.length} result{rows.length === 1 ? "" : "s"}. Shortlist keeps a paper in review. Reject closes it.
          </p>
        </div>
        <form className="flex gap-2">
          <input
            name="q"
            defaultValue={q}
            placeholder="Search title, ID, author…"
            className="w-56 rounded-lg border border-[var(--line)] bg-white px-3 py-2 text-sm"
          />
          {status ? <input type="hidden" name="status" value={status} /> : null}
          <button
            type="submit"
            className="rounded-lg bg-[var(--primary)] px-3 py-2 text-sm font-bold text-white"
          >
            Search
          </button>
        </form>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {filters.map((f) => {
          const active = status === f.value;
          const href = f.value
            ? `/admin/papers?status=${f.value}${q ? `&q=${encodeURIComponent(q)}` : ""}`
            : `/admin/papers${q ? `?q=${encodeURIComponent(q)}` : ""}`;
          return (
            <Link
              key={f.label}
              href={href}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                active
                  ? "bg-[var(--accent)] text-white"
                  : "border border-[var(--line)] bg-white text-[var(--primary)]"
              }`}
            >
              {f.label}
            </Link>
          );
        })}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-[var(--line)] bg-[var(--background)] text-xs uppercase tracking-wide text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3">Paper</th>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Theme</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Decision</th>
              <th className="px-4 py-3">Submitted</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-[var(--muted)]"
                >
                  No papers match this filter.
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const badge = STATUS_LABEL[row.status] ?? {
                  label: row.status,
                  color: "text-gray-600 bg-gray-100",
                };
                const statusLabel =
                  row.status === "UNDER_REVIEW" ? "Shortlisted" : badge.label;
                const submitted =
                  typeof row.submittedAt === "string"
                    ? row.submittedAt
                    : row.submittedAt?.toISOString?.() ?? "";
                return (
                  <tr
                    key={row.paperId}
                    className="border-b border-[var(--line)] last:border-0 hover:bg-black/[0.02]"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/papers/${row.paperId}`}
                        className="font-semibold text-[var(--primary)] hover:text-[var(--accent)]"
                      >
                        {row.paperId}
                      </Link>
                      <p className="mt-0.5 max-w-xs truncate text-xs text-[var(--muted)]">
                        {row.title}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{row.authorName}</p>
                      <p className="text-xs text-[var(--muted)]">
                        {row.authorEmail}
                      </p>
                      <p className="text-[0.7rem] text-[var(--muted)]">
                        {row.conferenceId}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs">{row.theme}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[0.7rem] font-bold ${badge.color}`}
                      >
                        {statusLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <ScreeningActions paperId={row.paperId} status={row.status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--muted)]">
                      {submitted ? new Date(submitted).toLocaleString() : "—"}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
