"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { signupAction } from "@/app/actions/auth";

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-[var(--accent)] px-6 py-3.5 font-bold text-white transition hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] disabled:opacity-60"
    >
      {pending ? "Creating Account…" : "Create Account"}
    </button>
  );
}

export default function SignupPage() {
  const [state, formAction] = useActionState(signupAction, {});

  return (
    <div className="flex min-h-[calc(100dvh-8rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg">
        {/* Card */}
        <div className="rounded-2xl border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[color-mix(in_srgb,var(--background)_98%,var(--foreground)_2%)] p-8 shadow-sm">
          <div className="mb-6 text-center">
            <h1 className="font-display text-2xl font-bold">Create Account</h1>
            <p className="mt-1.5 text-sm opacity-60">
              Register to submit your abstract to iConFIRM 2.0
            </p>
          </div>

          {state.error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
              {state.error}
            </div>
          )}

          <form action={formAction} className="space-y-5">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Dr. Jane Smith"
                className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@university.edu"
                className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]"
              />
            </div>

            {/* Institution / Affiliation */}
            <div>
              <label htmlFor="affiliation" className="mb-1.5 block text-sm font-semibold">
                Institution / Affiliation
              </label>
              <input
                id="affiliation"
                name="affiliation"
                type="text"
                autoComplete="organization"
                placeholder="IIT Ropar / TATA Steel / …"
                className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-semibold">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                placeholder="Minimum 8 characters"
                className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]"
              />
              <p className="mt-1.5 text-xs opacity-50">
                Must be at least 8 characters. Use a strong password.
              </p>
            </div>

            {/* Info box */}
            <div className="rounded-xl bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] border border-[color-mix(in_srgb,var(--accent)_20%,transparent)] px-4 py-3 text-xs leading-relaxed">
              <strong>After registration</strong>, you will receive a unique{" "}
              <strong>Conference ID</strong> (e.g. ICONFIRM-2027-AB1234). This ID
              is permanent and links all your submissions.
            </div>

            <SubmitBtn />
          </form>

          <p className="mt-5 text-center text-sm opacity-60">
            Already have an account?{" "}
            <Link
              href="/portal/login"
              className="text-[var(--accent)] font-semibold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>

        <p className="mt-4 text-center text-xs opacity-40">
          By registering, you agree to submit authentic, original research.
        </p>
      </div>
    </div>
  );
}
