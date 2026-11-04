"use client";

import { useEffect } from "react";
import { triggerLogoSpin } from "@/lib/logoSpin";

/**
 * Watches major home sections and spins the navbar logo
 * each time a new section enters the viewport.
 */
export default function HomeSpinObserver() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-home-section]"),
    );

    if (!sections.length) return;

    const seen = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || seen.has(entry.target)) continue;
          seen.add(entry.target);
          triggerLogoSpin();
        }
      },
      {
        threshold: 0.3,
        rootMargin: "-10% 0px -10% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return null;
}
