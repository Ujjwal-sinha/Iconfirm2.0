"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type BrandLogoProps = {
  size?: number;
  className?: string;
  priority?: boolean;
  spinOnRoute?: boolean;
};

export default function BrandLogo({
  size = 32,
  className = "",
  priority = false,
  spinOnRoute = true,
}: BrandLogoProps) {
  const pathname = usePathname();
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    if (!spinOnRoute) return;

    setSpinning(false);
    const frame = window.requestAnimationFrame(() => {
      setSpinning(true);
    });

    const timeout = window.setTimeout(() => {
      setSpinning(false);
    }, 700);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [pathname, spinOnRoute]);

  return (
    <Image
      key={spinOnRoute ? pathname : "logo"}
      src="/brand/iconfirm.png"
      alt="iConFIRM 2.0 logo"
      width={size}
      height={size}
      priority={priority}
      className={`rounded-full object-contain ${spinning ? "logo-spin" : ""} ${className}`}
    />
  );
}
