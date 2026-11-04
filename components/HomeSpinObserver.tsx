"use client";

import { useEffect } from "react";
import { triggerLogoSpin } from "@/lib/logoSpin";

/**
 * Spins the navbar logo whenever the active home section changes
 * while scrolling up or down.
 */
export default function HomeSpinObserver() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-home-section]"),
    );

    if (!sections.length) return;

    let activeIndex = -1;
    let lockedUntil = 0;

    const getActiveIndex = () => {
      const focusY = window.innerHeight * 0.28;
      let bestIndex = -1;
      let bestDistance = Number.POSITIVE_INFINITY;

      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        const visible =
          rect.bottom > 90 && rect.top < window.innerHeight - 60;
        if (!visible) return;

        const distance = Math.abs(rect.top - focusY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });

      return bestIndex;
    };

    const onScroll = () => {
      const nextIndex = getActiveIndex();
      const now = Date.now();

      if (nextIndex === -1 || nextIndex === activeIndex) return;
      if (now < lockedUntil) return;

      activeIndex = nextIndex;
      lockedUntil = now + 450;
      triggerLogoSpin();
    };

    // Seed current section without spinning on first paint.
    activeIndex = getActiveIndex();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
