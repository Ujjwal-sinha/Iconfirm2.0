import type { Metadata } from "next";
import ComingSoon from "../_components/ComingSoon";

export const metadata: Metadata = { title: "Registrations" };
export const instant = false;

export default function AdminRegistrationsPage() {
  return (
    <ComingSoon
      title="Registrations"
      blurb="Accepted-author registration records and fee categories will be listed here (Phase 3)."
    />
  );
}
