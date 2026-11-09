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
    <section className="relative isolate min-h-[min(100svh,880px)] overflow-hidden">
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

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,40,72,0.55)_0%,rgba(6,40,72,0.72)_42%,rgba(6,40,72,0.92)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[rgba(6,40,72,0.55)] to-transparent" />

      <div className="container-site relative flex min-h-[min(100svh,880px)] flex-col items-center justify-center px-4 py-16 text-center text-white sm:py-20">
        <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md sm:gap-3 sm:px-5">
          <span className="display-font text-lg font-bold text-[var(--accent-soft)] sm:text-xl">
            10
          </span>
          <span className="h-4 w-px bg-white/25" />
          <span className="text-[0.72rem] font-bold tracking-[0.16em] text-white uppercase sm:text-xs">
            Years of MME · Celebrating 2017–2027
          </span>
        </div>

        <div className="animate-fade-up mb-5 flex items-center justify-center gap-3 sm:mb-6 sm:gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/35 sm:h-12 sm:w-12">
            <Image
              src="/brand/iit-ropar.png"
              alt="Indian Institute of Technology Ropar"
              width={96}
              height={96}
              className="h-[86%] w-[86%] object-contain"
              priority
            />
          </div>
          <div className="text-left">
            <div className="text-[0.62rem] font-bold tracking-[0.2em] text-white/55 uppercase">
              Host Institute
            </div>
            <div className="mt-0.5 text-sm font-semibold tracking-[-0.015em] text-white">
              {site.institute}
            </div>
          </div>
        </div>

        <BrandLogo
          src="/brand/iconfirm-hero.png"
          alt={site.shortName}
          size={420}
          priority
          spinOnRoute
          className="animate-float mb-5 h-28 w-28 object-contain sm:mb-6 sm:h-36 sm:w-36 md:h-40 md:w-40"
        />

        <p className="animate-fade-up delay-1 mb-3 text-[0.7rem] font-bold tracking-[0.22em] text-[var(--accent-soft)] uppercase sm:text-xs">
          Organised by {site.departmentShort}
        </p>

        <h1 className="display-font animate-fade-up delay-1 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {site.shortName}
        </h1>

        <p className="animate-fade-up delay-2 mx-auto mt-4 max-w-3xl text-base leading-7 text-white/88 sm:text-lg sm:leading-8">
          {site.fullName}
        </p>

        <div className="animate-fade-up delay-2 mt-5 flex flex-wrap items-center justify-center gap-2.5 text-sm font-semibold sm:gap-3 sm:text-base">
          <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[var(--accent-soft)] backdrop-blur-sm">
            {site.dates}
          </span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90 backdrop-blur-sm">
            {site.venueShort}
          </span>
        </div>

        <p className="animate-fade-up delay-3 mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/72 sm:text-base sm:leading-8">
          {site.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-8 flex flex-wrap items-center justify-center gap-3">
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
