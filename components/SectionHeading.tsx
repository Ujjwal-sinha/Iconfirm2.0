import { site } from "@/lib/content";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const preserveBrandCase = Boolean(
    eyebrow?.includes(site.brand) || eyebrow?.includes(site.shortName),
  );

  return (
    <div className={`mb-8 sm:mb-10 ${align === "center" ? "text-center" : "text-left"}`}>
      {eyebrow ? (
        <div
          className={`mb-3 text-xs font-bold sm:text-sm ${
            preserveBrandCase
              ? "tracking-[0.12em] normal-case"
              : "tracking-[0.18em] uppercase sm:tracking-[0.22em]"
          } ${light ? "text-white/70" : "text-[var(--accent)]"}`}
        >
          {eyebrow}
        </div>
      ) : null}
      <h2
        className={`display-font text-balance text-[1.75rem] font-bold tracking-tight sm:text-4xl md:text-5xl ${
          light ? "text-white" : "text-[var(--primary)]"
        }`}
      >
        {title}
      </h2>
      <div
        className={`accent-rule mt-4 ${align === "center" ? "mx-auto" : ""}`}
      />
      {description ? (
        <p
          className={`mx-auto mt-4 max-w-3xl text-base leading-7 sm:mt-5 sm:text-lg sm:leading-8 ${
            light ? "text-white/75" : "text-[var(--muted)]"
          } ${align === "left" ? "mx-0" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
