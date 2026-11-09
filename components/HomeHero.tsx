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

      <div className="container-site relative flex h-full flex-col items-center justify-center px-4 py-6 text-center text-white sm:py-8">
        <div className="animate-fade-up mb-3 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md sm:mb-4 sm:gap-x-2.5 sm:px-4 sm:py-2">
          <span className="display-font text-base font-bold text-[var(--accent-soft)] sm:text-lg">
            10
          </span>
          <span className="hidden h-3.5 w-px bg-white/25 sm:block" />
          <span className="text-[0.65rem] font-bold tracking-[0.14em] text-white uppercase sm:text-[0.72rem] sm:tracking-[0.16em]">
            Years of MME · 2017–2027
          </span>
        </div>

        <div className="animate-fade-up mb-3 flex items-center justify-center gap-2.5 sm:mb-4 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/35 sm:h-10 sm:w-10">
            <Image
              src="/brand/iit-ropar.png"
              alt="Indian Institute of Technology Ropar"
              width={80}
              height={80}
              className="h-[86%] w-[86%] object-contain"
              priority
            />
          </div>
          <div className="text-left">
            <div className="text-[0.58rem] font-bold tracking-[0.18em] text-white/55 uppercase">
              Host Institute
            </div>
            <div className="mt-0.5 text-[0.82rem] font-semibold tracking-[-0.015em] text-white sm:text-sm">
              {site.institute}
            </div>
          </div>
        </div>

        <BrandLogo
          src="/brand/iconfirm-hero.png"
          alt={site.shortName}
          size={320}
          priority
          spinOnRoute
          className="animate-float mb-3 h-20 w-20 object-contain sm:mb-4 sm:h-28 sm:w-28 md:h-32 md:w-32"
        />

        <p className="animate-fade-up delay-1 mb-1.5 max-w-[22rem] text-[0.62rem] font-bold tracking-[0.18em] text-[var(--accent-soft)] uppercase sm:mb-2 sm:max-w-none sm:text-[0.7rem] sm:tracking-[0.2em]">
          Organised by {site.departmentShort}
        </p>

        <h1 className="display-font animate-fade-up delay-1 text-3xl font-bold tracking-tight sm:text-5xl md:text-[3.4rem]">
          {site.shortName}
        </h1>

        <p className="animate-fade-up delay-2 mx-auto mt-2 max-w-2xl text-sm leading-6 text-white/88 sm:mt-3 sm:text-base sm:leading-7 md:text-lg md:leading-8">
          {site.fullName}
        </p>

        <div className="animate-fade-up delay-2 mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:mt-4 sm:gap-2.5 sm:text-sm">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[var(--accent-soft)] backdrop-blur-sm">
            {site.dates}
          </span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-white/90 backdrop-blur-sm">
            {site.venueShort}
          </span>
        </div>

        <p className="animate-fade-up delay-3 mx-auto mt-3 hidden max-w-xl text-sm leading-6 text-white/70 sm:mt-4 sm:block sm:text-[0.95rem] sm:leading-7">
          {site.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-6 sm:gap-3">
          <CtaButton href="/#themes">Explore Themes</CtaButton>
          <CtaButton href="/registration" variant="secondary">
            Register
          </CtaButton>
          <CtaButton href="/sponsorships" variant="ghost">
            Sponsor
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
