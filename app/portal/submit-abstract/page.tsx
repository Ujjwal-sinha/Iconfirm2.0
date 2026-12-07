"use client";

import type { Metadata } from "next";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { submitAbstractAction } from "@/app/actions/paper";
import { site } from "@/lib/content";

// Theme list from site config
const THEMES = site.themes.map((t: { name: string }) => t.name);

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-xl bg-[var(--accent)] px-8 py-3.5 font-bold text-white transition hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] disabled:opacity-60"
    >
      {pending ? "Submitting…" : "Submit Abstract"}
    </button>
  );
}

export default function SubmitAbstractPage() {
  const [state, formAction] = useActionState(submitAbstractAction, {});

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <Link
          href="/portal/dashboard"
          className="text-sm opacity-60 hover:opacity-100 transition-opacity"
        >
          ← Back to Dashboard
        </Link>
        <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
          Submit Abstract
        </h1>
        <p className="mt-1.5 text-sm opacity-60">
          A <strong>Paper ID</strong> (e.g. PAPER-2027-00001) will be generated
          automatically on submission. You can upload the full manuscript later
          at the camera-ready stage.
        </p>
      </div>

      {state.error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-6">
        {/* Paper Title */}
        <div>
          <label htmlFor="title" className="mb-1.5 block text-sm font-semibold">
            Paper Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            maxLength={300}
            placeholder="Effect of Microalloying on Phase Transformation Kinetics in HSS Steels"
            className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]"
          />
        </div>

        {/* Theme */}
        <div>
          <label htmlFor="theme" className="mb-1.5 block text-sm font-semibold">
            Conference Theme <span className="text-red-500">*</span>
          </label>
          <select
            id="theme"
            name="theme"
            required
            defaultValue=""
            className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]"
          >
            <option value="" disabled>
              Select a theme…
            </option>
            {THEMES.map((t: string) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Abstract */}
        <div>
          <label
            htmlFor="abstractText"
            className="mb-1.5 block text-sm font-semibold"
          >
            Abstract <span className="text-red-500">*</span>
          </label>
          <textarea
            id="abstractText"
            name="abstractText"
            required
            minLength={150}
            maxLength={3000}
            rows={10}
            placeholder="Provide a concise summary of your research including objectives, methodology, key results, and conclusions. (150 – 3,000 characters)"
            className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)] resize-y leading-relaxed"
          />
          <p className="mt-1.5 text-xs opacity-50">
            150 – 3,000 characters. No special formatting required.
          </p>
        </div>

        {/* Keywords */}
        <div>
          <label
            htmlFor="keywords"
            className="mb-1.5 block text-sm font-semibold"
          >
            Keywords{" "}
            <span className="text-xs font-normal opacity-50">(optional)</span>
          </label>
          <input
            id="keywords"
            name="keywords"
            type="text"
            maxLength={500}
            placeholder="phase transformation, microalloying, HSLA steels, thermodynamics"
            className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]"
          />
          <p className="mt-1.5 text-xs opacity-50">
            Comma-separated, up to 6 keywords.
          </p>
        </div>

        {/* Important note */}
        <div className="rounded-xl bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] border border-[color-mix(in_srgb,var(--accent)_20%,transparent)] px-5 py-4 text-sm leading-relaxed">
          <strong>Important:</strong>
          <ul className="mt-2 space-y-1 list-disc list-inside text-xs opacity-80">
            <li>Only one author (the presenting author) should submit the abstract.</li>
            <li>Co-authors should be listed in the full manuscript (uploaded later).</li>
            <li>Submission implies the work is original and not published elsewhere.</li>
            <li>Once submitted, the Paper ID cannot be changed.</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/portal/dashboard"
            className="rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] px-6 py-3.5 text-center text-sm font-semibold transition hover:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)]"
          >
            Cancel
          </Link>
          <SubmitBtn />
        </div>
      </form>
    </div>
  );
}
