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
    <section className="relative isolate min-h-[min(100svh,920px)] overflow-hidden">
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

      <div className="container-site relative flex min-h-[min(100svh,920px)] flex-col items-center justify-start pt-8 pb-14 text-center text-white sm:pt-10 sm:pb-16">
        <div className="animate-fade-up mb-4 flex items-center justify-center gap-3.5 sm:mb-5 sm:gap-4">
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
          src="/brand/iconfirm-hero.png"
          alt={site.shortName}
          size={520}
          priority
          spinOnRoute
          className="animate-float mb-4 h-32 w-32 object-contain sm:mb-5 sm:h-40 sm:w-40 md:h-44 md:w-44"
        />

        <p className="animate-fade-up delay-1 mb-2 text-xs font-semibold tracking-[0.24em] uppercase text-[var(--accent-soft)]">
          Organised by {site.departmentShort}
        </p>

        <h1 className="display-font animate-fade-up delay-1 max-w-5xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          {site.shortName}
        </h1>

        <p className="animate-fade-up delay-2 mt-3 max-w-3xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
          {site.fullName}
        </p>

        <p className="animate-fade-up delay-2 mt-2 text-sm font-medium text-[var(--accent-soft)] sm:text-base">
          {site.dates} · {site.venue}
        </p>

        <p className="animate-fade-up delay-3 mt-3 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
          {site.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-6 flex flex-wrap items-center justify-center gap-3">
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
