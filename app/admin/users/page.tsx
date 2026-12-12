import type { Metadata } from "next";
import { connection } from "next/server";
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
      ORDER BY u."createdAt" DESC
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
      <div>
        <h2 className="display-font text-xl font-bold text-[var(--primary)]">
          Users
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          {rows.length} account{rows.length === 1 ? "" : "s"}
        </p>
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
                    <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[0.7rem] font-bold">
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
