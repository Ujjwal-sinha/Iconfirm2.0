import { site } from "@/lib/content";
import BrandName from "./BrandName";
import CtaButton from "./CtaButton";
import SectionHeading from "./SectionHeading";

export default function WelcomeSection() {
  return (
    <section className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow="Welcome"
          title={`Welcome to ${site.shortName}`}
          description="A global materials research gathering organised by the Department of Metallurgical and Materials Engineering, IIT Ropar."
        />

        <div className="mesh-panel rounded-[28px] border border-[var(--line)] p-5 sm:p-8 sm:p-10">
          <h3 className="display-font text-2xl font-semibold text-[var(--primary)] sm:text-3xl">
            About <BrandName />
          </h3>
          <div className="mt-5 space-y-5 text-base leading-7 text-[var(--muted)] sm:text-[1.05rem] sm:leading-8">
            <p>
              The Department of Metallurgical and Materials Engineering, IIT
              Ropar, warmly invites researchers, academicians, industry
              professionals, and students to <BrandName /> — the{" "}
              {site.fullName}, to be held at IIT Ropar, India, from{" "}
              {site.dates}.
            </p>
            <p>
              With confirmed speakers from Japan, South Korea, the USA, Europe,
              and beyond, <BrandName /> will bring together the global
              materials research community to exchange ideas, showcase scientific
              advances, and foster international collaborations and industry
              partnerships.
            </p>
            <p>
              <BrandName /> provides a platform to bridge fundamental
              discoveries and industrial applications in metallurgy and materials
              science, encouraging interdisciplinary research, technological
              innovation, and sustainable solutions to emerging challenges. The
              conference aims to strengthen academic–industry partnerships,
              foster meaningful scientific interactions, and promote
              collaborative research to address contemporary challenges in
              materials research and applications.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <CtaButton href="/#themes">Explore Conference Themes</CtaButton>
            <CtaButton href="/sponsorships" variant="outline">
              Sponsorship Opportunities
            </CtaButton>
            <CtaButton href="/contact" variant="secondary">
              Contact Us
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
