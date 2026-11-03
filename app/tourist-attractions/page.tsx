import type { Metadata } from "next";
import CtaButton from "@/components/CtaButton";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { touristAttractions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tourist Attractions",
};

export default function TouristAttractionsPage() {
  return (
    <>
      <PageHero
        title="Tourist Attractions"
        subtitle="Explore heritage, spirituality, and the Himalayan foothills around IIT Ropar while attending iConFIRM 2.0."
        image="/images/campus-3-web.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Nearby Destinations"
            title="Explore Around IIT Ropar"
            description="From heritage museums and sacred sites to hill stations and engineering marvels, these attractions offer memorable experiences within easy reach of the campus."
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {touristAttractions.map((place) => (
              <article
                key={place.name}
                className="surface-card rounded-[28px] p-6 shadow-[0_18px_50px_rgba(7,42,64,0.06)]"
              >
                <div className="mb-4 inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold tracking-[0.14em] uppercase text-[var(--accent)]">
                  {place.distance}
                </div>
                <h3 className="text-xl font-semibold text-[var(--primary)]">
                  {place.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {place.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <CtaButton href="/venue-travel">Venue Information</CtaButton>
            <CtaButton href="/venue-travel" variant="outline">
              Accommodation
            </CtaButton>
            <CtaButton href="/contact" variant="secondary">
              Travel Assistance
            </CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}
