import type { Metadata } from "next";
import CtaButton from "@/components/CtaButton";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ThemeCards from "@/components/ThemeCards";
import { awards, importantDates, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Abstract Submission",
};

const guidelines = [
  "Original research aligned with conference themes",
  "Abstracts in English",
  "PDF format using the official template",
  "Select the most relevant thematic area",
  "Registration required for presenting authors",
];

const workflow = [
  "Prepare abstract",
  "Select theme",
  "Upload PDF",
  "Confirmation",
  "Review",
  "Acceptance",
];

export default function AbstractSubmissionPage() {
  const abstractDates = importantDates.slice(0, 3);

  return (
    <>
      <PageHero
        title="Abstract Submission"
        subtitle={`Present your latest research in metallurgy and materials science at ${site.shortName}.`}
        image="/images/campus-3-web.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <div className="mesh-panel rounded-[32px] border border-[var(--line)] p-8 sm:p-10">
            <SectionHeading
              align="left"
              eyebrow="Call for Abstracts"
              title="Share Your Research"
              description={`${site.shortName} invites abstracts spanning fundamental discoveries and industrial applications in materials research.`}
            />
            <div className="flex flex-wrap gap-3">
              <CtaButton href={`mailto:${site.email}`}>Submit Abstract</CtaButton>
              <CtaButton href="/important-dates" variant="outline">
                View Timeline
              </CtaButton>
            </div>
          </div>

          <div className="mt-12 rounded-[28px] border border-[var(--line)] bg-[var(--primary)] p-8 text-white">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--accent-soft)]">
              Publication Opportunity
            </div>
            <h3 className="display-font mt-3 text-3xl">
              Selected Papers for Peer-Reviewed Journals
            </h3>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/80">
              Selected papers will be considered for publication in reputed
              peer-reviewed journals, subject to the journal’s standard review
              process. Awards will also recognise outstanding contributions.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {awards.map((award) => (
                <div
                  key={award}
                  className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-medium"
                >
                  {award}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow="Research Tracks"
              title="Conference Themes"
              description="Choose the thematic area that best matches your contribution."
            />
            <ThemeCards />
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <div className="surface-card rounded-[28px] p-8">
              <h3 className="display-font text-2xl text-[var(--primary)]">
                Abstract Timeline
              </h3>
              <div className="mt-6 space-y-4">
                {abstractDates.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--background)] px-4 py-4"
                  >
                    <span className="text-sm font-medium text-[var(--primary)]">
                      {item.label}
                    </span>
                    <span className="text-sm font-bold text-[var(--accent)]">
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-[28px] p-8">
              <h3 className="display-font text-2xl text-[var(--primary)]">
                Submission Guidelines
              </h3>
              <ul className="mt-6 space-y-3">
                {guidelines.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl bg-[var(--background)] px-4 py-3 text-sm leading-7 text-[var(--muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12">
            <SectionHeading eyebrow="Process" title="Submission Workflow" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {workflow.map((step, index) => (
                <div
                  key={step}
                  className="rounded-[24px] border border-[var(--line)] bg-white p-5 text-center"
                >
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <div className="text-sm font-semibold text-[var(--primary)]">
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
