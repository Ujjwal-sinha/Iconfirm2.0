"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import BrandName from "@/components/BrandName";
import { navLinks, site } from "@/lib/content";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/committee", label: "Committee" },
  { href: "/speakers", label: "Speakers" },
  { href: "/abstract-submission", label: "Abstracts" },
  { href: "/registration", label: "Registration" },
  { href: "/schedule", label: "Schedule" },
  { href: "/important-dates", label: "Dates" },
  { href: "/venue-travel", label: "Venue" },
  { href: "/sponsorships", label: "Sponsors" },
];

const moreLinks = [
  { href: "/tourist-attractions", label: "Tourist Attractions" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!moreRef.current?.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const moreActive = moreLinks.some((link) => isActive(pathname, link.href));
  const isPortal = pathname.startsWith("/portal");
  const isAdmin = pathname.startsWith("/admin");
  const isAuthPage =
    pathname === "/portal/login" || pathname === "/portal/signup";
  // Dashboard only after sign-in — hide on signup/login
  const showDashboard = isPortal && !isAuthPage;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open
          ? "bg-[rgba(251,251,253,0.82)] shadow-[0_1px_0_rgba(0,0,0,0.08)]"
          : "bg-[rgba(251,251,253,0.72)]"
      }`}
      style={{
        backdropFilter: "saturate(180%) blur(20px)",
        WebkitBackdropFilter: "saturate(180%) blur(20px)",
      }}
    >
      <div className="mx-auto grid h-16 max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 lg:h-[68px] lg:px-7">
        <Link
          href="/"
          aria-label={`${site.shortName} home`}
          className="relative z-20 flex min-w-0 items-center justify-self-start gap-2.5"
        >
          <BrandLogo
            src="/brand/iconfirm-hero.png"
            size={56}
            className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
            priority
            spinOnRoute
            spinOnSections
          />
          <BrandName className="max-w-[42vw] truncate whitespace-nowrap text-[15px] font-bold leading-none tracking-[-0.02em] text-[#1d1d1f] sm:max-w-none sm:text-[17px]" />
        </Link>

        <nav className="hidden items-center justify-center gap-0.5 justify-self-center xl:flex">
          {primaryLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-2.5 py-2 text-[15px] font-bold tracking-[-0.01em] transition-colors 2xl:px-3 2xl:text-[16px] ${
                  active
                    ? "bg-black/[0.06] text-[#1d1d1f]"
                    : "text-[#1d1d1f]/[0.82] hover:bg-black/[0.04] hover:text-[#1d1d1f]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="relative" ref={moreRef}>
            <button
              type="button"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((value) => !value)}
              className={`rounded-full px-2.5 py-2 text-[15px] font-bold tracking-[-0.01em] transition-colors 2xl:px-3 2xl:text-[16px] ${
                moreOpen || moreActive
                  ? "bg-black/[0.06] text-[#1d1d1f]"
                  : "text-[#1d1d1f]/[0.82] hover:bg-black/[0.04] hover:text-[#1d1d1f]"
              }`}
            >
              More
            </button>

            {moreOpen ? (
              <div className="absolute left-1/2 top-[calc(100%+10px)] z-30 w-56 -translate-x-1/2 rounded-2xl border border-black/[0.08] bg-white/95 p-2 shadow-[0_18px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                {moreLinks.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block rounded-xl px-3.5 py-2.5 text-[15px] font-bold transition-colors ${
                        active
                          ? "bg-black/[0.06] text-[#1d1d1f]"
                          : "text-[#1d1d1f]/[0.82] hover:bg-black/[0.04]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        </nav>

        <div className="relative z-20 flex items-center justify-end justify-self-end gap-2">
          {isAdmin ? (
            <>
              <Link
                href="/"
                className="hidden items-center gap-1 rounded-full border border-black/[0.1] px-3.5 py-2 text-[14px] font-semibold text-[#1d1d1f]/70 transition hover:bg-black/[0.05] hover:text-[#1d1d1f] sm:inline-flex"
              >
                ← Back to Site
              </Link>
              <Link
                href="/admin"
                className="hidden items-center rounded-lg bg-[var(--accent)] px-4 py-2 text-[14px] font-bold text-white transition hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] sm:inline-flex"
              >
                Admin
              </Link>
            </>
          ) : showDashboard ? (
            <>
              <Link
                href="/"
                className="hidden items-center gap-1 rounded-full border border-black/[0.1] px-3.5 py-2 text-[14px] font-semibold text-[#1d1d1f]/70 transition hover:bg-black/[0.05] hover:text-[#1d1d1f] sm:inline-flex"
              >
                ← Back to Site
              </Link>
              <Link
                href="/portal/dashboard"
                className="hidden items-center rounded-lg bg-[var(--accent)] px-4 py-2 text-[14px] font-bold text-white transition hover:bg-[color-mix(in_srgb,var(--accent)_85%,black)] sm:inline-flex"
              >
                Dashboard
              </Link>
            </>
          ) : isAuthPage ? (
            <Link
              href="/"
              className="hidden items-center gap-1 rounded-full border border-black/[0.1] px-3.5 py-2 text-[14px] font-semibold text-[#1d1d1f]/70 transition hover:bg-black/[0.05] hover:text-[#1d1d1f] sm:inline-flex"
            >
              ← Back to Site
            </Link>
          ) : (
            <Link
              href="/portal/signup"
              className="hidden items-center rounded-full bg-[#1d1d1f] px-4 py-2 text-[15px] font-bold tracking-[-0.01em] text-white transition hover:bg-black sm:inline-flex"
              style={{ color: "#ffffff" }}
            >
              Register
            </Link>
          )}

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-black/[0.05] xl:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-3.5 w-[18px]">
              <span
                className={`absolute left-0 block h-[1.5px] w-full rounded-full bg-[#1d1d1f] transition-all duration-300 ${
                  open ? "top-[6px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] block h-[1.5px] w-full rounded-full bg-[#1d1d1f] transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-[1.5px] w-full rounded-full bg-[#1d1d1f] transition-all duration-300 ${
                  open ? "top-[6px] -rotate-45" : "top-[12px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-black/[0.06] bg-[rgba(251,251,253,0.94)] transition-[max-height,opacity] duration-300 ease-out xl:hidden ${
          open ? "max-h-[100dvh] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{
          backdropFilter: "saturate(180%) blur(20px)",
          WebkitBackdropFilter: "saturate(180%) blur(20px)",
        }}
      >
        <nav className="mx-auto flex max-h-[calc(100dvh-4.5rem)] max-w-[1200px] flex-col overflow-y-auto overscroll-contain px-5 py-2">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex min-h-11 items-center border-b border-black/[0.06] py-3.5 text-[16px] font-bold tracking-[-0.01em] last:border-b-0 sm:text-[17px] ${
                  active
                    ? "text-[#1d1d1f]"
                    : "text-[#1d1d1f]/[0.78]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {isAdmin ? (
            <div className="mt-3 mb-2 flex gap-2">
              <Link
                href="/"
                className="flex-1 inline-flex min-h-11 items-center justify-center rounded-full border border-black/[0.1] px-4 py-3 text-[15px] font-semibold text-[#1d1d1f]/70"
              >
                ← Back to Site
              </Link>
              <Link
                href="/admin"
                className="flex-1 inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-3 text-[15px] font-bold text-white"
              >
                Admin
              </Link>
            </div>
          ) : showDashboard ? (
            <div className="mt-3 mb-2 flex gap-2">
              <Link
                href="/"
                className="flex-1 inline-flex min-h-11 items-center justify-center rounded-full border border-black/[0.1] px-4 py-3 text-[15px] font-semibold text-[#1d1d1f]/70"
              >
                ← Back to Site
              </Link>
              <Link
                href="/portal/dashboard"
                className="flex-1 inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-3 text-[15px] font-bold text-white"
              >
                Dashboard
              </Link>
            </div>
          ) : isAuthPage ? (
            <Link
              href="/"
              className="mt-3 mb-2 inline-flex min-h-11 items-center justify-center rounded-full border border-black/[0.1] px-4 py-3 text-[15px] font-semibold text-[#1d1d1f]/70"
            >
              ← Back to Site
            </Link>
          ) : (
            <Link
              href="/portal/signup"
              className="mt-3 mb-2 inline-flex min-h-11 items-center justify-center rounded-full bg-[#1d1d1f] px-4 py-3 text-[15px] font-bold text-white"
              style={{ color: "#ffffff" }}
            >
              Register
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
