"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/content";

const desktopLinks = [
  { href: "/", label: "Home" },
  { href: "/speakers", label: "Speakers" },
  { href: "/abstract-submission", label: "Abstracts" },
  { href: "/registration", label: "Register" },
  { href: "/schedule", label: "Schedule" },
  { href: "/important-dates", label: "Dates" },
  { href: "/venue-travel", label: "Venue" },
  { href: "/sponsorships", label: "Sponsors" },
  { href: "/committee", label: "Committee" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-black/[0.08] bg-white/72"
          : "border-b border-transparent bg-white/55"
      }`}
      style={{
        backdropFilter: "saturate(180%) blur(20px)",
        WebkitBackdropFilter: "saturate(180%) blur(20px)",
      }}
    >
      <div className="mx-auto flex h-12 max-w-[1080px] items-center justify-between px-4 sm:px-5">
        <Link
          href="/"
          aria-label={`${site.shortName} home`}
          className="relative z-20 flex shrink-0 items-center gap-2 opacity-90 transition-opacity hover:opacity-100"
        >
          <Image
            src="/brand/iconfirm.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-full object-contain"
            priority
          />
          <span className="text-[13px] font-medium tracking-[-0.01em] text-[#1d1d1f]">
            {site.shortName}
          </span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex">
          {desktopLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-[11px] py-3 text-[12px] tracking-[-0.01em] transition-opacity ${
                  active
                    ? "font-medium text-[#1d1d1f] opacity-100"
                    : "font-normal text-[#1d1d1f] opacity-[0.72] hover:opacity-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="relative z-20 flex items-center gap-1">
          <Link
            href="/registration"
            className="hidden rounded-full bg-[#1d1d1f] px-3.5 py-1.5 text-[12px] font-medium tracking-[-0.01em] text-white opacity-90 transition-opacity hover:opacity-100 sm:inline-flex"
          >
            Register
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-[17px]">
              <span
                className={`absolute left-0 block h-[1.5px] w-full bg-[#1d1d1f] transition-all duration-300 ${
                  open ? "top-[5px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-[5px] block h-[1.5px] w-full bg-[#1d1d1f] transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-[1.5px] w-full bg-[#1d1d1f] transition-all duration-300 ${
                  open ? "top-[5px] -rotate-45" : "top-[10px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-black/[0.06] bg-white/80 transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          open ? "max-h-[100dvh] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{
          backdropFilter: "saturate(180%) blur(20px)",
          WebkitBackdropFilter: "saturate(180%) blur(20px)",
        }}
      >
        <nav className="mx-auto flex max-w-[1080px] flex-col px-5 py-3">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b border-black/[0.06] py-3.5 text-[17px] tracking-[-0.01em] transition-opacity last:border-b-0 ${
                  active
                    ? "font-medium text-[#1d1d1f] opacity-100"
                    : "font-normal text-[#1d1d1f] opacity-80 hover:opacity-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
