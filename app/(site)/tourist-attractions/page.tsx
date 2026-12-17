import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import CtaButton from "@/components/CtaButton";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { site, touristAttractions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tourist Attractions",
};

const featured = touristAttractions.slice(0, 2);
const gallery = touristAttractions.slice(2);

function AttractionRow({
  place,
  reverse = false,
  priority = false,
}: {
  place: (typeof touristAttractions)[number];
  reverse?: boolean;
  priority?: boolean;
}) {
  return (
    <article
      className={`group surface-card overflow-hidden rounded-[32px] shadow-[0_22px_60px_rgba(7,42,64,0.08)] lg:grid lg:min-h-[300px] lg:grid-cols-2 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="relative min-h-72 overflow-hidden sm:min-h-80 lg:min-h-full">
        <Image
          src={asset(place.image)}
          alt={place.name}
          fill
          className={`object-cover transition duration-700 ease-out group-hover:scale-[1.04] ${
            "imageClassName" in place ? (place.imageClassName ?? "") : ""
          }`}
          sizes="(max-width: 1024px) 100vw, 50vw"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "low"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,40,72,0.45)] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[rgba(6,40,72,0.12)]" />
      </div>
      <div className="flex flex-col justify-center px-5 py-7 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[var(--accent-soft)] px-3.5 py-1 text-[0.68rem] font-bold tracking-[0.16em] text-[var(--accent)] uppercase">
            {place.tag}
          </span>
          <span className="text-[0.65rem] font-bold tracking-[0.14em] text-[var(--muted)] uppercase sm:text-xs">
            {place.distance} from campus
          </span>
        </div>
        <h3 className="display-font text-2xl font-bold text-[var(--primary)] sm:text-3xl md:text-4xl">
          {place.name}
        </h3>
        <div className="accent-rule mt-4" />
        <p className="mt-4 max-w-md text-base font-medium leading-8 text-[var(--muted)] sm:text-lg">
          {place.description}
        </p>
      </div>
    </article>
  );
}

function IntroMosaic({
  eyebrow,
  title,
  description,
  shots,
}: {
  eyebrow: string;
  title: string;
  description: string;
  shots: { src: string; alt: string }[];
}) {
  const [primary, secondary, tertiary] = shots;

  return (
    <div className="grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <SectionHeading
        align="left"
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div className="grid h-full min-h-56 grid-cols-1 gap-3 sm:min-h-64 sm:grid-cols-[1.15fr_0.85fr]">
        <div className="relative aspect-[4/5] min-h-48 overflow-hidden rounded-[22px] sm:aspect-auto sm:min-h-0">
          <Image
            src={asset(primary.src)}
            alt={primary.alt}
            fill
            className="object-cover transition duration-700 ease-out hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 280px"
          />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
          <div className="relative min-h-28 overflow-hidden rounded-[22px] sm:min-h-28">
            <Image
              src={asset(secondary.src)}
              alt={secondary.alt}
              fill
              className="object-cover transition duration-700 ease-out hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 200px"
            />
          </div>
          <div className="relative min-h-28 overflow-hidden rounded-[22px] sm:min-h-28">
            <Image
              src={asset(tertiary.src)}
              alt={tertiary.alt}
              fill
              className="object-cover transition duration-700 ease-out hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 200px"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TouristAttractionsPage() {
  return (
    <>
      <PageHero
        title="Tourist Attractions"
        subtitle={`Heritage, spirituality, and Himalayan foothills — curated day trips within easy reach of IIT Ropar during ${site.shortName}.`}
        image="/images/tourist/virasat-e-khalsa.jpg"
      />

      <section className="section-pad">
        <div className="container-site">
          <IntroMosaic
            eyebrow="Around the Campus"
            title="Discover the Region Beyond the Conference"
            description="Punjab’s sacred cities, Chandigarh’s modernist landmarks, and nearby hill stations offer a refined escape between sessions — all reachable in a day from IIT Ropar."
            shots={[
              {
                src: "/images/tourist/virasat-e-khalsa-2.jpg",
                alt: "Virasat-e-Khalsa museum",
              },
              {
                src: "/images/tourist/sukhna-lake-2.jpg",
                alt: "Sukhna Lake, Chandigarh",
              },
              {
                src: "/images/tourist/shimla-2.jpg",
                alt: "Shimla hills",
              },
            ]}
          />

          <div className="mt-16 space-y-8">
            {featured.map((place, index) => (
              <AttractionRow
                key={place.name}
                place={place}
                reverse={index % 2 === 1}
                priority={index === 0}
              />
            ))}
          </div>

          <div className="mt-20">
            <IntroMosaic
              eyebrow="Day Trips"
              title="More Places Worth Visiting"
              description="Hill temples, engineering landmarks, and modernist cityscapes — each a memorable extension of your stay in Ropar."
              shots={[
                {
                  src: "/images/tourist/kasauli-2.webp",
                  alt: "Kasauli hill station",
                },
                {
                  src: "/images/tourist/rock-garden.jpg",
                  alt: "Rock Garden, Chandigarh",
                },
                {
                  src: "/images/tourist/naina-devi.jpg",
                  alt: "Naina Devi Temple",
                },
              ]}
            />

            <div className="mt-16 space-y-8">
              {gallery.map((place, index) => (
                <AttractionRow
                  key={place.name}
                  place={place}
                  reverse={index % 2 === 1}
                />
              ))}
            </div>
          </div>

          <div className="mt-16 overflow-hidden rounded-[32px] border border-[var(--line)] bg-[linear-gradient(135deg,rgba(6,40,72,0.96),rgba(10,61,98,0.9)_55%,rgba(184,134,11,0.55))] p-8 text-white shadow-[0_24px_60px_rgba(7,42,64,0.16)] sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_auto]">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[var(--accent-soft)] uppercase">
                  Plan Your Visit
                </p>
                <h3 className="display-font mt-3 text-3xl font-bold sm:text-4xl">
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
