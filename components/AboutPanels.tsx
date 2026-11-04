import Image from "next/image";
import { site } from "@/lib/content";

export default function AboutPanels() {
  return (
    <section className="pb-20">
      <div className="container-site grid gap-6 lg:grid-cols-2">
        <article className="overflow-hidden rounded-[28px] border border-[var(--line)] bg-white">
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
            <h3 className="display-font mt-3 text-3xl font-semibold text-[var(--primary)]">
              Indian Institute of Technology Ropar
            </h3>
            <div className="mt-5 space-y-4 text-[0.98rem] leading-8 text-[var(--muted)]">
              <p>
                IIT Ropar is a premier engineering and research institution
                committed to excellence in education and innovation.
              </p>
              <p>
                The institute provides an environment for academic development,
                scientific research, and technological innovation. Through its
                multidisciplinary academic and research ecosystem, IIT Ropar
                encourages collaboration across engineering and scientific
                disciplines and promotes research addressing contemporary
                technological challenges.
              </p>
              <p>
                The institute provides a platform for researchers, academicians,
                students, and industry professionals to exchange knowledge,
                explore new ideas, and contribute to scientific and technological
                advancement.
              </p>
            </div>
          </div>
        </article>

        <article className="overflow-hidden rounded-[28px] border border-[var(--line)] bg-white">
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
            <h3 className="display-font mt-3 text-3xl font-semibold text-[var(--primary)]">
              Metallurgical and Materials Engineering (MME)
            </h3>
            <div className="mt-5 space-y-4 text-[0.98rem] leading-8 text-[var(--muted)]">
              <p>
                The Department of Metallurgical and Materials Engineering at IIT
                Ropar was established in November 2017 by upgrading the Centre
                for Materials and Energy Engineering.
              </p>
              <p>
                The Department is committed to advancing research across
                structural materials, advanced steels, energy materials,
                nanomaterials, extreme-environment materials, and sustainable
                materials processing.
              </p>
              <p>
                Its academic and research activities span a broad range of areas
                in metallurgy and materials science, encouraging interdisciplinary
                research and collaboration with academia and industry.
              </p>
            </div>
            <div className="mt-6 rounded-2xl bg-[var(--primary)] px-5 py-4 text-white">
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--accent-soft)]">
                Celebrating 10 Years of MME
              </div>
              <p className="mt-2 text-[0.95rem] leading-7 text-white/88">
                {site.shortName} also celebrates the Department’s 10th
                anniversary, marking a decade of progress and a renewed
                commitment to global research collaboration.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
