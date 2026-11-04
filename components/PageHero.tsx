import Image from "next/image";
import { site } from "@/lib/content";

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
          <div className="mb-3 text-xs font-semibold tracking-[0.24em] uppercase text-[var(--accent-soft)]">
            {site.shortName} · IIT Ropar
          </div>
          <h1 className="display-font text-4xl font-semibold text-white sm:text-5xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-4 max-w-2xl text-[1.05rem] leading-8 text-white/82">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
