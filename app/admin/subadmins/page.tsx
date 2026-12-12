import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { auth } from "@/auth";
import { requireFullAdmin } from "@/lib/admin";
import { db } from "@/src/prisma/db";
import AddSubadminForm from "./AddSubadminForm";

export const metadata: Metadata = { title: "Subadmins" };
export const instant = false;

type SubadminRow = {
  id: string;
  email: string;
  name: string;
  affiliation: string;
  createdAt: Date | string;
};

export default async function AdminSubadminsPage() {
  await connection();
  await requireFullAdmin();
  const session = await auth();

  const rows = (await db.query(
    db.raw.sql`
      SELECT
        u."id",
        u."email",
        u."name",
        COALESCE(u."affiliation", '') AS "affiliation",
        u."createdAt"
      FROM "User" u
      WHERE u."role" = 'SUBADMIN'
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
  )) as SubadminRow[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="display-font text-xl font-bold text-[var(--primary)]">
            Subadmins
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Manage staff accounts that can screen papers. Signed in as{" "}
            {session?.user?.email}
          </p>
        </div>
        <Link
          href="/admin/users"
          className="text-xs font-semibold text-[var(--accent)] hover:underline"
        >
          View all users →
        </Link>
      </div>

      <AddSubadminForm />

      <section className="space-y-3">
        <h3 className="text-sm font-bold text-[var(--primary)]">
          Current subadmins ({rows.length})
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
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-[var(--muted)]"
                  >
                    No subadmins yet. Create one above.
                  </td>
                </tr>
              ) : (
                rows.map((row) => {
                  const joined =
                    typeof row.createdAt === "string"
                      ? row.createdAt
                      : row.createdAt?.toISOString?.() ?? "";
                  return (
                    <tr
                      key={row.id}
                      className="border-b border-[var(--line)] last:border-0"
                    >
                      <td className="px-4 py-3 font-semibold">{row.name}</td>
                      <td className="px-4 py-3">{row.email}</td>
                      <td className="px-4 py-3 text-[var(--muted)]">
                        {row.affiliation || "—"}
                      </td>
                      <td className="px-4 py-3 text-xs text-[var(--muted)]">
                        {joined ? new Date(joined).toLocaleDateString() : "—"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
