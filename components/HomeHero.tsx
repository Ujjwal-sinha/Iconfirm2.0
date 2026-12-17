"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { asset } from "@/lib/basePath";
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
    <section className="relative isolate min-h-[min(100svh-4.25rem,900px)] overflow-x-hidden">
      {heroImages.map((src, i) => (
        <Image
          key={src}
          src={asset(src)}
          alt="IIT Ropar campus"
          fill
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "low"}
          className={`object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          sizes="100vw"
        />
      ))}

      <div className="absolute inset-0 bg-black/20" />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,32,48,0.32)_0%,rgba(10,49,78,0.42)_42%,rgba(6,40,72,0.62)_100%)]"
        aria-hidden
      />

      <div className="container-site relative flex min-h-[min(100svh-4.25rem,900px)] flex-col items-center justify-start gap-1.5 px-4 pt-4 pb-10 text-center text-white sm:gap-2.5 sm:pt-5 sm:pb-12 lg:pt-6">
        <div className="animate-fade-up flex max-w-full flex-wrap items-center justify-center gap-3 rounded-full border border-[rgba(184,134,11,0.45)] bg-[linear-gradient(135deg,rgba(184,134,11,0.22),rgba(255,255,255,0.08)_45%,rgba(184,134,11,0.14))] px-3.5 py-2 shadow-[0_0_28px_rgba(184,134,11,0.18)] backdrop-blur-md sm:gap-3.5 sm:px-5 sm:py-2.5">
          <span className="display-font bg-[linear-gradient(180deg,#f4e8c4_0%,#d4af37_42%,#b8860b_100%)] bg-clip-text text-xl leading-none font-bold text-transparent sm:text-3xl [filter:drop-shadow(0_1px_8px_rgba(184,134,11,0.55))]">
            10
          </span>
          <span className="h-6 w-px bg-[linear-gradient(180deg,transparent,rgba(212,175,55,0.85),transparent)] sm:h-8" />
          <span className="text-left">
            <span className="block text-[0.65rem] font-bold tracking-[0.18em] text-[#f4e8c4] uppercase sm:text-[0.75rem] sm:tracking-[0.2em]">
              Years of MME
            </span>
            <span className="mt-0.5 block text-[0.6rem] font-semibold tracking-[0.14em] text-white/75 uppercase sm:text-[0.68rem] sm:tracking-[0.16em]">
              Celebrating 2017–2027
            </span>
          </span>
        </div>

        <div className="animate-fade-up flex max-w-full items-center justify-center gap-2.5 sm:gap-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/40 sm:h-11 sm:w-11">
            <Image
              src={asset("/brand/iit-ropar.png")}
              alt="Indian Institute of Technology Ropar"
              width={88}
              height={88}
              className="h-[86%] w-[86%] object-contain"
              priority
            />
          </div>
          <div className="min-w-0 text-left">
            <div className="text-[0.6rem] font-bold tracking-[0.16em] text-white/55 uppercase sm:text-[0.68rem] sm:tracking-[0.18em]">
              Host Institute
            </div>
            <div className="mt-0.5 text-balance text-sm font-bold tracking-[-0.015em] text-white sm:text-[0.95rem]">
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
          className="animate-float h-[clamp(5.5rem,14vh,11rem)] w-[clamp(5.5rem,14vh,11rem)] object-contain"
        />

        <p className="animate-fade-up delay-1 max-w-[20rem] text-[0.62rem] font-bold tracking-[0.14em] text-[var(--accent-soft)] uppercase sm:max-w-none sm:text-[0.72rem] sm:tracking-[0.2em]">
          Organised by {site.departmentShort}
        </p>

        <h1 className="display-font animate-fade-up delay-1 text-[clamp(1.7rem,5vw,3.25rem)] font-bold tracking-tight">
          <BrandName />
        </h1>

        <p className="animate-fade-up delay-2 mx-auto max-w-3xl text-balance text-[clamp(0.88rem,2.4vw,1.08rem)] leading-7 text-white/90">
          {site.fullName}
        </p>

        <div className="animate-fade-up delay-2 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:gap-2.5 sm:text-sm">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[var(--accent-soft)] backdrop-blur-sm sm:px-3.5">
            {site.dates}
          </span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-white/90 backdrop-blur-sm sm:px-3.5">
            {site.venueShort}
          </span>
        </div>

        <p className="animate-fade-up delay-3 mx-auto hidden max-w-2xl text-[0.92rem] leading-7 text-white/72 lg:block">
          {site.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-1 flex w-full max-w-md flex-col items-stretch justify-center gap-2.5 sm:mt-1.5 sm:max-w-none sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <CtaButton href="/portal/signup">Register</CtaButton>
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
