import { auth } from "@/auth";
import { redirect } from "next/navigation";

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/portal/login?callbackUrl=/admin");
  }
  if (session.user.role !== "ADMIN") {
    redirect("/portal/dashboard");
  }
  return session;
}
