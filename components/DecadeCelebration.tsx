import Image from "next/image";
import { asset } from "@/lib/basePath";
import type { ReactNode } from "react";
import BrandName from "@/components/BrandName";
import CtaButton from "@/components/CtaButton";
import { site } from "@/lib/content";

const milestones: { label: string; value: ReactNode }[] = [
  {
    label: "Established",
    value: "Nov 2017",
  },
  {
    label: "Anniversary",
    value: "10 Years",
  },
  {
    label: "Celebrated at",
    value: <BrandName />,
  },
];

export default function DecadeCelebration() {
  return (
    <section className="pb-12 sm:pb-16 lg:pb-20">
      <div className="container-site">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[var(--primary-deep)] text-white shadow-[0_28px_80px_rgba(6,40,72,0.28)] sm:rounded-[36px]">
          <Image
            src={asset("/images/campus-evening-web.jpg")}
            alt=""
            fill
            className="object-cover opacity-[0.28]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(6,40,72,0.96)_8%,rgba(10,61,98,0.88)_52%,rgba(6,40,72,0.72)_100%)]" />
          <div className="absolute -right-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,134,11,0.28),transparent_68%)] blur-2xl" />
          <div className="absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_70%)] blur-xl" />

          <div className="relative grid items-center gap-8 px-5 py-10 sm:gap-10 sm:px-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-14 lg:py-16">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[0.68rem] font-bold tracking-[0.22em] text-[var(--accent-soft)] uppercase backdrop-blur-sm">
                Department Milestone
              </div>

              <div className="mt-6 flex items-end justify-center gap-3 lg:justify-start">
                <span className="display-font text-[4.75rem] leading-none font-semibold tracking-[-0.06em] text-white sm:text-[7.5rem] lg:text-[9rem]">
                  10
                </span>
                <div className="mb-4 text-left">
                  <div className="text-xs font-bold tracking-[0.24em] text-[var(--accent)] uppercase">
                    Years
                  </div>
                  <div className="mt-1 text-lg font-semibold text-white/90 sm:text-xl">
                    of MME
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-center gap-3 text-sm font-semibold tracking-[0.16em] text-white/70 uppercase lg:justify-start">
                <span>2017</span>
                <span className="h-px w-10 bg-[linear-gradient(90deg,transparent,var(--accent),transparent)]" />
                <span>2027</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-[var(--accent-soft)] uppercase">
                Celebrating a Decade of Excellence
              </p>
              <h2 className="display-font mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
                Marking 10 Years of Metallurgical and Materials Engineering
              </h2>
              <div className="accent-rule mt-5" />
              <p className="mt-5 max-w-2xl text-[1.05rem] leading-8 text-white/82">
                <BrandName /> proudly celebrates the Department of
                Metallurgical and Materials Engineering’s 10th anniversary —
                a decade of research excellence, academic growth, and meaningful
                collaboration with industry and the global materials community.
              </p>
              <p className="mt-4 max-w-2xl text-[0.98rem] leading-8 text-white/72">
                From its beginnings in November 2017 to this international
                gathering from {site.dates}, the conference becomes a moment to
                honour progress made and renew the Department’s commitment to
                advancing materials science worldwide.
              </p>

              <div className="mt-8 grid gap-3 md:grid-cols-3">
                {milestones.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/12 bg-white/8 px-4 py-4 backdrop-blur-sm"
                  >
                    <div className="text-[0.65rem] font-bold tracking-[0.18em] text-[var(--accent-soft)] uppercase">
                      {item.label}
                    </div>
                    <div className="mt-2 text-lg font-semibold text-white">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <CtaButton href="/committee">Meet the Department</CtaButton>
                <CtaButton href="/speakers" variant="ghost">
                  View Speakers
                </CtaButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
