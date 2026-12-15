import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { auth } from "@/auth";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/src/prisma/db";

export const metadata: Metadata = { title: "Users" };
export const instant = false;

type UserRow = {
  id: string;
  email: string;
  name: string;
  role: string;
  affiliation: string | null;
  createdAt: Date | string;
  conferenceId: string | null;
};

export default async function AdminUsersPage() {
  await connection();
  await requireAdmin();
  const session = await auth();
  const isFullAdmin = session?.user?.role === "ADMIN";

  const rows = (await db.query(
    db.raw.sql`
      SELECT
        u."id",
        u."email",
        u."name",
        u."role",
        COALESCE(u."affiliation", '') AS "affiliation",
        u."createdAt",
        COALESCE(pt."conferenceId", '') AS "conferenceId"
      FROM "User" u
      LEFT JOIN "Participant" pt ON pt."userId" = u."id"
      ORDER BY
        CASE u."role"
          WHEN 'ADMIN' THEN 0
          WHEN 'SUBADMIN' THEN 1
          WHEN 'REVIEWER' THEN 2
          ELSE 3
        END,
        u."createdAt" DESC
      LIMIT 500
    `
      .returnsRow({
        id: "pg/text@1",
        email: "pg/text@1",
        name: "pg/text@1",
        role: "pg/text@1",
        affiliation: "pg/text@1",
        createdAt: "pg/timestamptz-date@1",
        conferenceId: "pg/text@1",
      })
      .build()
  )) as UserRow[];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="display-font text-xl font-bold text-[var(--primary)]">
            Users
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {rows.length} account{rows.length === 1 ? "" : "s"}
          </p>
        </div>
        {isFullAdmin ? (
          <Link
            href="/admin/subadmins"
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white"
          >
            Manage Subadmins
          </Link>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-[var(--line)] bg-[var(--background)] text-xs uppercase tracking-wide text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Conference ID</th>
              <th className="px-4 py-3">Joined</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const joined =
                typeof row.createdAt === "string"
                  ? row.createdAt
                  : row.createdAt?.toISOString?.() ?? "";
              const roleColor =
                row.role === "ADMIN"
                  ? "bg-[var(--accent-soft)] text-[var(--primary)]"
                  : row.role === "SUBADMIN"
                    ? "bg-indigo-50 text-indigo-800"
                    : "bg-black/[0.05] text-[var(--primary)]";
              return (
                <tr
                  key={row.id}
                  className="border-b border-[var(--line)] last:border-0"
                >
                  <td className="px-4 py-3">
                    <p className="font-semibold">{row.name}</p>
                    <p className="text-xs text-[var(--muted)]">
                      {row.affiliation || "—"}
                    </p>
                  </td>
                  <td className="px-4 py-3">{row.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[0.7rem] font-bold ${roleColor}`}
                    >
                      {row.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {row.conferenceId || "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-[var(--muted)]">
                    {joined ? new Date(joined).toLocaleDateString() : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
