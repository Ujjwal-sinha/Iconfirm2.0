export default function Loading() {
  return (
    <div className="space-y-4" aria-live="polite" aria-busy="true">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-[var(--line)]" />
      <div className="h-64 animate-pulse rounded-2xl bg-[var(--line)]" />
    </div>
  );
}
