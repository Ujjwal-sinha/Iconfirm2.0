"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createTeamMemberAction } from "@/app/actions/admin";

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white disabled:opacity-60"
    >
      {pending ? "Adding…" : "Add team member"}
    </button>
  );
}

const inputClass =
  "w-full rounded-lg border border-[var(--line)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]";

export default function AddTeamMemberForm() {
  const [state, formAction] = useActionState(createTeamMemberAction, {});

  return (
    <form
      action={formAction}
      className="rounded-2xl border border-[var(--line)] bg-white p-5 shadow-sm"
    >
      <h3 className="text-sm font-bold text-[var(--primary)]">Add team member</h3>
      <p className="mt-1 text-xs text-[var(--muted)]">
        They sign in with the shared staff password and can shortlist or reject
        papers. They cannot manage users or other admin sections.
      </p>

      {state.error ? (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {state.error}
        </p>
      ) : null}
      {state.success ? (
        <p className="mt-3 rounded-lg bg-green-50 px-3 py-2 text-xs font-medium text-green-700">
          {state.success}
        </p>
      ) : null}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold">Full name</label>
          <input name="name" required placeholder="Team member name" className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold">Email</label>
          <input
            name="email"
            type="email"
            required
            placeholder="name@iitrpr.ac.in"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold">Affiliation (optional)</label>
          <input
            name="affiliation"
            placeholder="Department / institute"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <SubmitBtn />
      </div>
    </form>
  );
}
