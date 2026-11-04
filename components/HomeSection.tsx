"use client";

import { useEffect, useRef } from "react";
import { triggerLogoSpin } from "@/lib/logoSpin";

type HomeSectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export default function HomeSection({
  children,
  className = "",
  id,
}: HomeSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const hasSpun = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasSpun.current) return;
        hasSpun.current = true;
        triggerLogoSpin();
      },
      {
        threshold: 0.28,
        rootMargin: "-12% 0px -12% 0px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
