"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOGO_SPIN_EVENT } from "@/lib/logoSpin";

type BrandLogoProps = {
  size?: number;
  className?: string;
  priority?: boolean;
  /** Spin when navigating between pages */
  spinOnRoute?: boolean;
  /** Spin when home sections come into view */
  spinOnSections?: boolean;
};

export default function BrandLogo({
  size = 48,
  className = "",
  priority = false,
  spinOnRoute = false,
  spinOnSections = false,
}: BrandLogoProps) {
  const pathname = usePathname();
  const [spinKey, setSpinKey] = useState(0);

  const triggerSpin = () => {
    setSpinKey((current) => current + 1);
  };

  useEffect(() => {
    if (!spinOnRoute) return;
    triggerSpin();
  }, [pathname, spinOnRoute]);

  useEffect(() => {
    if (!spinOnSections) return;

    const onSpin = () => triggerSpin();
    window.addEventListener(LOGO_SPIN_EVENT, onSpin);
    return () => window.removeEventListener(LOGO_SPIN_EVENT, onSpin);
  }, [spinOnSections]);

  return (
    <span
      key={spinKey}
      className={`inline-flex ${spinKey > 0 ? "logo-spin" : ""}`}
    >
      <Image
        src="/brand/iconfirm.png"
        alt="iConFIRM 2.0 logo"
        width={size}
        height={size}
        priority={priority}
        className={`object-contain ${className}`}
      />
    </span>
  );
}
