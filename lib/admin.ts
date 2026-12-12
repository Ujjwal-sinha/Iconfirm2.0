import { auth } from "@/auth";
import { connection } from "next/server";
import { redirect } from "next/navigation";

export async function requireAdmin() {
  // Admin pages hit the DB — force request-time rendering (no prerender)
  await connection();

  const session = await auth();
  if (!session?.user?.id) {
    redirect("/portal/login?callbackUrl=/admin");
  }
  if (session.user.role !== "ADMIN") {
    redirect("/portal/dashboard");
  }
  return session;
}
