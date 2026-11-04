import { themes } from "@/lib/content";

export default function ThemeCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {themes.map((theme, index) => (
        <article
          key={theme.id}
          className="surface-card group rounded-[24px] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/25"
        >
          <div
            className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-base font-bold text-white"
            style={{ background: theme.color }}
          >
            {theme.id.toUpperCase()}
          </div>
          <div className="mb-2 text-xs font-semibold tracking-[0.18em] uppercase text-[var(--muted)]">
            Theme {index + 1}
          </div>
          <h3 className="text-xl font-semibold leading-snug text-[var(--primary)]">
            {theme.title}
          </h3>
          <p className="mt-4 text-[0.98rem] leading-8 text-[var(--muted)]">
            {theme.description}
            
          </p>
        </article>
      ))}
    </div>
  );
}
