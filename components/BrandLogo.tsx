"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/basePath";
import { site } from "@/lib/content";
import { LOGO_SPIN_EVENT } from "@/lib/logoSpin";

type BrandLogoProps = {
  size?: number;
  className?: string;
  priority?: boolean;
  src?: string;
  alt?: string;
  /** Spin when navigating between pages */
  spinOnRoute?: boolean;
  /** Spin when home sections change while scrolling */
  spinOnSections?: boolean;
};

export default function BrandLogo({
  size = 48,
  className = "",
  priority = false,
  src = "/brand/iconfirm.png",
  alt,
  spinOnRoute = false,
  spinOnSections = false,
}: BrandLogoProps) {
  const pathname = usePathname();
  const [spinning, setSpinning] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const skipFirstRoute = useRef(true);

  const playSpin = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    setSpinning(false);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setSpinning(true);
        timeoutRef.current = window.setTimeout(() => {
          setSpinning(false);
        }, 850);
      });
    });
  };

  useEffect(() => {
    if (!spinOnRoute) return;

    // Avoid an extra spin on first mount; HomeSpinObserver handles first paint.
    if (skipFirstRoute.current) {
      skipFirstRoute.current = false;
      return;
    }

    playSpin();
  }, [pathname, spinOnRoute]);

  useEffect(() => {
    if (!spinOnSections) return;

    const onSpin = () => playSpin();
    window.addEventListener(LOGO_SPIN_EVENT, onSpin);
    return () => window.removeEventListener(LOGO_SPIN_EVENT, onSpin);
  }, [spinOnSections]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${
        spinning ? "logo-spin" : ""
      }`}
    >
      <Image
        src={asset(src)}
        alt={alt ?? `${site.shortName} logo`}
        width={size}
        height={size}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={`object-contain ${className}`}
      />
    </span>
  );
}
