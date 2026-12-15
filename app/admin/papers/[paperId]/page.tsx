import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
import { db } from "@/src/prisma/db";
import {
  ADMIN_DECISION_ACTIONS,
  STATUS_LABEL,
} from "@/lib/paperStatus";
import PaperDecisionForm from "./PaperDecisionForm";
import ScreeningActions from "../ScreeningActions";

export const instant = false;

type PaperDetail = {
  id: string;
  paperId: string;
  title: string;
  theme: string;
  keywords: string | null;
  abstractText: string;
  status: string;
  adminNotes: string | null;
  submittedAt: Date | string;
  conferenceId: string;
  authorName: string;
  authorEmail: string;
  authorAffiliation: string | null;
  authorPhone: string | null;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ paperId: string }>;
}): Promise<Metadata> {
  const { paperId } = await params;
  return { title: paperId };
}

export default async function AdminPaperDetailPage({
  params,
}: {
  params: Promise<{ paperId: string }>;
}) {
  await connection();
  const session = await auth();
  const isTeam = session?.user?.role === "REVIEWER";

  const { paperId } = await params;

  const rows = (await db.query(
    db.raw.sql`
      SELECT
        p."id",
        p."paperId",
        p."title",
        p."theme",
        COALESCE(p."keywords", '') AS "keywords",
        p."abstractText",
        p."status",
        COALESCE(p."adminNotes", '') AS "adminNotes",
        p."submittedAt",
        pt."conferenceId",
        u."name" AS "authorName",
        u."email" AS "authorEmail",
        COALESCE(u."affiliation", '') AS "authorAffiliation",
        COALESCE(u."phone", '') AS "authorPhone"
      FROM "Paper" p
      JOIN "Participant" pt ON pt."id" = p."participantId"
      JOIN "User" u ON u."id" = pt."userId"
      WHERE p."paperId" = ${paperId}
      LIMIT 1
    `
      .returnsRow({
        id: "pg/text@1",
        paperId: "pg/text@1",
        title: "pg/text@1",
        theme: "pg/text@1",
        keywords: "pg/text@1",
        abstractText: "pg/text@1",
        status: "pg/text@1",
        adminNotes: "pg/text@1",
        submittedAt: "pg/timestamptz-date@1",
        conferenceId: "pg/text@1",
        authorName: "pg/text@1",
        authorEmail: "pg/text@1",
        authorAffiliation: "pg/text@1",
        authorPhone: "pg/text@1",
      })
      .build()
  )) as PaperDetail[];

  const paper = rows[0];
  if (!paper) notFound();

  const badge = STATUS_LABEL[paper.status] ?? {
    label: paper.status,
    color: "text-gray-600 bg-gray-100",
  };
  const submitted =
    typeof paper.submittedAt === "string"
      ? paper.submittedAt
      : paper.submittedAt?.toISOString?.() ?? "";

  return (
    <div className="space-y-5">
      <div>
        <Link
          href="/admin/papers"
          className="text-xs font-semibold text-[var(--accent)] hover:underline"
        >
          ← Back to papers
        </Link>
        <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-sm font-bold text-[var(--primary)]">
              {paper.paperId}
            </p>
            <h2 className="display-font mt-1 max-w-3xl text-xl font-bold text-[var(--primary)]">
              {paper.title}
            </h2>
          </div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${badge.color}`}
          >
            {badge.label}
          </span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-[var(--line)] bg-white p-5">
          <h3 className="text-sm font-bold text-[var(--primary)]">Abstract</h3>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[var(--foreground)]/90">
            {paper.abstractText}
          </p>
          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold text-[var(--muted)]">Theme</dt>
              <dd>{paper.theme}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--muted)]">
                Keywords
              </dt>
              <dd>{paper.keywords || "—"}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--muted)]">
                Submitted
              </dt>
              <dd>{submitted ? new Date(submitted).toLocaleString() : "—"}</dd>
            </div>
          </dl>
        </section>

        <div className="space-y-4">
          <section className="rounded-2xl border border-[var(--line)] bg-white p-5">
            <h3 className="text-sm font-bold text-[var(--primary)]">Author</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-xs text-[var(--muted)]">Name</dt>
                <dd className="font-semibold">{paper.authorName}</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--muted)]">Email</dt>
                <dd>{paper.authorEmail}</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--muted)]">Conference ID</dt>
                <dd className="font-mono text-xs">{paper.conferenceId}</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--muted)]">Affiliation</dt>
                <dd>{paper.authorAffiliation || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--muted)]">Phone</dt>
                <dd>{paper.authorPhone || "—"}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-[var(--line)] bg-white p-5">
            <h3 className="text-sm font-bold text-[var(--primary)]">
              Shortlist or reject
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              The author is emailed this paper’s title and Paper ID. While testing, that mail is delivered to the test inbox.
            </p>
            <div className="mt-3">
              <ScreeningActions paperId={paper.paperId} status={paper.status} />
            </div>
            {isTeam ? null : (
              <p className="mt-4 text-xs font-semibold text-[var(--muted)]">
                Other decisions
              </p>
            )}
            <PaperDecisionForm
              paperId={paper.paperId}
              currentStatus={paper.status}
              adminNotes={paper.adminNotes ?? ""}
              actions={
                isTeam
                  ? [
                      { status: "UNDER_REVIEW", label: "Shortlist" },
                      { status: "REJECTED", label: "Reject" },
                    ]
                  : [...ADMIN_DECISION_ACTIONS]
              }
            />
          </section>
        </div>
      </div>
    </div>
  );
}
