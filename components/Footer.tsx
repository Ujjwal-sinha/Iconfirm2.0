import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--primary-deep)] text-white">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_20%,rgba(196,92,38,0.45),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.12),transparent_25%)]" />
      <div className="container-site relative section-pad pb-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <Image
                src="/logos/iconfirm.png"
                alt="iConFIRM 2.0"
                width={64}
                height={64}
                className="h-14 w-14 rounded-full bg-white object-contain p-1"
              />
              <div>
                <div className="display-font text-3xl">{site.shortName}</div>
                <div className="text-sm text-white/70">{site.dates}</div>
              </div>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/75">
              {site.fullName}. Organised by the {site.department},{" "}
              {site.institute}.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-[0.18em] uppercase text-[var(--accent-soft)]">
              Quick Links
            </h3>
            <div className="grid gap-2 text-sm text-white/80">
              {navLinks.slice(0, 6).map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-[0.18em] uppercase text-[var(--accent-soft)]">
              Contact
            </h3>
            <div className="space-y-3 text-sm leading-7 text-white/80">
              <p>{site.departmentShort}</p>
              <p>{site.institute}</p>
              <p>Rupnagar, Punjab – 140001, India</p>
              <a href={`mailto:${site.email}`} className="block hover:text-white">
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
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-sm text-white/60">
          © 2027 {site.shortName} | {site.institute}
          <br />
          Organised by {site.departmentShort}
        </div>
      </div>
    </footer>
  );
}
