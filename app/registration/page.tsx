import type { Metadata } from "next";
import CtaButton from "@/components/CtaButton";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { registrationFees, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Registration",
};

const steps = [
  "Visit the conference website",
  "Create account / submit registration form",
  "Complete payment",
  "Receive confirmation",
];

const benefits = [
  {
    title: "Technical Sessions",
    text: "Access keynote talks, invited lectures, and technical sessions.",
  },
  {
    title: "Conference Materials",
    text: "Receive conference kit materials and programme documents.",
  },
  {
    title: "Networking",
    text: "Interact with researchers, academicians, and industry experts.",
  },
];

export default function RegistrationPage() {
  return (
    <>
      <PageHero
        title="Registration"
        subtitle={`${site.fullName} (${site.shortName})`}
        image="/images/campus-entrance-web.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Participation"
            title="Registration Categories"
            description={`Early bird and regular registration fees for ${site.shortName}.`}
          />

          <div className="overflow-hidden rounded-[28px] border border-[var(--line)] bg-white shadow-[0_18px_50px_rgba(7,42,64,0.06)]">
            <div className="overflow-x-auto [-webkit-overflow-scrolling:touch]">
              <table className="w-full min-w-[28rem] text-left">
                <thead className="bg-[var(--primary)] text-white">
                  <tr>
                    <th className="px-5 py-4 text-sm font-semibold">Category</th>
                    <th className="px-5 py-4 text-sm font-semibold">Early Bird</th>
                    <th className="px-5 py-4 text-sm font-semibold">Regular</th>
                  </tr>
                </thead>
                <tbody>
                  {registrationFees.map((fee) => (
                    <tr
                      key={fee.category}
                      className="border-t border-[var(--line)]"
                    >
                      <td className="px-5 py-4 text-sm font-medium text-[var(--primary)]">
                        {fee.category}
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-[var(--accent)]">
                        {fee.early}
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-[var(--primary)]">
                        {fee.regular}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 rounded-[20px] border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-6 py-5 text-[0.98rem] leading-8 text-[var(--primary)]">
            Early bird registration is available until 15 July 2027. Final
            registration closes on 31 October 2027. Fee updates for
            international delegates will be announced if applicable.
          </div>

          <div className="mt-16">
            <SectionHeading eyebrow="Why Register" title="Registration Benefits" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((item) => (
                <article
                  key={item.title}
                  className="surface-card rounded-[28px] p-6 shadow-[0_18px_50px_rgba(7,42,64,0.06)]"
                >
                  <h3 className="text-xl font-semibold text-[var(--primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <SectionHeading eyebrow="Process" title="How to Register" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className="rounded-[24px] border border-[var(--line)] bg-white p-6"
                >
                  <div className="mb-4 text-xs font-bold tracking-[0.18em] uppercase text-[var(--accent)]">
                    Step {index + 1}
                  </div>
                  <p className="text-sm leading-7 text-[var(--primary)]">
                    {step}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <CtaButton href="/contact">Register Now</CtaButton>
            </div>
          </div>

          <div className="mt-16 rounded-[28px] border border-[var(--line)] bg-white p-8">
            <h3 className="display-font text-2xl text-[var(--primary)]">
              Accommodation Information
            </h3>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)]">
              Accommodation is subject to availability and will be provided on a
              chargeable basis. On-campus and nearby hotel options will be
              shared with preferential rates for registered participants.
              Accommodation charges are not included in the registration fee.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
