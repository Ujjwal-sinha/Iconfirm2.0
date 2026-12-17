export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10" aria-live="polite" aria-busy="true">
      <div className="h-28 animate-pulse rounded-2xl bg-[var(--line)]" />
      <div className="mt-4 h-40 animate-pulse rounded-2xl bg-[var(--line)]" />
    </div>
  );
}
