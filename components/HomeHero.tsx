"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroImages, site } from "@/lib/content";
import BrandLogo from "./BrandLogo";
import BrandName from "./BrandName";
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
    <section className="relative isolate h-[calc(100svh-4.25rem)] max-h-[900px] min-h-[580px] overflow-hidden">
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

      <div className="container-site relative flex h-full flex-col items-center justify-center gap-2 px-4 pt-8 pb-14 text-center text-white sm:gap-2.5 sm:pt-10 sm:pb-16">
        <div className="animate-fade-up inline-flex max-w-full items-center gap-3 rounded-full border border-[rgba(184,134,11,0.45)] bg-[linear-gradient(135deg,rgba(184,134,11,0.22),rgba(255,255,255,0.08)_45%,rgba(184,134,11,0.14))] px-4 py-2 shadow-[0_0_28px_rgba(184,134,11,0.18)] backdrop-blur-md sm:gap-3.5 sm:px-5 sm:py-2.5">
          <span className="display-font bg-[linear-gradient(180deg,#f4e8c4_0%,#d4af37_42%,#b8860b_100%)] bg-clip-text text-2xl leading-none font-bold text-transparent sm:text-3xl [filter:drop-shadow(0_1px_8px_rgba(184,134,11,0.55))]">
            10
          </span>
          <span className="h-7 w-px bg-[linear-gradient(180deg,transparent,rgba(212,175,55,0.85),transparent)] sm:h-8" />
          <span className="text-left">
            <span className="block text-[0.68rem] font-bold tracking-[0.2em] text-[#f4e8c4] uppercase sm:text-[0.75rem]">
              Years of MME
            </span>
            <span className="mt-0.5 block text-[0.62rem] font-semibold tracking-[0.16em] text-white/75 uppercase sm:text-[0.68rem]">
              Celebrating 2017–2027
            </span>
          </span>
        </div>

        <div className="animate-fade-up flex items-center justify-center gap-3 sm:gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/40 sm:h-11 sm:w-11">
            <Image
              src="/brand/iit-ropar.png"
              alt="Indian Institute of Technology Ropar"
              width={88}
              height={88}
              className="h-[86%] w-[86%] object-contain"
              priority
            />
          </div>
          <div className="text-left">
            <div className="text-[0.62rem] font-bold tracking-[0.18em] text-white/55 uppercase sm:text-[0.68rem]">
              Host Institute
            </div>
            <div className="mt-0.5 text-sm font-bold tracking-[-0.015em] text-white sm:text-[0.95rem]">
              {site.institute}
            </div>
          </div>
        </div>

        <BrandLogo
          src="/brand/iconfirm-hero.png"
          alt={site.shortName}
          size={480}
          priority
          spinOnRoute
          className="animate-float h-[clamp(6.75rem,15vh,11rem)] w-[clamp(6.75rem,15vh,11rem)] object-contain"
        />

        <p className="animate-fade-up delay-1 max-w-[24rem] text-[0.65rem] font-bold tracking-[0.18em] text-[var(--accent-soft)] uppercase sm:max-w-none sm:text-[0.72rem] sm:tracking-[0.2em]">
          Organised by {site.departmentShort}
        </p>

        <h1 className="display-font animate-fade-up delay-1 text-[clamp(1.85rem,4.6vw,3.25rem)] font-bold tracking-tight">
          <BrandName />
        </h1>

        <p className="animate-fade-up delay-2 mx-auto max-w-3xl text-[clamp(0.9rem,1.4vw,1.08rem)] leading-7 text-white/90">
          {site.fullName}
        </p>

        <div className="animate-fade-up delay-2 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold sm:gap-2.5">
          <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[var(--accent-soft)] backdrop-blur-sm">
            {site.dates}
          </span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90 backdrop-blur-sm">
            {site.venueShort}
          </span>
        </div>

        <p className="animate-fade-up delay-3 mx-auto hidden max-w-2xl text-[0.92rem] leading-7 text-white/72 lg:block">
          {site.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-0.5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-1 sm:gap-3">
          <CtaButton href="/registration">Register</CtaButton>
          <CtaButton href="/#themes" variant="secondary">
            Explore Themes
          </CtaButton>
          <CtaButton href="/sponsorships" variant="ghost">
            Sponsor
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
