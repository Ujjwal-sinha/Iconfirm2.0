import type { Metadata } from "next";
import ComingSoon from "../_components/ComingSoon";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Payments" };
export const instant = false;

export default async function AdminPaymentsPage() {
  await requireAdmin();
  return (
    <ComingSoon
      title="Payments"
      blurb="Bank / UPI verification queue will appear here after registration & payment (Phase 3)."
    />
  );
}
