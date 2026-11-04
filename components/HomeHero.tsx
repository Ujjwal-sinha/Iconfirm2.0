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

      <div className="container-site relative flex min-h-[92vh] flex-col items-center justify-center py-24 text-center text-white">
        <div className="mb-7 flex flex-wrap items-center justify-center gap-5 animate-fade-up sm:gap-7">
          <Image
            src="/brand/iit-ropar.png"
            alt="Indian Institute of Technology Ropar"
            width={112}
            height={112}
            className="h-[4.5rem] w-[4.5rem] rounded-2xl bg-white object-contain p-2 shadow-[0_12px_40px_rgba(0,0,0,0.28)] sm:h-24 sm:w-24"
            priority
          />
          <Image
            src="/brand/iconfirm-with-date.png"
            alt={`${site.shortName} — ${site.datesShort}`}
            width={420}
            height={420}
            className="animate-float h-36 w-auto max-w-[min(78vw,22rem)] rounded-[1.35rem] bg-black object-contain shadow-[0_18px_50px_rgba(0,0,0,0.35)] sm:h-44 sm:max-w-[26rem] md:h-52"
            priority
          />
        </div>

        <p className="animate-fade-up delay-1 mb-3 text-xs font-semibold tracking-[0.24em] uppercase text-[var(--accent-soft)]">
          Organised by {site.departmentShort}
        </p>

        <h1 className="sr-only">{site.shortName}</h1>

        <p className="display-font animate-fade-up delay-1 max-w-5xl text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
          {site.fullName}
        </p>

        <p className="animate-fade-up delay-2 mt-5 text-base font-medium text-[var(--accent-soft)] sm:text-lg">
          {site.dates} · {site.venue}
        </p>

        <p className="animate-fade-up delay-3 mt-6 max-w-2xl text-base leading-8 text-white/80">
          {site.tagline}
        </p>

        <div className="animate-fade-up delay-3 mt-10 flex flex-wrap items-center justify-center gap-3">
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
