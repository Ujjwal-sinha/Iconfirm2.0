import type { Metadata } from "next";
import ComingSoon from "../_components/ComingSoon";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Schedule" };
export const instant = false;

export default async function AdminSchedulePage() {
  await requireAdmin();
  return (
    <ComingSoon
      title="Presentation schedule"
      blurb="Assign presentation slots after camera-ready approval (Phase 4)."
    />
  );
}
