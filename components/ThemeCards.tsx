import Image from "next/image";
import { themes } from "@/lib/content";
import type { CSSProperties } from "react";

const themeColors = [
  "#0799E5",
  "#42B900",
  "#FF8900",
  "#E60070",
  "#812BDB",
  "#00AAA6",
];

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
          --accent: #0799E5;
          --accent-rgb: 7, 153, 229;

          position: relative;
          isolation: isolate;
          display: flex;
          flex-direction: column;
          min-width: 0;
          height: 100%;
          overflow: hidden;

          border: 1px solid rgba(7, 28, 89, 0.08);
          border-radius: 22px;
          background: #ffffff;
          box-shadow: 0 10px 28px rgba(7, 28, 89, 0.05);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }

        .theme-card:hover {
          transform: translateY(-5px);
          border-color: rgba(var(--accent-rgb), 0.45);
          box-shadow:
            0 16px 36px rgba(7, 28, 89, 0.08),
            0 0 0 1px rgba(var(--accent-rgb), 0.12);
        }

        .theme-media {
          position: relative;
          height: 168px;
          overflow: hidden;
          background: rgba(var(--accent-rgb), 0.08);
        }

        .theme-media::after {
          content: "";
          position: absolute;
          inset: auto 0 0;
          height: 42%;
          background: linear-gradient(
            to top,
            rgba(7, 28, 89, 0.42),
            transparent
          );
          pointer-events: none;
          z-index: 1;
        }

        .theme-image {
          object-fit: cover;
          transition: transform 0.45s ease;
        }

        .theme-card:hover .theme-image {
          transform: scale(1.05);
        }

        .theme-accent-bar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          z-index: 2;
          background: linear-gradient(
            90deg,
            var(--accent),
            rgba(var(--accent-rgb), 0.72)
          );
        }

        .theme-number {
          position: absolute;
          left: 14px;
          bottom: 14px;
          z-index: 2;

          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 48px;
          height: 36px;
          padding: 0 12px;

          border-radius: 999px;
          background: var(--accent);
          color: #ffffff;
          font-size: 15px;
          font-weight: 800;
          letter-spacing: 0.02em;
          box-shadow: 0 8px 18px rgba(var(--accent-rgb), 0.35);
        }

        .theme-content {
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
          padding: 18px 18px 20px;
          border-top: 1px solid rgba(var(--accent-rgb), 0.12);
        }

        .theme-title {
          margin: 0;
          color: #071c59;
          font-size: clamp(15px, 1.05vw, 17px);
          font-weight: 800;
          line-height: 1.35;
          letter-spacing: -0.25px;
        }

        .theme-description {
          margin: 0;
          color: #475569;
          font-size: 13.5px;
          line-height: 1.65;
          font-weight: 400;
        }

        .theme-footer-line {
          margin-top: auto;
          padding-top: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .theme-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          background: var(--accent);
          flex-shrink: 0;
        }

        .theme-label {
          color: rgba(var(--accent-rgb), 1);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        @media (max-width: 1050px) {
          .theme-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .theme-media {
            height: 150px;
          }
        }

        @media (max-width: 640px) {
          .theme-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .theme-media {
            height: 160px;
          }

          .theme-content {
            padding: 16px 16px 18px;
          }

          .theme-title {
            font-size: 16px;
          }

          .theme-description {
            font-size: 13px;
            line-height: 1.6;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .theme-card,
          .theme-card *,
          .theme-image {
            transition: none !important;
          }
        }
      `}</style>

      <div className="theme-grid">
        {themes.map((theme, index) => {
          const accent = themeColors[index % themeColors.length];

          const rgb = [
            parseInt(accent.slice(1, 3), 16),
            parseInt(accent.slice(3, 5), 16),
            parseInt(accent.slice(5, 7), 16),
          ].join(", ");

          const cardStyle = {
            "--accent": accent,
            "--accent-rgb": rgb,
          } as CSSProperties;

          return (
            <article key={theme.id} className="theme-card" style={cardStyle}>
              <div className="theme-media">
                <div className="theme-accent-bar" />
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

              <div className="theme-content">
                <h3 className="theme-title">{theme.title}</h3>
                <p className="theme-description">{theme.description}</p>
                <div className="theme-footer-line">
                  <span className="theme-dot" aria-hidden />
                  <span className="theme-label">Theme {index + 1}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
