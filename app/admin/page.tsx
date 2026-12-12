import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/src/prisma/db";

export const metadata: Metadata = { title: "Overview" };
export const instant = false;

type CountRow = { count: number };

async function countSql(sqlFragment: ReturnType<typeof db.raw.sql>): Promise<number> {
  const rows = await db.query(
    sqlFragment.returnsRow({ count: "pg/int8@1" }).build()
  );
  return Number((rows[0] as CountRow | undefined)?.count ?? 0);
}

export default async function AdminHomePage() {
  const [users, papers, submitted, underReview, accepted, rejected, revision] =
    await Promise.all([
      countSql(db.raw.sql`SELECT COUNT(*)::bigint AS count FROM "User"`),
      countSql(db.raw.sql`SELECT COUNT(*)::bigint AS count FROM "Paper"`),
      countSql(
        db.raw.sql`SELECT COUNT(*)::bigint AS count FROM "Paper" WHERE "status" = 'SUBMITTED'`
      ),
      countSql(
        db.raw.sql`SELECT COUNT(*)::bigint AS count FROM "Paper" WHERE "status" = 'UNDER_REVIEW'`
      ),
      countSql(
        db.raw.sql`SELECT COUNT(*)::bigint AS count FROM "Paper" WHERE "status" = 'ACCEPTED'`
      ),
      countSql(
        db.raw.sql`SELECT COUNT(*)::bigint AS count FROM "Paper" WHERE "status" = 'REJECTED'`
      ),
      countSql(
        db.raw.sql`SELECT COUNT(*)::bigint AS count FROM "Paper" WHERE "status" = 'REVISION_REQUIRED'`
      ),
    ]);

  const cards = [
    { label: "Users", value: users, href: "/admin/users" },
    { label: "All papers", value: papers, href: "/admin/papers" },
    { label: "Submitted (queue)", value: submitted, href: "/admin/papers?status=SUBMITTED" },
    { label: "Under review", value: underReview, href: "/admin/papers?status=UNDER_REVIEW" },
    { label: "Revision required", value: revision, href: "/admin/papers?status=REVISION_REQUIRED" },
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
