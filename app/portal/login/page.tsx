"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { loginAction } from "@/app/actions/auth";

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-[var(--accent)] px-6 py-3.5 font-bold text-white transition hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] disabled:opacity-60"
    >
      {pending ? "Signing in…" : "Sign In"}
    </button>
  );
}

export default function LoginPage() {
  const [state, formAction] = useActionState(loginAction, {});

  return (
    <div className="flex min-h-[calc(100dvh-8rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="rounded-2xl border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[color-mix(in_srgb,var(--background)_98%,var(--foreground)_2%)] p-8 shadow-sm">
          <div className="mb-6 text-center">
            <h1 className="font-display text-2xl font-bold">Author Sign In</h1>
            <p className="mt-1.5 text-sm opacity-60">
              Access your iConFIRM 2.0 author portal
            </p>
          </div>

          {state.error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
              {state.error}
            </div>
          )}

          <form action={formAction} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-semibold"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-semibold">
                  Password
                </label>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
                className="w-full rounded-xl border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_25%,transparent)]"
              />
            </div>

            <SubmitBtn />
          </form>

          <p className="mt-5 text-center text-sm opacity-60">
            Don&apos;t have an account?{" "}
            <Link
              href="/portal/signup"
              className="text-[var(--accent)] font-semibold hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>

        <p className="mt-4 text-center text-xs opacity-40">
          For technical issues, email{" "}
          <a
            href="mailto:iconfirm2.0@iitrpr.ac.in"
            className="underline underline-offset-2"
          >
            iconfirm2.0@iitrpr.ac.in
          </a>
        </p>
      </div>
    </div>
  );
}
