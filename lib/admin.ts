import { auth } from "@/auth";
import { connection } from "next/server";
import { redirect } from "next/navigation";

export function isStaffRole(role?: string | null) {
  return role === "ADMIN" || role === "SUBADMIN";
}

/** Screening team members. They can shortlist or reject papers only. */
export function isTeamRole(role?: string | null) {
  return role === "REVIEWER";
}

export function canScreenPapers(role?: string | null) {
  return isStaffRole(role) || isTeamRole(role);
}

export async function requirePaperAccess() {
  await connection();

  const session = await auth();
  if (!session?.user?.id) {
    redirect("/portal/login?callbackUrl=/admin/papers");
  }
  if (!canScreenPapers(session.user.role)) {
    redirect("/portal/dashboard");
  }
  return session;
}

export async function requireAdmin() {
  // Admin pages hit the DB — force request-time rendering (no prerender)
  await connection();

  const session = await auth();
  if (!session?.user?.id) {
    redirect("/portal/login?callbackUrl=/admin");
  }
  if (isTeamRole(session.user.role)) {
    redirect("/admin/papers");
  }
  if (!isStaffRole(session.user.role)) {
    redirect("/portal/dashboard");
  }
  return session;
}

/** Full admin only (can manage users / create subadmins). */
export async function requireFullAdmin() {
  const session = await requireAdmin();
  if (session.user.role !== "ADMIN") {
    redirect("/admin");
  }
  return session;
}
