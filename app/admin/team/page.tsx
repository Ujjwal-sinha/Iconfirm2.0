import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { requireFullAdmin } from "@/lib/admin";
import { db } from "@/src/prisma/db";
import AddTeamMemberForm from "./AddTeamMemberForm";

export const metadata: Metadata = { title: "Team" };
export const instant = false;

type TeamRow = {
  id: string;
  email: string;
  name: string;
  affiliation: string;
  createdAt: Date | string;
};

export default async function AdminTeamPage() {
  await connection();
  await requireFullAdmin();

  const rows = (await db.query(
    db.raw.sql`
      SELECT
        u."id",
        u."email",
        u."name",
        COALESCE(u."affiliation", '') AS "affiliation",
        u."createdAt"
      FROM "User" u
      WHERE u."role" = 'REVIEWER'
      ORDER BY u."createdAt" DESC
      LIMIT 200
    `
      .returnsRow({
        id: "pg/text@1",
        email: "pg/text@1",
        name: "pg/text@1",
        affiliation: "pg/text@1",
        createdAt: "pg/timestamptz-date@1",
      })
      .build()
  )) as TeamRow[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="display-font text-xl font-bold text-[var(--primary)]">
            Screening team
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[var(--muted)]">
            Add people who shortlist or reject submitted papers. Shortlist marks a
            paper under review. Reject closes it.
          </p>
        </div>
        <Link
          href="/admin/papers"
          className="text-xs font-semibold text-[var(--accent)] hover:underline"
        >
          Open paper queue →
        </Link>
      </div>

      <AddTeamMemberForm />

      <section className="space-y-3">
        <h3 className="text-sm font-bold text-[var(--primary)]">
          Team members ({rows.length})
        </h3>
        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-[var(--line)] bg-[var(--background)] text-xs uppercase tracking-wide text-[var(--muted)]">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Affiliation</th>
                <th className="px-4 py-3">Added</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-[var(--muted)]">
                    No team members yet.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="border-b border-[var(--line)] last:border-0">
                    <td className="px-4 py-3 font-medium">{row.name}</td>
                    <td className="px-4 py-3">{row.email}</td>
                    <td className="px-4 py-3 text-[var(--muted)]">{row.affiliation || "—"}</td>
                    <td className="px-4 py-3 text-xs text-[var(--muted)]">
                      {new Date(row.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
