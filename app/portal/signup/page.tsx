"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { signupAction } from "@/app/actions/auth";
import { site } from "@/lib/content";

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-[var(--accent)] px-6 py-3.5 font-bold text-white transition hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] disabled:opacity-60"
    >
      {pending ? "Creating Account…" : "Create Account →"}
    </button>
  );
}

export default function SignupPage() {
  const [state, formAction] = useActionState(signupAction, {});

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col lg:flex-row">

      {/* ── Left panel — conference identity ───────────────────────── */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-[var(--primary)] px-8 py-10 text-white lg:w-[42%] lg:px-12 lg:py-14">

        {/* Background texture */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #fff 0, transparent 60%), radial-gradient(circle at 80% 20%, #b8860b 0, transparent 55%)" }} />

        <div className="relative z-10">
          {/* Conference name */}
          <div className="mb-8">
            <p className="mb-1 text-xs font-bold tracking-[0.2em] uppercase text-white/50">
              Author Portal
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              <span className="text-[var(--accent)]">iCon</span>FIRM 2.0
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              {site.fullName}
            </p>
          </div>

          {/* Conference details */}
          <div className="mb-8 space-y-3">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-[var(--accent)]">📅</span>
              <div>
                <p className="text-sm font-bold">{site.dates}</p>
                <p className="text-xs text-white/60">Conference Dates</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-[var(--accent)]">📍</span>
              <div>
                <p className="text-sm font-bold">{site.venueShort}</p>
                <p className="text-xs text-white/60">Venue</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-[var(--accent)]">🏛️</span>
              <div>
                <p className="text-sm font-bold">{site.departmentShort}</p>
                <p className="text-xs text-white/60">Organised by</p>
              </div>
            </div>
          </div>

          {/* What you get */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="mb-3 text-xs font-bold tracking-[0.15em] uppercase text-[var(--accent)]">
              After Registration
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[var(--accent)]">✓</span>
                Unique <strong className="text-white">Conference ID</strong> (e.g. ICONFIRM-2027-AB1234)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[var(--accent)]">✓</span>
                Submit abstracts &amp; track review status
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[var(--accent)]">✓</span>
                Each accepted paper gets a unique <strong className="text-white">Paper ID</strong>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-[var(--accent)]">✓</span>
                Complete registration &amp; upload camera-ready
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom label */}
        <p className="relative z-10 mt-8 text-xs text-white/35 lg:mt-0">
          {site.website}
        </p>
      </div>

      {/* ── Right panel — signup form ───────────────────────────────── */}
      <div className="flex flex-1 items-start justify-center px-5 py-10 lg:items-center lg:px-10 xl:px-16">
        <div className="w-full max-w-md">

          <div className="mb-7">
            <h1 className="font-display text-2xl font-bold text-[var(--primary)] sm:text-3xl">
              Create Account
            </h1>
            <p className="mt-1.5 text-sm text-[#1d1d1f]/55">
              Register to submit your abstract to {site.shortName}
            </p>
          </div>

          {state.error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {state.error}
            </div>
          )}

          <form action={formAction} className="space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-[var(--primary)]">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name" name="name" type="text" autoComplete="name"
                required placeholder="Dr. Jane Smith"
                className="w-full rounded-xl border border-black/[0.12] bg-white px-4 py-3 text-sm text-[var(--primary)] outline-none placeholder:text-[#1d1d1f]/30 transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_20%,transparent)]"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[var(--primary)]">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email" name="email" type="email" autoComplete="email"
                required placeholder="you@university.edu"
                className="w-full rounded-xl border border-black/[0.12] bg-white px-4 py-3 text-sm text-[var(--primary)] outline-none placeholder:text-[#1d1d1f]/30 transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_20%,transparent)]"
              />
            </div>

            {/* Institution + Phone — side by side on sm+ */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="affiliation" className="mb-1.5 block text-sm font-semibold text-[var(--primary)]">
                  Institution
                </label>
                <input
                  id="affiliation" name="affiliation" type="text" autoComplete="organization"
                  placeholder="IIT Ropar / TATA Steel"
                  className="w-full rounded-xl border border-black/[0.12] bg-white px-4 py-3 text-sm text-[var(--primary)] outline-none placeholder:text-[#1d1d1f]/30 transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_20%,transparent)]"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-[var(--primary)]">
                  Phone
                </label>
                <input
                  id="phone" name="phone" type="tel" autoComplete="tel"
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-black/[0.12] bg-white px-4 py-3 text-sm text-[var(--primary)] outline-none placeholder:text-[#1d1d1f]/30 transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_20%,transparent)]"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-[var(--primary)]">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                id="password" name="password" type="password" autoComplete="new-password"
                required minLength={8} placeholder="Minimum 8 characters"
                className="w-full rounded-xl border border-black/[0.12] bg-white px-4 py-3 text-sm text-[var(--primary)] outline-none placeholder:text-[#1d1d1f]/30 transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_20%,transparent)]"
              />
            </div>

            <SubmitBtn />
          </form>

          <p className="mt-5 text-center text-sm text-[#1d1d1f]/50">
            Already have an account?{" "}
            <Link href="/portal/login" className="font-semibold text-[var(--accent)] hover:underline">
              Sign In
            </Link>
          </p>

          <p className="mt-6 text-center text-xs text-[#1d1d1f]/35">
            For technical support:{" "}
            <a href={`mailto:${site.email}`} className="underline underline-offset-2">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
