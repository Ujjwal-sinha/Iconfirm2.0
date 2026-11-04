import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { navLinks, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative mt-8 text-white">
      {/* Curved top edge */}
      <div className="relative -mb-px h-16 w-full overflow-hidden sm:h-20 lg:h-24">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,64 C240,120 480,0 720,40 C960,80 1200,120 1440,48 L1440,120 L0,120 Z"
            fill="var(--primary-deep)"
          />
          <path
            d="M0,80 C300,20 540,110 780,70 C1020,30 1260,10 1440,64 L1440,120 L0,120 Z"
            fill="var(--primary-deep)"
            opacity="0.55"
          />
        </svg>
      </div>

      <div className="relative overflow-hidden bg-[var(--primary-deep)]">
        <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_18%_18%,rgba(184,134,11,0.35),transparent_34%),radial-gradient(circle_at_82%_0%,rgba(255,255,255,0.1),transparent_24%)]" />

        {/* Soft bottom curve accent */}
        <div className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-[120%] -translate-x-1/2 rounded-[100%] bg-white/[0.03]" />

        <div className="container-site relative pb-10 pt-2 sm:pb-12">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <BrandLogo
                  size={64}
                  spinOnRoute
                  className="h-14 w-14 rounded-full bg-white p-1"
                />
                <div>
                  <div className="display-font text-3xl font-semibold">
                    {site.shortName}
                  </div>
                  <div className="text-sm text-white/70">{site.dates}</div>
                </div>
              </div>
              <p className="max-w-md text-[0.98rem] leading-8 text-white/75">
                {site.fullName}. Organised by the {site.department},{" "}
                {site.institute}.
              </p>
              <p className="mt-4 text-sm font-medium text-[var(--accent-soft)]">
                {site.industryHeadline}
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-[0.18em] uppercase text-[var(--accent-soft)]">
                Quick Links
              </h3>
              <div className="grid gap-2 text-[0.95rem] text-white/82">
                {navLinks.slice(0, 7).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-[0.18em] uppercase text-[var(--accent-soft)]">
                Contact
              </h3>
              <div className="space-y-3 text-[0.95rem] leading-7 text-white/82">
                <p>{site.departmentShort}</p>
                <p>{site.institute}</p>
                <p>Rupnagar, Punjab – 140001, India</p>
                <a
                  href={`mailto:${site.email}`}
                  className="block hover:text-white"
                >
                  {site.email}
                </a>
                <a
                  href={site.deptWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="block hover:text-white"
                >
                  {site.deptWebsite}
                </a>
                <a
                  href={site.website}
                  target="_blank"
                  rel="noreferrer"
                  className="block hover:text-white"
                >
                  {site.website}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 rounded-[28px] border border-white/10 bg-white/[0.04] px-6 py-6 text-center sm:px-8">
            <p className="text-sm text-white/65">
              © 2027 {site.shortName} | {site.institute}
            </p>
            <p className="mt-1 text-sm text-white/55">
              Organised by {site.departmentShort}
            </p>
            <p className="mt-4 text-[0.95rem] text-white/80">
              Built by{" "}
              <a
                href={site.builtByUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[var(--accent-soft)] underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-white/50"
              >
                {site.builtBy}
              </a>
            </p>
            <a
              href={site.builtByUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block text-sm text-white/55 transition hover:text-white"
            >
              {site.builtByUrl}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
