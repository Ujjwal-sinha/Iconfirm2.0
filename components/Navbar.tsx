"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/content";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const primary = navLinks.slice(0, 8);
  const more = navLinks.slice(8);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all ${
        scrolled
          ? "border-[var(--line)] bg-white/95 shadow-[0_8px_24px_rgba(6,40,72,0.08)] backdrop-blur-xl"
          : "border-transparent bg-white/80 backdrop-blur-md"
      }`}
    >
      <div className="container-site flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/brand/iconfirm.png"
            alt="iConFIRM 2.0 logo"
            width={56}
            height={56}
            className="h-11 w-11 rounded-full object-contain bg-white"
            priority
          />
          <div className="leading-tight">
            <div className="display-font text-lg font-semibold tracking-tight text-[var(--primary)] sm:text-xl">
              {site.shortName}
            </div>
            <div className="hidden text-xs text-[var(--muted)] sm:block">
              MME · IIT Ropar · Dec 2027
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {primary.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--foreground)] hover:bg-[var(--primary)]/8"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="relative group">
            <button
              type="button"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--primary)]/8"
            >
              More
            </button>
            <div className="invisible absolute right-0 top-full z-20 mt-2 w-52 rounded-xl border border-[var(--line)] bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              {more.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-[var(--primary)]/8"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--line)] bg-white xl:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-[var(--primary)]" />
            <span className="block h-0.5 w-5 bg-[var(--primary)]" />
            <span className="block h-0.5 w-5 bg-[var(--primary)]" />
          </div>
        </button>
      </div>

      {open ? (
        <div className="border-t border-[var(--line)] bg-white xl:hidden">
          <div className="container-site grid gap-1 py-3">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-3 text-sm font-semibold ${
                    active
                      ? "bg-[var(--primary)] text-white"
                      : "hover:bg-[var(--primary)]/8"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </header>
  );
}
