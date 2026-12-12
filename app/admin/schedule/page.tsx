import type { Metadata } from "next";
import ComingSoon from "../_components/ComingSoon";

export const metadata: Metadata = { title: "Schedule" };
export const instant = false;

export default function AdminSchedulePage() {
  return (
    <ComingSoon
      title="Presentation schedule"
      blurb="Assign presentation slots after camera-ready approval (Phase 4)."
    />
  );
}
