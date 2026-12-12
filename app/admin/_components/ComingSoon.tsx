export default function ComingSoon({
  title,
  blurb,
}: {
  title: string;
  blurb: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-white p-8">
      <h2 className="display-font text-xl font-bold text-[var(--primary)]">
        {title}
      </h2>
      <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">{blurb}</p>
      <p className="mt-4 inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--primary)]">
        Coming in next build phase
      </p>
    </div>
  );
}
