import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { navLinks, site } from "@/lib/content";

export default function Footer() {
  const exploreLinks = navLinks.slice(0, 6);
  const moreLinks = navLinks.slice(6);

  return (
    <footer className="relative px-3 pb-3 pt-10 sm:px-5 sm:pb-5 lg:px-8">
      <div className="relative overflow-hidden rounded-t-[2.5rem] rounded-b-[1.75rem] bg-[#0b1220] text-white shadow-[0_24px_80px_rgba(6,40,72,0.18)] sm:rounded-t-[3rem] lg:rounded-t-[3.5rem]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(184,134,11,0.18),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(56,189,248,0.08),transparent_28%)]" />

        <div className="container-site relative px-6 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_1fr]">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <BrandLogo
                  size={64}
                  spinOnRoute
                  className="h-14 w-14 rounded-2xl bg-white p-1"
                />
                <div>
                  <div className="text-2xl font-semibold tracking-[-0.02em]">
                    {site.shortName}
                  </div>
                  <div className="text-sm text-white/60">{site.dates}</div>
                </div>
              </div>

              <p className="max-w-md text-[0.98rem] leading-8 text-white/70">
                {site.fullName}. Organised by the {site.department},{" "}
                {site.institute}.
              </p>

              <p className="mt-5 text-sm font-medium text-sky-300">
                {site.industryHeadline}
              </p>

              <div className="mt-8">
                <div className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-white/45">
                  Location
                </div>
                <p className="max-w-sm text-sm leading-7 text-white/70">
                  {site.address}
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-base font-semibold text-white">
                Explore
              </h3>
              <div className="grid gap-3 text-[0.95rem] text-white/70">
                {exploreLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition hover:text-sky-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-base font-semibold text-white">
                More
              </h3>
              <div className="grid gap-3 text-[0.95rem] text-white/70">
                {moreLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition hover:text-sky-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-8 space-y-2 text-sm text-white/70">
                <a
                  href={`mailto:${site.email}`}
                  className="block transition hover:text-sky-300"
                >
                  {site.email}
                </a>
                <a
                  href={site.deptWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="block transition hover:text-sky-300"
                >
                  {site.deptWebsite}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-5 rounded-[1.75rem] border border-white/10 bg-white/[0.04] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-sky-300">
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
              className="inline-flex items-center justify-center rounded-full bg-sky-400 px-5 py-3 text-sm font-semibold text-[#0b1220] transition hover:bg-sky-300"
            >
              Visit XstoxServices
            </a>
          </div>

          <div className="mt-6 text-center text-sm text-white/45">
            Built by{" "}
            <a
              href={site.builtByUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-sky-300 transition hover:text-white"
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
