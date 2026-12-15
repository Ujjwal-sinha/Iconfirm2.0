import type { Metadata } from "next";
import Link from "next/link";
import { requirePaperAccess } from "@/lib/admin";
import { logoutAction } from "@/app/actions/auth";
import { site } from "@/lib/content";

export const instant = false;

export const metadata: Metadata = {
  title: {
    default: `Admin | ${site.shortName}`,
    template: `%s | Admin | ${site.shortName}`,
  },
};

const staffNav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/papers", label: "Papers" },
  { href: "/admin/team", label: "Team" },
  { href: "/admin/payments", label: "Payments" },
  { href: "/admin/registrations", label: "Registrations" },
  { href: "/admin/schedule", label: "Schedule" },
  { href: "/admin/certificates", label: "Certificates" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/subadmins", label: "Subadmins" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requirePaperAccess();
  const isTeam = session.user.role === "REVIEWER";
  const nav = isTeam
    ? [{ href: "/admin/papers", label: "Papers" }]
    : session.user.role === "ADMIN"
      ? staffNav
      : staffNav.filter((item) => item.href !== "/admin/team" && item.href !== "/admin/subadmins");

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[var(--background)]">
      <div className="border-b border-[var(--line)] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-wider text-[var(--accent)]">
                Admin Console
              </p>
              <h1 className="display-font text-lg font-bold text-[var(--primary)]">
                {site.shortName}
              </h1>
              <p className="text-xs text-[var(--muted)]">
                Signed in as {session.user.email}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--primary)] hover:bg-black/[0.03]"
              >
                ← Site
              </Link>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-bold text-white"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
          <nav className="flex flex-wrap gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--primary)]/80 hover:bg-black/[0.05]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
    </div>
  );
}
