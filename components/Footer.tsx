import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { navLinks, site } from "@/lib/content";

export default function Footer() {
  const exploreLinks = navLinks.slice(0, 6);
  const moreLinks = navLinks.slice(6);

  return (
    <footer className="relative w-full px-3 pb-3 pt-12 sm:px-4 sm:pb-4 sm:pt-14">
      {/* Extra space above so the top curves stay clearly visible */}
      <div
        className="relative w-full overflow-hidden bg-[var(--primary-deep)] text-white shadow-[0_-8px_40px_rgba(6,40,72,0.12)]"
        style={{
          borderTopLeftRadius: "clamp(2.75rem, 8vw, 6rem)",
          borderTopRightRadius: "clamp(2.75rem, 8vw, 6rem)",
          borderBottomLeftRadius: "1.25rem",
          borderBottomRightRadius: "1.25rem",
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(184,134,11,0.22),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_28%)]" />

        {/* Soft inner top curve highlight */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-24 w-[92%] -translate-x-1/2 bg-gradient-to-b from-white/[0.07] to-transparent"
          style={{
            borderBottomLeftRadius: "100%",
            borderBottomRightRadius: "100%",
          }}
        />

        <div className="relative w-full px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-16 lg:px-10 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_0.9fr_0.9fr] lg:gap-16">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <BrandLogo
                  src="/brand/iconfirm.png"
                  size={64}
                  spinOnRoute
                  className="h-12 w-12 rounded-xl bg-white object-contain sm:h-14 sm:w-14"
                />
                <div>
                  <div className="display-font text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                    {site.shortName}
                  </div>
                  <div className="mt-1 text-sm text-white/65">{site.dates}</div>
                </div>
              </div>

              <p className="max-w-lg text-[1.02rem] leading-8 text-white/78">
                {site.fullName}. Organised by the {site.department},{" "}
                {site.institute}.
              </p>

              <p className="mt-5 text-sm font-semibold text-[var(--accent-soft)]">
                {site.industryHeadline}
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="mb-3 text-xs font-semibold tracking-[0.22em] uppercase text-[var(--accent-soft)]">
                  Location
                </div>
                <p className="max-w-md text-sm leading-7 text-white/70">
                  {site.address}
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-xs font-semibold tracking-[0.22em] uppercase text-[var(--accent-soft)]">
                Explore
              </h3>
              <div className="grid gap-3.5 text-[0.98rem] text-white/80">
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
              <h3 className="mb-5 text-xs font-semibold tracking-[0.22em] uppercase text-[var(--accent-soft)]">
                More
              </h3>
              <div className="grid gap-3.5 text-[0.98rem] text-white/80">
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

              <div className="mt-8 space-y-2 border-t border-white/10 pt-6 text-sm text-white/70">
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

          <div className="mt-14 flex flex-col gap-5 rounded-[1.75rem] border border-white/10 bg-white/[0.06] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--accent-soft)]">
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
              className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9a7009]"
            >
              Visit XstoxServices
            </a>
          </div>

          <div className="mt-7 text-center text-sm text-white/50">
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
