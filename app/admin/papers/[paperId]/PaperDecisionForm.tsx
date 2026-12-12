"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updatePaperStatusAction } from "@/app/actions/admin";

function SubmitBtn({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-bold text-white disabled:opacity-60"
    >
      {pending ? "Saving…" : label}
    </button>
  );
}

export default function PaperDecisionForm({
  paperId,
  currentStatus,
  adminNotes,
  actions,
}: {
  paperId: string;
  currentStatus: string;
  adminNotes: string;
  actions: ReadonlyArray<{ status: string; label: string }>;
}) {
  const [state, formAction] = useActionState(updatePaperStatusAction, {});

  return (
    <form action={formAction} className="mt-3 space-y-3">
      <input type="hidden" name="paperId" value={paperId} />

      {state.error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {state.error}
        </p>
      ) : null}
      {state.success ? (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-xs font-medium text-green-700">
          {state.success}
        </p>
      ) : null}

      <div>
        <label className="mb-1 block text-xs font-semibold text-[var(--foreground)]">
          Status
        </label>
        <select
          name="status"
          defaultValue={currentStatus}
          className="w-full rounded-lg border border-[var(--line)] bg-[var(--background)] px-3 py-2 text-sm"
        >
          {actions.map((a) => (
            <option key={a.status} value={a.status}>
              {a.label}
            </option>
          ))}
          {!actions.some((a) => a.status === currentStatus) ? (
            <option value={currentStatus}>{currentStatus}</option>
          ) : null}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-[var(--foreground)]">
          Admin notes (visible on author dashboard)
        </label>
        <textarea
          name="adminNotes"
          defaultValue={adminNotes}
          rows={4}
          placeholder="Decision comments / revision instructions…"
          className="w-full rounded-lg border border-[var(--line)] bg-[var(--background)] px-3 py-2 text-sm"
        />
      </div>

      <SubmitBtn label="Save decision" />
    </form>
  );
}
