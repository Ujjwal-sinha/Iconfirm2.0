import type { Metadata } from "next";
import ComingSoon from "../_components/ComingSoon";

export const metadata: Metadata = { title: "Certificates" };
export const instant = false;

export default function AdminCertificatesPage() {
  return (
    <ComingSoon
      title="Certificates"
      blurb="Issue and email certificates after attendance (Phase 4)."
    />
  );
}
