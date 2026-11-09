import Image from "next/image";
import BrandName from "@/components/BrandName";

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
        src={image}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(6,40,72,0.92)] via-[rgba(6,40,72,0.78)] to-[rgba(6,40,72,0.42)]" />
      <div className="container-site relative py-20 sm:py-24">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-3 text-sm font-bold tracking-[0.12em] text-[var(--accent-soft)]">
            <BrandName />
            <span className="tracking-[0.24em] uppercase"> · IIT Ropar</span>
          </div>
          <h1 className="display-font text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            {title}
          </h1> 
          {subtitle ? (
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/82">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
