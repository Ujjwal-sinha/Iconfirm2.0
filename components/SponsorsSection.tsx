import { site } from "@/lib/content";
import CtaButton from "./CtaButton";
import SectionHeading from "./SectionHeading";

export default function SponsorsSection() {
  return (
    <section className="pb-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Supporting Partners"
          title="Our Valued Sponsors"
          description={`We gratefully acknowledge our sponsors and industry partners for supporting ${site.shortName} and contributing to the success of the ${site.fullName} (${site.shortName}).`}
        />

        <div className="rounded-[28px] border border-dashed border-[var(--line)] bg-white/80 px-8 py-16 text-center">
          <p className="mx-auto max-w-2xl text-[1.05rem] leading-8 text-[var(--muted)]">
            Sponsor logos will appear here as partnerships are confirmed.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <CtaButton href="/sponsorships">View Sponsorship Packages</CtaButton>
            <CtaButton href="/contact" variant="secondary">
              Become a Sponsor
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
