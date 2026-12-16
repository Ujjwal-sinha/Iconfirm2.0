import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import CtaButton from "@/components/CtaButton";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Venue & Travel",
};

const travel = [
  {
    title: "By Air",
    text: "The nearest airport is Chandigarh International Airport, approximately 50 km from IIT Ropar. Taxi and cab services are readily available.",
  },
  {
    title: "By Rail",
    text: "Ropar Railway Station is the nearest railway station (~5 km) and is well connected with Chandigarh, Delhi, Ambala, and other major cities.",
  },
  {
    title: "By Road",
    text: "Ropar is well connected by road to Chandigarh and Delhi through national highways and state transport services.",
  },
];

const stay = [
  {
    title: "Institute Guest House",
    text: "Well-furnished rooms with modern amenities are available inside IIT Ropar campus for invited speakers and selected delegates.",
  },
  {
    title: "Hostel Accommodation",
    text: "Student hostels may be allotted to participants depending upon availability. Basic facilities and dining options are available.",
  },
  {
    title: "Nearby Hotels",
    text: "Preferential rates at nearby hotels will be shared with registered participants for convenient off-campus stay options.",
  },
];

export default function VenueTravelPage() {
  return (
    <>
      <PageHero
        title="Venue, Accommodation & Travel"
        subtitle={`Participants attending ${site.shortName} are welcome to stay at IIT Ropar campus subject to availability.`}
        image="/images/campus-evening-web.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="surface-card rounded-[32px] p-8 shadow-[0_18px_50px_rgba(7,42,64,0.06)]">
              <SectionHeading
                align="left"
                eyebrow="Conference Venue"
                title={site.institute}
                description="IIT Ropar Main Campus, Rupnagar (Ropar), Punjab – 140001, India."
              />
              <p className="text-sm leading-7 text-[var(--muted)]">
                IIT Ropar is an Institute of National Importance and one of
                India’s leading research universities, known for cutting-edge
                research, innovation, and world-class infrastructure in science
                and engineering.
              </p>
            </div>
            <div className="relative min-h-72 overflow-hidden rounded-[32px]">
              <Image
                src={asset("/images/campus-aerial-web.jpg")}
                alt="IIT Ropar campus aerial view"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow="Stay"
              title="Accommodation Facilities"
              description="Comfortable accommodation options are available for delegates and invited speakers during the symposium."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {stay.map((item) => (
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
            <SectionHeading
              eyebrow="Getting Here"
              title="Travel Information"
              description="IIT Ropar is well connected by air, rail, and road networks from major cities across India."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {travel.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[28px] border border-[var(--line)] bg-white p-6"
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
          <div className="mt-12 rounded-[28px] bg-[var(--primary)] p-8 text-white">
            <h3 className="display-font text-2xl">Important Note</h3>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/80">
              Accommodation is subject to availability and provided on a
              chargeable basis. Participants are required to pay separately for
              accommodation during registration.
            </p>
            <div className="mt-6">
              <CtaButton href="/contact" variant="secondary">
                Contact Organizers
              </CtaButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
