import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--primary-deep)] text-white">
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_18%_18%,rgba(184,134,11,0.35),transparent_34%),radial-gradient(circle_at_82%_0%,rgba(255,255,255,0.1),transparent_24%)]" />
      <div className="container-site relative section-pad pb-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <Image
                src="/brand/iconfirm.png"
                alt="iConFIRM 2.0"
                width={64}
                height={64}
                className="h-14 w-14 rounded-full bg-white object-contain p-1"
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
            <div className="space-y-3 text-[0.95rem] leading-7 text-white/82">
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

        <div className="mt-12 border-t border-white/15 pt-6 text-sm text-white/60">
          © 2027 {site.shortName} | {site.institute}
          <br />
          Organised by {site.departmentShort}
        </div>
      </div>
    </footer>
  );
}
