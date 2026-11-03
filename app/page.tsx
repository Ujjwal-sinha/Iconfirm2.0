import Image from "next/image";
import CtaButton from "@/components/CtaButton";
import DatesTable from "@/components/DatesTable";
import HomeHero from "@/components/HomeHero";
import SectionHeading from "@/components/SectionHeading";
import ThemeCards from "@/components/ThemeCards";
import { site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <HomeHero />

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Welcome"
            title={`Welcome to ${site.shortName}`}
            description="A global materials research gathering organised by the Department of Metallurgical and Materials Engineering, IIT Ropar."
          />

          <div className="mesh-panel rounded-[32px] border border-[var(--line)] p-8 sm:p-10">
            <h3 className="display-font text-2xl text-[var(--primary)]">
              About {site.shortName}
            </h3>
            <div className="mt-5 space-y-5 text-base leading-8 text-[var(--muted)]">
              <p>
                The Department of Metallurgical and Materials Engineering, IIT
                Ropar, warmly invites researchers, academicians, industry
                professionals, and students to {site.shortName} — the{" "}
                {site.fullName}, to be held at IIT Ropar, India, from{" "}
                {site.dates}.
              </p>
              <p>
                With confirmed speakers from Japan, South Korea, the USA,
                Europe, and beyond, {site.shortName} will bring together the
                global materials research community to exchange ideas, showcase
                scientific advances, and foster international collaborations and
                industry partnerships.
              </p>
              <p>
                {site.shortName} provides a platform to bridge fundamental
                discoveries and industrial applications in metallurgy and
                materials science, encouraging interdisciplinary research,
                technological innovation, and sustainable solutions to emerging
                challenges. The conference aims to strengthen academic–industry
                partnerships, foster meaningful scientific interactions, and
                promote collaborative research to address contemporary challenges
                in materials research and applications.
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

      <section className="pb-20">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[32px] border border-[var(--line)] bg-white shadow-[0_18px_50px_rgba(7,42,64,0.06)]">
            <div className="relative h-56">
              <Image
                src="/images/campus-2-web.jpg"
                alt="IIT Ropar campus"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-8">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--accent)]">
                About IIT Ropar
              </div>
              <h3 className="display-font mt-3 text-3xl text-[var(--primary)]">
                Indian Institute of Technology Ropar
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--muted)]">
                <p>
                  IIT Ropar is a premier engineering and research institution
                  committed to excellence in education and innovation.
                </p>
                <p>
                  The institute provides an environment for academic
                  development, scientific research, and technological innovation.
                  Through its multidisciplinary academic and research ecosystem,
                  IIT Ropar encourages collaboration across engineering and
                  scientific disciplines and promotes research addressing
                  contemporary technological challenges.
                </p>
                <p>
                  The institute provides a platform for researchers,
                  academicians, students, and industry professionals to exchange
                  knowledge, explore new ideas, and contribute to scientific and
                  technological advancement.
                </p>
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-[32px] border border-[var(--line)] bg-white shadow-[0_18px_50px_rgba(7,42,64,0.06)]">
            <div className="relative h-56">
              <Image
                src="/images/campus-building-web.jpg"
                alt="Department and campus buildings"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-8">
              <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--accent)]">
                About the Department
              </div>
              <h3 className="display-font mt-3 text-3xl text-[var(--primary)]">
                Metallurgical and Materials Engineering (MME)
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--muted)]">
                <p>
                  The Department of Metallurgical and Materials Engineering at
                  IIT Ropar was established in November 2017 by upgrading the
                  Centre for Materials and Energy Engineering.
                </p>
                <p>
                  The Department is committed to advancing research across
                  structural materials, advanced steels, energy materials,
                  nanomaterials, extreme-environment materials, and sustainable
                  materials processing.
                </p>
                <p>
                  Its academic and research activities span a broad range of
                  areas in metallurgy and materials science, encouraging
                  interdisciplinary research and collaboration with academia and
                  industry.
                </p>
              </div>
              <div className="mt-6 rounded-2xl bg-[var(--primary)] px-5 py-4 text-white">
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--accent-soft)]">
                  Celebrating 10 Years of MME
                </div>
                <p className="mt-2 text-sm leading-7 text-white/85">
                  {site.shortName} also celebrates the Department’s 10th
                  anniversary, marking a decade of progress and a renewed
                  commitment to global research collaboration.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="themes" className="section-pad bg-white/55">
        <div className="container-site">
          <SectionHeading
            eyebrow="Key Thematic Areas"
            title="Conference Themes"
            description={`${site.shortName} will cover a broad range of research areas in metallurgy and materials science, bringing together fundamental research, advanced manufacturing, computational approaches, and industrial applications.`}
          />
          <ThemeCards />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow={site.shortName}
            title="Important Dates"
            description="Key milestones for abstract submission, acceptance, and registration."
          />
          <DatesTable />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CtaButton href="/abstract-submission">Submit Abstract</CtaButton>
            <CtaButton href="/registration" variant="secondary">
              Registration
            </CtaButton>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Supporting Partners"
            title="Our Valued Sponsors"
            description={`We gratefully acknowledge our sponsors and industry partners for supporting ${site.shortName} and contributing to the success of the ${site.fullName}.`}
          />

          <div className="rounded-[32px] border border-dashed border-[var(--line)] bg-white/70 px-8 py-16 text-center">
            <p className="text-base leading-8 text-[var(--muted)]">
              Sponsor logos will appear here as partnerships are confirmed.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <CtaButton href="/sponsorships">View Sponsorship Packages</CtaButton>
              <CtaButton href="/contact" variant="secondary">
                Become a Sponsor
              </CtaButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
