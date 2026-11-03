"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroImages, site } from "@/lib/content";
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

      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(7,42,64,0.55)] via-[rgba(7,42,64,0.72)] to-[rgba(7,42,64,0.92)]" />

      <div className="container-site relative flex min-h-[92vh] flex-col items-center justify-center py-24 text-center text-white">
        <div className="mb-8 flex items-center justify-center gap-5 animate-fade-up">
          <Image
            src="/brand/iit-ropar.png"
            alt="IIT Ropar"
            width={92}
            height={92}
            className="h-20 w-20 rounded-2xl bg-white object-contain p-2 shadow-xl sm:h-24 sm:w-24"
          />
          <Image
            src="/brand/iconfirm.png"
            alt="iConFIRM 2.0"
            width={92}
            height={92}
            className="animate-float h-20 w-20 rounded-full bg-white object-contain p-1 shadow-xl sm:h-24 sm:w-24"
          />
        </div>

        <div className="animate-fade-up delay-1 mb-3 text-xs font-semibold tracking-[0.28em] uppercase text-[var(--accent-soft)]">
          Organised by MME · IIT Ropar
        </div>

        <h1 className="display-font animate-fade-up delay-1 max-w-5xl text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
          {site.shortName}
        </h1>

        <p className="animate-fade-up delay-2 mt-5 max-w-3xl text-lg leading-8 text-white/90 sm:text-xl">
          {site.fullName}
        </p>

        <p className="animate-fade-up delay-2 mt-4 text-base font-medium text-[var(--accent-soft)] sm:text-lg">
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
