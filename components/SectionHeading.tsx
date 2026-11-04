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
  return (
    <div className={`mb-10 ${align === "center" ? "text-center" : "text-left"}`}>
      {eyebrow ? (
        <div
          className={`mb-3 text-xs font-semibold tracking-[0.22em] uppercase ${
            light ? "text-white/70" : "text-[var(--accent)]"
          }`}
        >
          {eyebrow}
        </div>
      ) : null}
      <h2
        className={`display-font text-3xl font-semibold tracking-tight sm:text-4xl ${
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
          className={`mx-auto mt-5 max-w-3xl text-[1.05rem] leading-8 ${
            light ? "text-white/75" : "text-[var(--muted)]"
          } ${align === "left" ? "mx-0" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
