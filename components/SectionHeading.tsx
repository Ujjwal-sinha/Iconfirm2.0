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
    <div className={`mb-10 ${align === "center" ? "text-center" : "text-left"}`}>
      {eyebrow ? (
        <div
          className={`mb-3 text-sm font-bold ${
            preserveBrandCase
              ? "tracking-[0.12em] normal-case"
              : "tracking-[0.22em] uppercase"
          } ${light ? "text-white/70" : "text-[var(--accent)]"}`}
        >
          {eyebrow}
        </div>
      ) : null}
      <h2
        className={`display-font text-4xl font-bold tracking-tight sm:text-5xl ${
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
          className={`mx-auto mt-5 max-w-3xl text-lg leading-8 ${
            light ? "text-white/75" : "text-[var(--muted)]"
          } ${align === "left" ? "mx-0" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
