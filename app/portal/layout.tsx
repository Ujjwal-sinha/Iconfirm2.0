import type { Metadata } from "next";
import { site } from "@/lib/content";

// All portal pages use live session data — opt out of static prerendering
export const instant = false;

export const metadata: Metadata = {
  title: {
    default: `Author Portal | ${site.shortName}`,
    template: `%s | Portal | ${site.shortName}`,
  },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    // flex-col so footer is pinned to bottom; min-height accounts for 4rem navbar
    <div className="flex flex-col" style={{ minHeight: "calc(100dvh - 4rem)" }}>
      <main className="flex flex-1 flex-col">{children}</main>

      <footer className="border-t border-black/[0.07] py-4 text-center text-xs text-[var(--muted)] opacity-60">
        <span className="normal-case">{site.shortName}</span>{" "}
        · {site.institute} &copy; 2027
      </footer>
    </div>
  );
}
