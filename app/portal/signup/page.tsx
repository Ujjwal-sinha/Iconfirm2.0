"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { signupAction } from "@/app/actions/auth";

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] disabled:opacity-60 shadow-sm"
    >
      {pending ? "Creating Account…" : "Create Account"}
    </button>
  );
}

const inputClass =
  "w-full rounded-lg border border-[var(--line)] bg-[var(--background)] px-3 py-2 text-[0.8125rem] outline-none placeholder:text-[var(--muted)]/55 transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_18%,transparent)]";

const labelClass = "mb-1 block text-xs font-semibold text-[var(--foreground)]";

export default function SignupPage() {
  const [state, formAction] = useActionState(signupAction, {});

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-4">
      <div className="w-full max-w-md">

        {/* Badge */}
        <div className="mb-2 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3 py-0.5 text-[0.65rem] font-bold tracking-wide text-[var(--primary)] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Author Registration · iConFIRM 2.0
          </span>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-[var(--line)] bg-white px-5 py-4 shadow-[0_4px_24px_rgba(10,61,98,0.08)]">
          <div className="mb-3 flex flex-col items-center gap-2">
            <BrandLogo
              src="/brand/iconfirm-hero.png"
              size={56}
              className="h-12 w-12 object-contain"
              priority
            />
            <h1 className="display-font text-center text-[1.1rem] font-bold text-[var(--primary)]">
              Create Account
            </h1>
          </div>

          {state.error && (
            <div className="mb-2 rounded-lg border border-red-100 bg-red-50 px-3 py-1.5 text-[0.75rem] font-medium text-red-700">
              {state.error}
            </div>
          )}

          <form action={formAction} className="space-y-2.5">
            <div>
              <label htmlFor="name" className={labelClass}>Full Name <span className="text-red-500">*</span></label>
              <input id="name" name="name" type="text" autoComplete="name" required
                placeholder="Dr. Jane Smith" className={inputClass} />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>Email <span className="text-red-500">*</span></label>
              <input id="email" name="email" type="email" autoComplete="email" required
                placeholder="you@university.edu" className={inputClass} />
            </div>

            {/* Institution + Phone — side by side */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="affiliation" className={labelClass}>Institution</label>
                <input id="affiliation" name="affiliation" type="text" autoComplete="organization"
                  placeholder="IIT Ropar…" className={inputClass} />
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>Phone</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel"
                  placeholder="+91 98765…" className={inputClass} />
              </div>
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>Password <span className="text-red-500">*</span></label>
              <input id="password" name="password" type="password" autoComplete="new-password"
                required minLength={8} placeholder="Min. 8 characters" className={inputClass} />
            </div>

            <SubmitBtn />
          </form>

          <p className="mt-2.5 text-center text-[0.72rem] text-[var(--muted)]">
            A unique <strong>Conference ID</strong> is generated on registration.{" "}
            Already have one?{" "}
            <Link href="/portal/login" className="font-semibold text-[var(--accent)] underline-offset-2 hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
