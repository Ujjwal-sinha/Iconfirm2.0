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
    <section className="relative isolate h-[calc(100svh-4.25rem)] max-h-[860px] min-h-[560px] overflow-hidden">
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

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,40,72,0.58)_0%,rgba(6,40,72,0.74)_45%,rgba(6,40,72,0.93)_100%)]" />

      <div className="container-site relative flex h-full flex-col items-center justify-center px-4 py-6 pb-20 text-center text-white sm:py-8 sm:pb-24">
        <div className="animate-fade-up mb-4 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md sm:mb-5 sm:px-5">
          <span className="display-font text-lg font-bold text-[var(--accent-soft)] sm:text-xl">
            10
          </span>
          <span className="hidden h-4 w-px bg-white/25 sm:block" />
          <span className="text-[0.72rem] font-bold tracking-[0.14em] text-white uppercase sm:text-xs sm:tracking-[0.16em]">
            Years of MME · 2017–2027
          </span>
        </div>

        <BrandLogo
          src="/brand/iconfirm-hero.png"
          alt={site.shortName}
          size={340}
          priority
          spinOnRoute
          className="animate-float mb-3 h-24 w-24 object-contain sm:mb-4 sm:h-32 sm:w-32 md:h-36 md:w-36"
        />

        <p className="animate-fade-up delay-1 mb-2 max-w-[24rem] text-[0.68rem] font-bold tracking-[0.18em] text-[var(--accent-soft)] uppercase sm:mb-2.5 sm:max-w-none sm:text-xs sm:tracking-[0.2em]">
          Organised by {site.departmentShort}
        </p>

        <h1 className="display-font animate-fade-up delay-1 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {site.shortName}
        </h1>

        <p className="animate-fade-up delay-2 mx-auto mt-2.5 max-w-3xl text-base leading-7 text-white/90 sm:mt-3 sm:text-lg sm:leading-8">
          {site.fullName}
        </p>

        <div className="animate-fade-up delay-2 mt-3.5 flex flex-wrap items-center justify-center gap-2.5 text-sm font-semibold sm:mt-4 sm:gap-3 sm:text-base">
          <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[var(--accent-soft)] backdrop-blur-sm">
            {site.dates}
          </span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90 backdrop-blur-sm">
            {site.venueShort}
          </span>
        </div>

        <p className="animate-fade-up delay-3 mx-auto mt-3.5 hidden max-w-2xl text-base leading-7 text-white/72 sm:mt-4 sm:block">
          {site.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-6 sm:gap-3">
          <CtaButton href="/#themes">Explore Themes</CtaButton>
          <CtaButton href="/registration" variant="secondary">
            Register
          </CtaButton>
          <CtaButton href="/sponsorships" variant="ghost">
            Sponsor
          </CtaButton>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center px-4 pb-4 sm:pb-5 lg:pb-6">
        <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-white shadow-[0_10px_30px_rgba(6,40,72,0.25)] backdrop-blur-md sm:gap-3.5 sm:px-5 sm:py-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/40 sm:h-12 sm:w-12">
            <Image
              src="/brand/iit-ropar.png"
              alt="Indian Institute of Technology Ropar"
              width={96}
              height={96}
              className="h-[86%] w-[86%] object-contain"
              priority
            />
          </div>
          <div className="min-w-0 text-left">
            <div className="text-[0.65rem] font-bold tracking-[0.18em] text-white/60 uppercase sm:text-[0.7rem]">
              Host Institute
            </div>
            <div className="mt-0.5 text-sm font-bold tracking-[-0.015em] text-white sm:text-[0.95rem]">
              {site.institute}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
