import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { programme, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Schedule",
};

export default function SchedulePage() {
  return (
    <>
      <PageHero
        title="Technical Programme"
        subtitle={`Tentative four-day schedule for ${site.shortName}. Detailed session timings will be released closer to the conference.`}
        image="/images/campus-october-web.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Programme Overview"
            title="Tentative Conference Schedule"
            description="Select a day overview below. Parallel technical sessions, posters, and industry engagements will be updated as the programme is finalised."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            {programme.map((day) => (
              <article
                key={day.day}
                className="surface-card overflow-hidden rounded-[28px] shadow-[0_18px_50px_rgba(7,42,64,0.06)]"
              >
                <div className="bg-[var(--primary)] px-6 py-5 text-white">
                  <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--accent-soft)]">
                    {day.day}
                  </div>
                  <h3 className="display-font mt-2 text-2xl">{day.date}</h3>
                </div>
                <ul className="space-y-3 p-6">
                  {day.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-2xl bg-[var(--background)] px-4 py-3 text-sm leading-7 text-[var(--muted)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
