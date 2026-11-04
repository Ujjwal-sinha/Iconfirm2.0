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

      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(6,40,72,0.55)] via-[rgba(6,40,72,0.74)] to-[rgba(6,40,72,0.95)]" />

      <div className="container-site relative flex min-h-[92vh] flex-col items-center justify-center px-4 py-16 text-center text-white sm:py-20">
        <div className="animate-fade-up mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-1.5 sm:h-11 sm:w-11">
            <Image
              src="/brand/iit-ropar.png"
              alt="Indian Institute of Technology Ropar"
              width={96}
              height={96}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="text-left">
            <div className="text-[0.62rem] font-semibold tracking-[0.18em] uppercase text-white/55">
              Host Institute
            </div>
            <div className="text-[0.82rem] font-semibold tracking-[-0.01em] text-white sm:text-sm">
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
          className="animate-float mb-6 h-[8.5rem] w-auto max-w-[min(86vw,20rem)] object-contain sm:mb-7 sm:h-40 sm:max-w-[22rem] md:h-44 md:max-w-[24rem]"
        />

        <p className="animate-fade-up delay-1 mb-2.5 text-[0.68rem] font-semibold tracking-[0.2em] uppercase text-[var(--accent-soft)] sm:text-xs sm:tracking-[0.24em]">
          Organised by {site.departmentShort}
        </p>

        <h1 className="display-font animate-fade-up delay-1 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          {site.shortName}
        </h1>

        <p className="animate-fade-up delay-2 mt-3 max-w-3xl text-[0.95rem] leading-7 text-white/90 sm:mt-4 sm:text-lg sm:leading-8">
          {site.fullName}
        </p>

        <p className="animate-fade-up delay-2 mt-3 text-sm font-medium text-[var(--accent-soft)] sm:text-base">
          {site.dates} · {site.venue}
        </p>

        <p className="animate-fade-up delay-3 mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:mt-5 sm:text-base sm:leading-8">
          {site.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-7 flex w-full max-w-xl flex-col items-stretch justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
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
