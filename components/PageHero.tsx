import Image from "next/image";
import BrandName from "@/components/BrandName";
import { asset } from "@/lib/basePath";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  image?: string;
};

export default function PageHero({
  title,
  subtitle,
  image = "/images/campus-evening-web.jpg",
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src={asset(image)}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(6,40,72,0.92)] via-[rgba(6,40,72,0.78)] to-[rgba(6,40,72,0.42)]" />
      <div className="container-site relative py-14 sm:py-20 md:py-24">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-3 text-xs font-bold tracking-[0.12em] text-[var(--accent-soft)] sm:text-sm">
            <BrandName />
            <span className="tracking-[0.24em] uppercase"> · IIT Ropar</span>
          </div>
          <h1 className="display-font text-balance text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/82 sm:text-lg sm:leading-8">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
