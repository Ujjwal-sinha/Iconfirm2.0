import { auth } from "@/auth";
import { connection } from "next/server";
import { redirect } from "next/navigation";

export function isStaffRole(role?: string | null) {
  return role === "ADMIN" || role === "SUBADMIN";
}

export async function requireAdmin() {
  // Admin pages hit the DB — force request-time rendering (no prerender)
  await connection();

  const session = await auth();
  if (!session?.user?.id) {
    redirect("/portal/login?callbackUrl=/admin");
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
