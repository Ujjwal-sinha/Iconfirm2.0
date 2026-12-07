import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: {
    default: `Author Portal | ${site.shortName}`,
    template: `%s | Portal | ${site.shortName}`,
  },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--background)]">
      {/* Portal Header */}
      <header className="border-b border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/brand/iconfirm.png"
              alt="iConFIRM logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded"
            />
            <span className="font-display font-bold text-lg normal-case leading-none">
              <span className="text-[var(--accent)]">iCon</span>FIRM
            </span>
          </Link>

          <nav className="flex items-center gap-4 text-sm font-semibold">
            <Link
              href="/"
              className="hidden sm:block opacity-70 hover:opacity-100 transition-opacity"
            >
              ← Back to Site
            </Link>
            <Link
              href="/portal/dashboard"
              className="rounded-lg bg-[var(--accent)] px-4 py-2 text-white hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] transition-colors"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Portal Footer */}
      <footer className="border-t border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] py-4 text-center text-xs opacity-50">
        {site.shortName} · {site.institute} &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
