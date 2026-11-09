import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { committee, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Committee",
};

export default function CommitteePage() {
  return (
    <>
      <PageHero
        title="Organizing Committee"
        subtitle={`Leadership and committees guiding ${site.shortName} at IIT Ropar.`}
        image="/images/campus-building-web.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Leadership"
            title="Conference Leadership"
            description={`Key organising roles for ${site.shortName}. Additional committee members will be announced shortly.`}
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {committee.leadership.map((person) => (
              <article
                key={person.role}
                className="surface-card rounded-[28px] p-7 text-center shadow-[0_18px_50px_rgba(7,42,64,0.06)]"
              >
                <div className="mb-5 inline-flex rounded-lg bg-[var(--primary)] px-4 py-2 text-xs font-bold tracking-[0.16em] uppercase text-white">
                  {person.role}
                </div>
                <div className="mx-auto mb-5 flex h-28 w-28 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0a3d62,#b8860b)] text-3xl font-semibold text-white">
                  {person.name.charAt(0)}
                </div>
                <h3 className="display-font text-2xl text-[var(--primary)]">
                  {person.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {person.affiliation}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {committee.notes.map((note) => (
              <div
                key={note}
                className="rounded-[24px] border border-[var(--line)] bg-white px-5 py-6 text-sm font-medium text-[var(--primary)]"
              >
                {note}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
