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

      <div className="container-site relative flex min-h-[92vh] flex-col items-center justify-center px-4 py-20 text-center text-white sm:py-24">
        <div className="animate-fade-up mb-8 flex w-full max-w-3xl flex-col items-center gap-5 sm:mb-10 sm:gap-6">
          <div
            className="flex w-full max-w-[34rem] flex-col items-center justify-center gap-4 rounded-[1.75rem] border border-white/18 bg-white/[0.08] px-5 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-md sm:flex-row sm:gap-6 sm:px-7 sm:py-6"
            style={{ WebkitBackdropFilter: "blur(16px)" }}
          >
            <div className="flex h-[5.5rem] w-[5.5rem] shrink-0 items-center justify-center rounded-full bg-white sm:h-24 sm:w-24 md:h-[6.5rem] md:w-[6.5rem]">
              <Image
                src="/brand/iit-ropar.png"
                alt="Indian Institute of Technology Ropar"
                width={180}
                height={180}
                className="h-[82%] w-[82%] object-contain"
                priority
              />
            </div>

            <div
              className="hidden h-16 w-px bg-white/25 sm:block"
              aria-hidden
            />

            <BrandLogo
              src="/brand/iconfirm-with-date.png"
              alt={`${site.shortName} — ${site.datesShort}`}
              size={420}
              priority
              spinOnRoute
              className="animate-float h-[5.5rem] w-auto max-w-[min(70vw,16rem)] object-contain sm:h-24 sm:max-w-[18rem] md:h-[6.5rem] md:max-w-[20rem]"
            />
          </div>
        </div>

        <p className="animate-fade-up delay-1 mb-3 text-[0.7rem] font-semibold tracking-[0.22em] uppercase text-[var(--accent-soft)] sm:text-xs sm:tracking-[0.24em]">
          Organised by {site.departmentShort}
        </p>

        <h1 className="display-font animate-fade-up delay-1 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          {site.shortName}
        </h1>

        <p className="animate-fade-up delay-2 mt-4 max-w-3xl text-base leading-7 text-white/90 sm:mt-5 sm:text-lg sm:leading-8">
          {site.fullName}
        </p>

        <p className="animate-fade-up delay-2 mt-4 text-sm font-medium text-[var(--accent-soft)] sm:text-base">
          {site.dates} · {site.venue}
        </p>

        <p className="animate-fade-up delay-3 mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:mt-6 sm:text-base sm:leading-8">
          {site.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-8 flex w-full max-w-xl flex-col items-stretch justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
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
