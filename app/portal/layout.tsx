import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/content";
import BrandLogo from "@/components/BrandLogo";
import BrandName from "@/components/BrandName";

export const metadata: Metadata = {
  title: {
    default: `Author Portal | ${site.shortName}`,
    template: `%s | Portal | ${site.shortName}`,
  },
};

// All portal pages use live session data — opt out of static prerendering
export const instant = false;

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--background)]">
      {/* Portal Header — matches main Navbar branding exactly */}
      <header className="sticky top-0 z-50 border-b border-black/[0.07] bg-[rgba(251,251,253,0.85)]"
        style={{ backdropFilter: "saturate(180%) blur(20px)", WebkitBackdropFilter: "saturate(180%) blur(20px)" }}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-7">

          {/* Brand — identical to main Navbar */}
          <Link
            href="/"
            aria-label={`${site.shortName} home`}
            className="flex items-center gap-2.5"
          >
            <BrandLogo
              src="/brand/iconfirm-hero.png"
              size={56}
              className="h-11 w-11 shrink-0 object-contain"
              priority
            />
            <BrandName
              withVersion={false}
              className="text-[15px] font-bold leading-none tracking-[-0.02em] text-[#1d1d1f] sm:text-[17px]"
            />
          </Link>

          {/* Right side */}
          <nav className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden sm:block text-sm font-semibold text-[#1d1d1f]/60 hover:text-[#1d1d1f] transition-colors"
            >
              ← Back to Site
            </Link>
            <Link
              href="/portal/dashboard"
              className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] transition-colors"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-black/[0.06] py-4 text-center text-xs text-[#1d1d1f]/40">
        <BrandName withVersion className="font-semibold" /> · {site.institute} · 2027
      </footer>
    </div>
  );
}
