import Image from "next/image";
import { themes } from "@/lib/content";

export default function ThemeCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {themes.map((theme, index) => (
        <article
          key={theme.id}
          className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[rgba(10,61,98,0.1)] bg-white shadow-[0_14px_40px_rgba(7,42,64,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(7,42,64,0.12)]"
        >
          <div className="relative h-44 overflow-hidden sm:h-48">
            <Image
              src={theme.image}
              alt={theme.imageAlt}
              fill
              className="object-cover transition duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,40,72,0.45)] to-transparent" />
            <span className="absolute bottom-3 left-4 text-sm font-bold tracking-[0.18em] text-white">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="flex flex-1 flex-col px-5 pt-5 pb-6 sm:px-6">
            <div className="mb-3 h-[3px] w-10 rounded-full bg-[var(--accent)]" />
            <h3 className="display-font text-balance text-[1.15rem] leading-snug font-bold text-[var(--primary)] sm:text-[1.22rem]">
              {theme.title}
            </h3>
            <p className="mt-3 text-[0.98rem] leading-7 font-medium text-[var(--muted)]">
              {theme.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
