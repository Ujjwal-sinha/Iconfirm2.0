import type { Metadata } from "next";
import CtaButton from "@/components/CtaButton";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import SponsorPackages from "@/components/SponsorPackages";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sponsorships",
};

export default function SponsorshipsPage() {
  return (
    <>
      <PageHero
        title="Sponsorship Opportunities"
        subtitle="Partner with iConFIRM 2.0 and connect with the materials research community."
        image="/images/campus-building-web.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Industry Partnership"
            title="Proposed Sponsorship Packages"
            description="iConFIRM 2.0 welcomes industry organisations, corporate partners, and institutions to support the conference through the following sponsorship opportunities. The packages offer brand visibility, exhibition participation, academic and industrial engagement, and interaction with the materials research community."
          />

          <SponsorPackages />

          <div className="mt-16 overflow-hidden rounded-[32px] border border-[var(--line)] bg-[var(--primary-deep)] text-white">
            <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="p-8 sm:p-10">
                <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--accent-soft)]">
                  Your Industry · Our Research Community
                </div>
                <h3 className="display-font mt-4 text-3xl sm:text-4xl">
                  Explore collaboration · Exchange expertise · Evolve together
                </h3>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/75">
                  For sponsorship opportunities and customized packages, please
                  contact the organising team.
                </p>
                <div className="mt-8 space-y-2 text-sm leading-7 text-white/85">
                  <p>{site.departmentShort}</p>
                  <p>{site.institute}</p>
                  <p>Rupnagar, Punjab, India</p>
                  <a href={`mailto:${site.email}`} className="block hover:text-white">
                    Email: {site.email}
                  </a>
                  <a
                    href={site.deptWebsite}
                    target="_blank"
                    rel="noreferrer"
                    className="block hover:text-white"
                  >
                    Website: {site.deptWebsite}
                  </a>
                </div>
                <div className="mt-8">
                  <CtaButton href={`mailto:${site.email}`} variant="secondary" external>
                    Sponsorship Enquiries
                  </CtaButton>
                </div>
              </div>
              <div className="border-t border-white/10 bg-white/5 p-8 sm:p-10 lg:border-l lg:border-t-0">
                <h4 className="text-lg font-semibold">Why Sponsor?</h4>
                <ul className="mt-5 space-y-4 text-sm leading-7 text-white/75">
                  <li>Showcase your organisation to leading researchers and industry leaders.</li>
                  <li>Gain exhibition visibility and brand presence across conference materials.</li>
                  <li>Engage with students, faculty, and future innovators in materials science.</li>
                  <li>Support awards, workshops, and networking events that strengthen collaboration.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
