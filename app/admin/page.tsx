import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/src/prisma/db";

export const metadata: Metadata = { title: "Overview" };
export const instant = false;

async function count(query: string): Promise<number> {
  const rows = await db.query(
    db.raw.sql([query] as unknown as TemplateStringsArray).returnsRow({
      count: "pg/int8@1",
    }).build()
  );
  // Fallback path using parameterized queries below instead
  void rows;
  return 0;
}

async function countWhere(status?: string): Promise<number> {
  if (!status) {
    const rows = await db.query(
      db.raw.sql`SELECT COUNT(*)::bigint AS count FROM "Paper"`
        .returnsRow({ count: "pg/int8@1" })
        .build()
    );
    return Number((rows[0] as { count: number } | undefined)?.count ?? 0);
  }
  const rows = await db.query(
    db.raw.sql`SELECT COUNT(*)::bigint AS count FROM "Paper" WHERE "status" = ${status}`
      .returnsRow({ count: "pg/int8@1" })
      .build()
  );
  return Number((rows[0] as { count: number } | undefined)?.count ?? 0);
}

export default async function AdminHomePage() {
  void count; // keep helper unused path quiet if tree-shaken

  const [usersRows, papers, submitted, underReview, accepted, rejected, revision] =
    await Promise.all([
      db.query(
        db.raw.sql`SELECT COUNT(*)::bigint AS count FROM "User"`
          .returnsRow({ count: "pg/int8@1" })
          .build()
      ),
      countWhere(),
      countWhere("SUBMITTED"),
      countWhere("UNDER_REVIEW"),
      countWhere("ACCEPTED"),
      countWhere("REJECTED"),
      countWhere("REVISION_REQUIRED"),
    ]);

  const users = Number(
    (usersRows[0] as { count: number } | undefined)?.count ?? 0
  );

  const cards = [
    { label: "Users", value: users, href: "/admin/users" },
    { label: "All papers", value: papers, href: "/admin/papers" },
    {
      label: "Submitted (queue)",
      value: submitted,
      href: "/admin/papers?status=SUBMITTED",
    },
    {
      label: "Under review",
      value: underReview,
      href: "/admin/papers?status=UNDER_REVIEW",
    },
    {
      label: "Revision required",
      value: revision,
      href: "/admin/papers?status=REVISION_REQUIRED",
    },
    { label: "Accepted", value: accepted, href: "/admin/papers?status=ACCEPTED" },
    { label: "Rejected", value: rejected, href: "/admin/papers?status=REJECTED" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="display-font text-xl font-bold text-[var(--primary)]">
          Overview
        </h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Screen abstracts, assign decisions, and manage conference operations.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border border-[var(--line)] bg-white p-4 shadow-sm transition hover:border-[var(--accent)]"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
              {card.label}
            </p>
            <p className="mt-2 text-3xl font-bold text-[var(--primary)]">
              {card.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
        <h3 className="font-bold text-[var(--primary)]">Quick actions</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href="/admin/papers?status=SUBMITTED"
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white"
          >
            Open screening queue
          </Link>
          <Link
            href="/admin/users"
            className="rounded-lg border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--primary)]"
          >
            Manage users
          </Link>
        </div>
      </div>
    </div>
  );
}
