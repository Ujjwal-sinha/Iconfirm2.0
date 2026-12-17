"use client";

import dynamic from "next/dynamic";

const ThemeCards = dynamic(() => import("./ThemeCards"), {
  loading: () => (
    <div
      className="mt-8 min-h-[28rem] animate-pulse rounded-3xl bg-[var(--line)]/70"
      aria-hidden
    />
  ),
});

export default function LazyThemeCards() {
  return <ThemeCards />;
}
