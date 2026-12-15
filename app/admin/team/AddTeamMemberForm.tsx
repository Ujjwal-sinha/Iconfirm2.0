"use client";

import { useState } from "react";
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

type Row = { id: number; name: string; email: string };

export default function AddTeamMemberForm() {
  const [state, formAction] = useActionState(createTeamMemberAction, {});
  const [rows, setRows] = useState<Row[]>([{ id: 1, name: "", email: "" }]);
  const [nextId, setNextId] = useState(2);

  function addRow() {
    setRows((current) => [...current, { id: nextId, name: "", email: "" }]);
    setNextId((id) => id + 1);
  }

  function updateRow(id: number, field: "name" | "email", value: string) {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  }

  function removeRow(id: number) {
    setRows((current) => (current.length === 1 ? current : current.filter((row) => row.id !== id)));
  }

  const packedEmails = rows
    .map((row) => {
      const email = row.email.trim();
      const name = row.name.trim();
      if (!email) return "";
      return name ? `${name}, ${email}` : email;
    })
    .filter(Boolean)
    .join("\n");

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

      <input type="hidden" name="emails" value={packedEmails} />

      <div className="mt-4 space-y-3">
        {rows.map((row, index) => (
          <div key={row.id} className="grid gap-2 sm:grid-cols-[1fr_1.2fr_auto] sm:items-end">
            <div>
              <label className="mb-1 block text-xs font-semibold">
                Name {rows.length > 1 ? index + 1 : ""}
              </label>
              <input
                value={row.name}
                onChange={(event) => updateRow(row.id, "name", event.target.value)}
                placeholder="Optional"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Email</label>
              <input
                type="email"
                required={index === 0}
                value={row.email}
                onChange={(event) => updateRow(row.id, "email", event.target.value)}
                placeholder="name@university.edu"
                className={inputClass}
              />
            </div>
            <button
              type="button"
              onClick={() => removeRow(row.id)}
              disabled={rows.length === 1}
              className="rounded-lg border border-[var(--line)] px-3 py-2 text-xs font-semibold text-[var(--muted)] disabled:opacity-40"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addRow}
          className="rounded-lg border border-[var(--accent)] px-3 py-2 text-sm font-bold text-[var(--accent)]"
        >
          + Add email
        </button>

        <div>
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
