import type { Metadata } from "next";
import ComingSoon from "../_components/ComingSoon";

export const metadata: Metadata = { title: "Payments" };
export const instant = false;

export default function AdminPaymentsPage() {
  return (
    <ComingSoon
      title="Payments"
      blurb="Bank / UPI verification queue will appear here after registration & payment (Phase 3)."
    />
  );
}
