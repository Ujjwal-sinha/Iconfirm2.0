export default function Loading() {
  return (
    <div className="container-site section-pad" aria-live="polite" aria-busy="true">
      <div className="mx-auto h-8 w-40 animate-pulse rounded-full bg-[var(--line)]" />
      <div className="mx-auto mt-6 h-72 max-w-5xl animate-pulse rounded-[2rem] bg-[var(--line)]" />
    </div>
  );
}
