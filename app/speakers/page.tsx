import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { speakers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Speakers",
};

export default function SpeakersPage() {
  return (
    <>
      <PageHero
        title="Plenary & Keynote Speakers"
        subtitle="Distinguished researchers from around the world will share advances in materials science."
        image="/images/campus-aerial-web.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <div className="mb-10 rounded-[28px] border border-[var(--line)] bg-[var(--primary)] px-6 py-5 text-sm leading-7 text-white/85">
            {speakers.note}
          </div>

          <SectionHeading
            eyebrow="Plenary"
            title="Plenary Speakers"
            description="Confirmed plenary speakers will be listed here."
          />
          <div className="mb-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {speakers.plenary.map((speaker) => (
              <article
                key={`${speaker.name}-plenary`}
                className="surface-card rounded-[28px] p-6 shadow-[0_18px_50px_rgba(7,42,64,0.06)]"
              >
                <div className="mb-4 h-40 rounded-2xl bg-[linear-gradient(135deg,#0b3d5c,#1b6ca8)]" />
                <h3 className="text-xl font-semibold text-[var(--primary)]">
                  {speaker.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--accent)]">
                  {speaker.affiliation}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {speaker.topic}
                </p>
              </article>
            ))}
          </div>

          <SectionHeading
            eyebrow="Keynote"
            title="Keynote Speakers (Tentative)"
            description="Keynote speakers and topics will be updated as confirmations arrive."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {speakers.keynote.map((speaker) => (
              <article
                key={`${speaker.name}-keynote`}
                className="surface-card rounded-[28px] p-6 shadow-[0_18px_50px_rgba(7,42,64,0.06)]"
              >
                <div className="mb-4 h-40 rounded-2xl bg-[linear-gradient(135deg,#c45c26,#e2a174)]" />
                <h3 className="text-xl font-semibold text-[var(--primary)]">
                  {speaker.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--accent)]">
                  {speaker.affiliation}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {speaker.topic}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
