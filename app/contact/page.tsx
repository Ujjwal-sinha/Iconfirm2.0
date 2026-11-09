import type { Metadata } from "next";
import CtaButton from "@/components/CtaButton";
import MailtoLink from "@/components/MailtoLink";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="For conference-related queries including abstract submission, registration, accommodation, sponsorship, or participation details."
        image="/images/campus-evening-web.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Get In Touch"
            title={`Contact ${site.shortName}`}
            description="Reach the organising team at the Department of Metallurgical and Materials Engineering, IIT Ropar."
          />

          <div className="grid gap-5 md:grid-cols-3">
            <article className="surface-card rounded-[28px] p-6 shadow-[0_18px_50px_rgba(7,42,64,0.06)]">
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--accent)]">
                Conference Venue
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {site.institute}
                <br />
                Rupnagar, Punjab – 140001
                <br />
                India
              </p>
            </article>

            <article className="surface-card rounded-[28px] p-6 shadow-[0_18px_50px_rgba(7,42,64,0.06)]">
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--accent)]">
                Email
              </div>
              <MailtoLink
                subject={`${site.shortName} Enquiry`}
                className="mt-4 block text-lg font-semibold text-[var(--primary)]"
              >
                {site.email}
              </MailtoLink>
              <p className="mt-2 text-sm text-[var(--muted)]">
                For all conference communications
              </p>
            </article>

            <article className="surface-card rounded-[28px] p-6 shadow-[0_18px_50px_rgba(7,42,64,0.06)]">
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--accent)]">
                Department Website
              </div>
              <a
                href={site.deptWebsite}
                target="_blank"
                rel="noreferrer"
                className="mt-4 block text-lg font-semibold text-[var(--primary)]"
              >
                mme.iitrpr.ac.in
              </a>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Department of Metallurgical and Materials Engineering
              </p>
            </article>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="rounded-[28px] border border-[var(--line)] bg-white p-8">
              <h3 className="display-font text-2xl text-[var(--primary)]">
                Organising Department
              </h3>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {site.departmentShort}
                <br />
                {site.institute}
                <br />
                Punjab – 140001, India
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                Convenor: Dr. Avala Lavakumar
              </p>
            </article>

            <article className="rounded-[28px] bg-[var(--primary)] p-8 text-white">
              <h3 className="display-font text-2xl">Need Assistance?</h3>
              <p className="mt-4 text-sm leading-7 text-white/80">
                For registration, sponsorship, and general queries, write to the
                conference email and the organising team will respond with the
                latest information.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <MailtoLink className="inline-flex w-full items-center justify-center rounded-xl bg-white px-6 py-3 text-base font-bold tracking-wide text-[var(--primary)] transition hover:bg-[var(--accent-soft)] sm:w-auto">
                  Email Organisers
                </MailtoLink>
                <CtaButton href="/sponsorships" variant="ghost">
                  Sponsorship Enquiries
                </CtaButton>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
