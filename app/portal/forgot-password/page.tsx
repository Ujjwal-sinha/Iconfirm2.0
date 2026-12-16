"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {
  findAccountForResetAction,
  resetPasswordAction,
} from "@/app/actions/auth";

const inputClass =
  "w-full rounded-lg border border-[var(--line)] bg-[var(--background)] px-3 py-2 text-[0.8125rem] outline-none placeholder:text-[var(--muted)]/55 transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_18%,transparent)]";

function LookupBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60"
    >
      {pending ? "Checking…" : "Continue"}
    </button>
  );
}

function SaveBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60"
    >
      {pending ? "Saving…" : "Update password"}
    </button>
  );
}

export default function ForgotPasswordPage() {
  const [lookup, lookupAction] = useActionState(findAccountForResetAction, {});
  const [reset, resetAction] = useActionState(resetPasswordAction, {});
  const email = reset.email || lookup.email;

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-4">
      <div className="w-full max-w-sm">
        <div className="mb-2 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3 py-0.5 text-[0.65rem] font-bold tracking-wide text-[var(--primary)] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Author Portal · iConFIRM 2.0
          </span>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-white px-6 py-5 shadow-[0_4px_24px_rgba(10,61,98,0.08)]">
          <div className="mb-4 flex flex-col items-center gap-2 text-center">
            <BrandLogo
              src="/brand/iconfirm-hero.png"
              size={56}
              className="h-12 w-12 object-contain"
              priority
            />
            <div>
              <h1 className="display-font text-[1.1rem] font-bold text-[var(--primary)]">
                Forgot password
              </h1>
              <p className="mt-0.5 text-[0.72rem] text-[var(--muted)]">
                Use the email on your account to set a new password.
              </p>
            </div>
          </div>

          {reset.success ? (
            <div className="space-y-3">
              <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[0.75rem] font-medium text-emerald-800">
                Password updated for {reset.email}. You can sign in now.
              </p>
              <Link
                href="/portal/login"
                className="block w-full rounded-lg bg-[var(--accent)] px-5 py-2.5 text-center text-sm font-bold text-white"
              >
                Back to sign in
              </Link>
            </div>
          ) : email ? (
            <form action={resetAction} className="space-y-3">
              <input type="hidden" name="email" value={email} />
              {reset.error ? (
                <p className="rounded-lg border border-red-100 bg-red-50 px-3 py-1.5 text-[0.75rem] font-medium text-red-700">
                  {reset.error}
                </p>
              ) : null}
              <p className="text-[0.75rem] text-[var(--muted)]">
                Account found for <span className="font-semibold text-[var(--foreground)]">{email}</span>
              </p>
              <div>
                <label htmlFor="password" className="mb-1 block text-[0.72rem] font-semibold">
                  New password
                </label>
                <input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
              </div>
              <div>
                <label htmlFor="confirm" className="mb-1 block text-[0.72rem] font-semibold">
                  Confirm password
                </label>
                <input id="confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
              </div>
              <SaveBtn />
            </form>
          ) : (
            <form action={lookupAction} className="space-y-3">
              {lookup.error ? (
                <p className="rounded-lg border border-red-100 bg-red-50 px-3 py-1.5 text-[0.75rem] font-medium text-red-700">
                  {lookup.error}
                </p>
              ) : null}
              <div>
                <label htmlFor="email" className="mb-1 block text-[0.72rem] font-semibold">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@university.edu"
                  className={inputClass}
                />
              </div>
              <LookupBtn />
            </form>
          )}

          <p className="mt-3 text-center text-[0.72rem] text-[var(--muted)]">
            <Link href="/portal/login" className="font-semibold text-[var(--accent)] underline-offset-2 hover:underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
