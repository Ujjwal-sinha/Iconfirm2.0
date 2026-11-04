import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { navLinks, site } from "@/lib/content";

export default function Footer() {
  const exploreLinks = navLinks.slice(0, 6);
  const moreLinks = navLinks.slice(6);

  return (
    <footer className="relative mx-auto w-full max-w-[1400px] px-2 pb-3 pt-10 sm:px-3 sm:pb-4 lg:px-4">
      <div className="relative overflow-hidden rounded-t-[2.5rem] rounded-b-[1.75rem] bg-[var(--primary-deep)] text-white shadow-[0_24px_80px_rgba(6,40,72,0.16)] sm:rounded-t-[3rem] lg:rounded-t-[3.5rem]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_0%,rgba(184,134,11,0.28),transparent_34%),radial-gradient(circle_at_88%_18%,rgba(255,255,255,0.08),transparent_28%)]" />

        <div className="relative mx-auto w-full max-w-[1200px] px-6 py-12 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_1fr]">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <BrandLogo
                  size={64}
                  spinOnRoute
                  className="h-14 w-14 rounded-2xl bg-white p-1"
                />
                <div>
                  <div className="display-font text-2xl font-semibold tracking-[-0.02em]">
                    {site.shortName}
                  </div>
                  <div className="text-sm text-white/65">{site.dates}</div>
                </div>
              </div>

              <p className="max-w-md text-[0.98rem] leading-8 text-white/75">
                {site.fullName}. Organised by the {site.department},{" "}
                {site.institute}.
              </p>

              <p className="mt-5 text-sm font-medium text-[var(--accent-soft)]">
                {site.industryHeadline}
              </p>

              <div className="mt-8">
                <div className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-[var(--accent-soft)]">
                  Location
                </div>
                <p className="max-w-sm text-sm leading-7 text-white/70">
                  {site.address}
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-sm font-semibold tracking-[0.18em] uppercase text-[var(--accent-soft)]">
                Explore
              </h3>
              <div className="grid gap-3 text-[0.95rem] text-white/78">
                {exploreLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition hover:text-[var(--accent-soft)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-sm font-semibold tracking-[0.18em] uppercase text-[var(--accent-soft)]">
                More
              </h3>
              <div className="grid gap-3 text-[0.95rem] text-white/78">
                {moreLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition hover:text-[var(--accent-soft)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-8 space-y-2 text-sm text-white/70">
                <a
                  href={`mailto:${site.email}`}
                  className="block transition hover:text-[var(--accent-soft)]"
                >
                  {site.email}
                </a>
                <a
                  href={site.deptWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="block transition hover:text-[var(--accent-soft)]"
                >
                  {site.deptWebsite}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-5 rounded-[1.75rem] border border-white/10 bg-white/[0.05] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--accent-soft)]">
                Built By
              </div>
              <p className="mt-2 text-base font-semibold text-white">
                {site.builtBy}
              </p>
              <p className="mt-1 text-sm text-white/55">
                © 2027 {site.shortName} | {site.institute}
              </p>
            </div>

            <a
              href={site.builtByUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#9a7009]"
            >
              Visit XstoxServices
            </a>
          </div>

          <div className="mt-6 text-center text-sm text-white/50">
            Built by{" "}
            <a
              href={site.builtByUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[var(--accent-soft)] transition hover:text-white"
            >
              Xstoxservices Technologies Private Limited
            </a>
            {" · "}
            <a
              href={site.builtByUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              www.xstoxservices.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
