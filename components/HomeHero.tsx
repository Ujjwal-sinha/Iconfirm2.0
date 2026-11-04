"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroImages, site } from "@/lib/content";
import BrandLogo from "./BrandLogo";
import CtaButton from "./CtaButton";

export default function HomeHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroImages.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative isolate min-h-[92vh] overflow-hidden">
      {heroImages.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt="IIT Ropar campus"
          fill
          priority={i === 0}
          className={`object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          sizes="100vw"
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(6,40,72,0.52)] via-[rgba(6,40,72,0.72)] to-[rgba(6,40,72,0.94)]" />

      <div className="container-site relative flex min-h-[92vh] flex-col items-center justify-center py-20 text-center text-white sm:py-24">
        <div className="animate-fade-up mb-5 flex items-center justify-center gap-3.5 sm:mb-6 sm:gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/40 sm:h-14 sm:w-14">
            <Image
              src="/brand/iit-ropar.png"
              alt="Indian Institute of Technology Ropar"
              width={112}
              height={112}
              className="h-[86%] w-[86%] object-contain"
              priority
            />
          </div>
          <div className="text-left">
            <div className="text-[0.65rem] font-semibold tracking-[0.2em] uppercase text-white/55">
              Host Institute
            </div>
            <div className="mt-0.5 text-sm font-semibold tracking-[-0.015em] text-white sm:text-[0.95rem]">
              {site.institute}
            </div>
          </div>
        </div>

        <BrandLogo
          src="/brand/iconfirm-with-date.png"
          alt={`${site.shortName} — ${site.datesShort}`}
          size={520}
          priority
          spinOnRoute
          className="animate-float mb-6 h-[7.5rem] w-auto max-w-[min(82vw,17rem)] object-contain sm:mb-7 sm:h-36 sm:max-w-[20rem] md:h-40 md:max-w-[22rem]"
        />

        <p className="animate-fade-up delay-1 mb-3 text-xs font-semibold tracking-[0.24em] uppercase text-[var(--accent-soft)]">
          Organised by {site.departmentShort}
        </p>

        <h1 className="display-font animate-fade-up delay-1 max-w-5xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          {site.shortName}
        </h1>

        <p className="animate-fade-up delay-2 mt-4 max-w-3xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
          {site.fullName}
        </p>

        <p className="animate-fade-up delay-2 mt-3 text-sm font-medium text-[var(--accent-soft)] sm:text-base">
          {site.dates} · {site.venue}
        </p>

        <p className="animate-fade-up delay-3 mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
          {site.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-8 flex flex-wrap items-center justify-center gap-3">
          <CtaButton href="/#themes">Explore Conference Themes</CtaButton>
          <CtaButton href="/sponsorships" variant="ghost">
            Sponsorship Opportunities
          </CtaButton>
          <CtaButton href="/contact" variant="secondary">
            Contact Us
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
