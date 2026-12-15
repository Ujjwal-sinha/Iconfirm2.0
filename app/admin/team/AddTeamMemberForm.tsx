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
      {pending ? "Adding…" : "Add to team"}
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
      <h3 className="text-sm font-bold text-[var(--primary)]">Add team emails</h3>
      <p className="mt-1 text-xs text-[var(--muted)]">
        Add one or many addresses. Each person signs in with the shared staff
        password and can shortlist or reject papers.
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

      <div className="mt-4 grid gap-3">
        <div>
          <label className="mb-1 block text-xs font-semibold">Emails</label>
          <textarea
            name="emails"
            required
            rows={5}
            placeholder={"anita@iitrpr.ac.in\nRaj Kumar, raj@university.edu\npriya@institute.ac.in"}
            className={inputClass}
          />
          <p className="mt-1 text-[0.7rem] text-[var(--muted)]">
            One address per line. You can also write Name, email on a line.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold">
              Name (optional, for a single email)
            </label>
            <input name="name" placeholder="Used only when one email is entered" className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Affiliation (optional)</label>
            <input
              name="affiliation"
              placeholder="Department / institute"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <SubmitBtn />
      </div>
    </form>
  );
}
