import { themes } from "@/lib/content";

export default function ThemeCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {themes.map((theme, index) => (
        <article
          key={theme.id}
          className="surface-card group rounded-[28px] p-6 shadow-[0_18px_50px_rgba(7,42,64,0.06)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(7,42,64,0.12)]"
        >
          <div
            className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-white"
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
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            {theme.description}
          </p>
        </article>
      ))}
    </div>
  );
}
