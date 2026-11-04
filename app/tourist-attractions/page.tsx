import type { Metadata } from "next";
import Image from "next/image";
import CtaButton from "@/components/CtaButton";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { touristAttractions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tourist Attractions",
};

const featured = touristAttractions.slice(0, 2);
const gallery = touristAttractions.slice(2);

export default function TouristAttractionsPage() {
  return (
    <>
      <PageHero
        title="Tourist Attractions"
        subtitle="Heritage, spirituality, and Himalayan foothills — curated day trips within easy reach of IIT Ropar during iConFIRM 2.0."
        image="/images/tourist/virasat-e-khalsa.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <div className="grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <SectionHeading
              align="left"
              eyebrow="Around the Campus"
              title="Discover the Region Beyond the Conference"
              description="Punjab’s sacred cities, Chandigarh’s modernist landmarks, and nearby hill stations offer a refined escape between sessions — all reachable in a day from IIT Ropar."
            />

            <div className="grid h-full min-h-64 grid-cols-[1.15fr_0.85fr] gap-3">
              <div className="relative overflow-hidden rounded-[22px]">
                <Image
                  src="/images/tourist/virasat-e-khalsa-2.jpg"
                  alt="Virasat-e-Khalsa museum"
                  fill
                  className="object-cover transition duration-700 ease-out hover:scale-105"
                  sizes="(max-width: 1024px) 55vw, 280px"
                />
              </div>
              <div className="grid gap-3">
                <div className="relative min-h-28 overflow-hidden rounded-[22px]">
                  <Image
                    src="/images/tourist/sukhna-lake-2.jpg"
                    alt="Sukhna Lake, Chandigarh"
                    fill
                    className="object-cover transition duration-700 ease-out hover:scale-105"
                    sizes="(max-width: 1024px) 40vw, 200px"
                  />
                </div>
                <div className="relative min-h-28 overflow-hidden rounded-[22px]">
                  <Image
                    src="/images/tourist/shimla-2.jpg"
                    alt="Shimla hills"
                    fill
                    className="object-cover transition duration-700 ease-out hover:scale-105"
                    sizes="(max-width: 1024px) 40vw, 200px"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 space-y-8">
            {featured.map((place, index) => (
              <article
                key={place.name}
                className={`group surface-card overflow-hidden rounded-[32px] shadow-[0_22px_60px_rgba(7,42,64,0.08)] lg:grid lg:min-h-[340px] lg:grid-cols-2 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative min-h-64 overflow-hidden lg:min-h-full">
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,40,72,0.45)] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[rgba(6,40,72,0.12)]" />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-[var(--accent-soft)] px-3.5 py-1 text-[0.68rem] font-bold tracking-[0.16em] text-[var(--accent)] uppercase">
                      {place.tag}
                    </span>
                    <span className="text-xs font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
                      {place.distance} from campus
                    </span>
                  </div>
                  <h3 className="display-font text-3xl font-semibold text-[var(--primary)] sm:text-4xl">
                    {place.name}
                  </h3>
                  <div className="accent-rule mt-5" />
                  <p className="mt-5 max-w-md text-[1.02rem] leading-8 text-[var(--muted)]">
                    {place.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-20">
            <SectionHeading
              eyebrow="Day Trips"
              title="More Places Worth Visiting"
              description="Hill temples, engineering landmarks, and modernist cityscapes — each a memorable extension of your stay in Ropar."
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {gallery.map((place) => (
                <article
                  key={place.name}
                  className="group relative isolate overflow-hidden rounded-[28px] shadow-[0_18px_50px_rgba(7,42,64,0.08)]"
                >
                  <div className="relative aspect-[4/5] sm:aspect-[5/6]">
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      className="object-cover transition duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,40,72,0.92)] via-[rgba(6,40,72,0.35)] to-[rgba(6,40,72,0.08)]" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-white/12 px-2.5 py-1 text-[0.65rem] font-bold tracking-[0.14em] text-white/90 uppercase backdrop-blur-sm">
                        {place.tag}
                      </span>
                      <span className="text-[0.7rem] font-semibold tracking-[0.12em] text-[var(--accent-soft)] uppercase">
                        {place.distance}
                      </span>
                    </div>
                    <h3 className="display-font text-2xl font-semibold text-white">
                      {place.name}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-7 text-white/78">
                      {place.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-16 overflow-hidden rounded-[32px] border border-[var(--line)] bg-[linear-gradient(135deg,rgba(6,40,72,0.96),rgba(10,61,98,0.9)_55%,rgba(184,134,11,0.55))] p-8 text-white shadow-[0_24px_60px_rgba(7,42,64,0.16)] sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_auto]">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[var(--accent-soft)] uppercase">
                  Plan Your Visit
                </p>
                <h3 className="display-font mt-3 text-3xl font-semibold sm:text-4xl">
                  Combine conference days with curated regional travel
                </h3>
                <p className="mt-4 max-w-2xl text-[0.98rem] leading-8 text-white/80">
                  Need help arranging local transport or nearby stays? Our venue
                  and contact teams can guide you on routes from campus to these
                  destinations.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <CtaButton href="/venue-travel">Venue & Travel</CtaButton>
                <CtaButton href="/contact" variant="ghost">
                  Travel Assistance
                </CtaButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
