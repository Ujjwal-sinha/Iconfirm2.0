"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { screenPaperAction } from "@/app/actions/admin";

function DecisionButton({
  label,
  tone,
  disabled,
}: {
  label: string;
  tone: "shortlist" | "reject";
  disabled?: boolean;
}) {
  const { pending } = useFormStatus();
  const className =
    tone === "shortlist"
      ? "rounded-md bg-[var(--primary)] px-2.5 py-1 text-[0.7rem] font-bold text-white disabled:opacity-50"
      : "rounded-md border border-red-200 bg-white px-2.5 py-1 text-[0.7rem] font-bold text-red-700 disabled:opacity-50";
  return (
    <button type="submit" disabled={pending || disabled} className={className}>
      {pending ? "…" : label}
    </button>
  );
}

export default function ScreeningActions({
  paperId,
  status,
}: {
  paperId: string;
  status: string;
}) {
  const [state, formAction] = useActionState(screenPaperAction, {});

  return (
    <div className="flex flex-col items-start gap-1">
      <div className="flex flex-wrap gap-1.5">
        <form action={formAction}>
          <input type="hidden" name="paperId" value={paperId} />
          <input type="hidden" name="status" value="UNDER_REVIEW" />
          <DecisionButton
            label={status === "UNDER_REVIEW" ? "Shortlisted" : "Shortlist"}
            tone="shortlist"
            disabled={status === "UNDER_REVIEW"}
          />
        </form>
        <form action={formAction}>
          <input type="hidden" name="paperId" value={paperId} />
          <input type="hidden" name="status" value="REJECTED" />
          <DecisionButton
            label={status === "REJECTED" ? "Rejected" : "Reject"}
            tone="reject"
            disabled={status === "REJECTED"}
          />
        </form>
      </div>
      {state.error ? (
        <p className="text-[0.65rem] font-medium text-red-700">{state.error}</p>
      ) : null}
      {state.success ? (
        <p className="text-[0.65rem] font-medium text-green-700">{state.success}</p>
      ) : null}
    </div>
  );
}
