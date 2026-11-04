import Image from "next/image";
import { themes } from "@/lib/content";

export default function ThemeCards() {
  return (
    <>
      <style>{`
        .theme-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          align-items: stretch;
        }

        .theme-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          overflow: hidden;
          border: 1px solid var(--line);
          border-radius: 24px;
          background: var(--surface);
          box-shadow: 0 10px 28px rgba(6, 40, 72, 0.05);
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }

        .theme-card:hover {
          transform: translateY(-4px);
          border-color: rgba(10, 61, 98, 0.28);
          box-shadow: 0 16px 36px rgba(6, 40, 72, 0.1);
        }

        .theme-media {
          position: relative;
          height: 168px;
          overflow: hidden;
          background: var(--primary-deep);
        }

        .theme-media::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            transparent 42%,
            rgba(6, 40, 72, 0.55) 100%
          );
          pointer-events: none;
        }

        .theme-image {
          object-fit: cover;
          transition: transform 0.45s ease;
        }

        .theme-card:hover .theme-image {
          transform: scale(1.05);
        }

        .theme-number {
          position: absolute;
          z-index: 2;
          left: 16px;
          bottom: 14px;
          min-width: 46px;
          padding: 6px 12px;
          border-radius: 999px;
          background: var(--accent);
          color: #fff;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.04em;
          line-height: 1.2;
          text-align: center;
          box-shadow: 0 6px 16px rgba(184, 134, 11, 0.28);
        }

        .theme-body {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 10px;
          padding: 20px 20px 22px;
          border-top: 3px solid var(--primary);
        }

        .theme-title {
          margin: 0;
          color: var(--primary);
          font-family: var(--font-display), var(--font-body), sans-serif;
          font-size: clamp(15px, 1.05vw, 17px);
          font-weight: 700;
          line-height: 1.35;
          letter-spacing: -0.2px;
        }

        .theme-description {
          margin: 0;
          color: var(--muted);
          font-size: 13.5px;
          line-height: 1.65;
        }

        @media (max-width: 1050px) {
          .theme-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .theme-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .theme-media {
            height: 150px;
          }

          .theme-body {
            padding: 18px 18px 20px;
          }

          .theme-title {
            font-size: 16px;
          }

          .theme-description {
            font-size: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .theme-card,
          .theme-image {
            transition: none !important;
          }
        }
      `}</style>

      <div className="theme-grid">
        {themes.map((theme, index) => (
          <article key={theme.id} className="theme-card">
            <div className="theme-media">
              <Image
                src={theme.image}
                alt={theme.imageAlt}
                fill
                className="theme-image"
                sizes="(max-width: 640px) 100vw, (max-width: 1050px) 50vw, 33vw"
              />
              <div className="theme-number">
                {String(index + 1).padStart(2, "0")}
              </div>
            </div>

            <div className="theme-body">
              <h3 className="theme-title">{theme.title}</h3>
              <p className="theme-description">{theme.description}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
