import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import BrandName from "@/components/BrandName";
import { site } from "@/lib/content";

// All portal pages use live session data — opt out of static prerendering
export const instant = false;

export const metadata: Metadata = {
  title: {
    default: `Author Portal | ${site.shortName}`,
    template: `%s | Portal | ${site.shortName}`,
  },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col">
      {/* Portal Header — matches main site navbar style */}
      <header
        className="sticky top-0 z-50 border-b border-black/[0.07] shadow-[0_1px_0_rgba(0,0,0,0.06)]"
        style={{
          background: "rgba(251,251,253,0.88)",
          backdropFilter: "saturate(180%) blur(20px)",
          WebkitBackdropFilter: "saturate(180%) blur(20px)",
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand — same as main navbar */}
          <Link
            href="/"
            aria-label={`${site.shortName} home`}
            className="flex items-center gap-2.5"
          >
            <BrandLogo
              src="/brand/iconfirm-hero.png"
              size={56}
              className="h-10 w-10 shrink-0 object-contain"
              priority
              spinOnRoute
            />
            <BrandName className="text-[15px] font-bold leading-none tracking-[-0.02em] text-[#1d1d1f] sm:text-[17px]" />
          </Link>

          {/* Right nav */}
          <nav className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden rounded-full px-3 py-2 text-sm font-semibold text-[#1d1d1f]/70 transition-colors hover:bg-black/[0.05] hover:text-[#1d1d1f] sm:block"
            >
              ← Back to Site
            </Link>
            <Link
              href="/portal/dashboard"
              className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)]"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Portal Footer */}
      <footer className="border-t border-black/[0.07] py-4 text-center text-xs text-[var(--muted)] opacity-60">
        <span className="normal-case">
          {site.shortName}
        </span>{" "}
        · {site.institute} &copy; 2027
      </footer>
    </div>
  );
}
