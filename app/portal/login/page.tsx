"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { loginAction } from "@/app/actions/auth";

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] disabled:opacity-60 shadow-sm"
    >
      {pending ? "Signing in…" : "Sign In"}
    </button>
  );
}

export default function LoginPage() {
  const [state, formAction] = useActionState(loginAction, {});

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-4">
      <div className="w-full max-w-sm">

        {/* Badge */}
        <div className="mb-2 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3 py-0.5 text-[0.65rem] font-bold tracking-wide text-[var(--primary)] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Author Portal · iConFIRM 2.0
          </span>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-[var(--line)] bg-white px-6 py-5 shadow-[0_4px_24px_rgba(10,61,98,0.08)]">
          <div className="mb-4 flex flex-col items-center gap-2 text-center">
            <BrandLogo
              src="/brand/iconfirm-hero.png"
              size={56}
              className="h-12 w-12 object-contain"
              priority
            />
            <div>
              <h1 className="display-font text-[1.1rem] font-bold text-[var(--primary)]">Welcome back</h1>
              <p className="mt-0.5 text-[0.72rem] text-[var(--muted)]">
                Sign in to your <span className="font-semibold text-[var(--primary)]">iConFIRM 2.0</span> account
              </p>
            </div>
          </div>

          {state.error && (
            <div className="mb-3 rounded-lg border border-red-100 bg-red-50 px-3 py-1.5 text-[0.75rem] font-medium text-red-700">
              {state.error}
            </div>
          )}

          <form action={formAction} className="space-y-3">
            <div>
              <label htmlFor="email" className="mb-1 block text-[0.72rem] font-semibold text-[var(--foreground)]">Email Address</label>
              <input
                id="email" name="email" type="email" autoComplete="email" required
                placeholder="you@university.edu"
                className="w-full rounded-lg border border-[var(--line)] bg-[var(--background)] px-3 py-2 text-[0.8125rem] outline-none placeholder:text-[var(--muted)]/55 transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_18%,transparent)]"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1 block text-[0.72rem] font-semibold text-[var(--foreground)]">Password</label>
              <input
                id="password" name="password" type="password" autoComplete="current-password" required
                placeholder="••••••••"
                className="w-full rounded-lg border border-[var(--line)] bg-[var(--background)] px-3 py-2 text-[0.8125rem] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_18%,transparent)]"
              />
            </div>

            <div className="text-right">
              <Link
                href="/portal/forgot-password"
                className="text-[0.72rem] font-semibold text-[var(--accent)] underline-offset-2 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <SubmitBtn />
          </form>

          <p className="mt-3 text-center text-[0.72rem] text-[var(--muted)]">
            Don&apos;t have an account?{" "}
            <Link href="/portal/signup" className="font-semibold text-[var(--accent)] underline-offset-2 hover:underline">Create Account</Link>
          </p>
        </div>

        <p className="mt-2 text-center text-[0.65rem] text-[var(--muted)] opacity-60">
          For help · <a href="mailto:iconfirm2.0@iitrpr.ac.in" className="underline underline-offset-2">iconfirm2.0@iitrpr.ac.in</a>
        </p>
      </div>
    </div>
  );
}
