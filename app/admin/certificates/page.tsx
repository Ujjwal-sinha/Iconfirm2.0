import type { Metadata } from "next";
import ComingSoon from "../_components/ComingSoon";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Certificates" };
export const instant = false;

export default async function AdminCertificatesPage() {
  await requireAdmin();
  return (
    <ComingSoon
      title="Certificates"
      blurb="Issue and email certificates after attendance (Phase 4)."
    />
  );
}
