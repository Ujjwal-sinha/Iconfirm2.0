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
          gap: 24px;
          align-items: stretch;
        }

        .theme-card {
          --accent: #0799E5;
          --accent-rgb: 7, 153, 229;

          position: relative;
          isolation: isolate;
          display: grid;
          grid-template-columns: 36% minmax(0, 1fr);
          min-width: 0;
          min-height: 280px;
          overflow: hidden;

          border: 1.5px solid var(--accent);
          border-radius: 28px;

          background: linear-gradient(
            115deg,
            rgba(var(--accent-rgb), 0.04),
            #ffffff 68%
          );

          box-shadow: 0 8px 22px rgba(var(--accent-rgb), 0.06);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .theme-card::before {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;

          background: radial-gradient(
            ellipse at 68% 48%,
            rgba(var(--accent-rgb), 0.16),
            rgba(var(--accent-rgb), 0.05) 45%,
            transparent 78%
          );

          opacity: 0;
          transition: opacity 0.35s ease;
          pointer-events: none;
        }

        .theme-card:hover {
          transform: translateY(-5px);

          box-shadow:
            0 14px 32px rgba(var(--accent-rgb), 0.14),
            0 0 20px rgba(var(--accent-rgb), 0.08);
        }

        .theme-card:hover::before {
          opacity: 1;
        }

        .theme-visual {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
          padding: 22px 12px;
        }

        .theme-visual::before {
          content: "";
          position: absolute;
          inset: 0;

          background: rgba(var(--accent-rgb), 0.07);

          clip-path: polygon(
            0 0,
            100% 0,
            68% 100%,
            0 100%
          );

          transition: background 0.3s ease;
        }

        .theme-card:hover .theme-visual::before {
          background: rgba(var(--accent-rgb), 0.13);
        }

        .theme-image-wrap {
          position: relative;
          z-index: 1;
          width: 140px;
          height: 140px;
          max-width: 92%;
          overflow: hidden;
          border-radius: 26px;
          border: 2.5px solid rgba(var(--accent-rgb), 0.4);
          box-shadow: 0 10px 24px rgba(var(--accent-rgb), 0.18);
          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        .theme-card:hover .theme-image-wrap {
          transform: scale(1.05);
          border-color: rgba(var(--accent-rgb), 0.85);
          box-shadow: 0 14px 28px rgba(var(--accent-rgb), 0.28);
        }

        .theme-image {
          object-fit: cover;
        }

        .theme-content {
          position: relative;
          z-index: 2;

          min-width: 0;
          padding: 52px 22px 28px 10px;
        }

        .theme-number {
          position: absolute;
          top: 0;
          left: 10px;

          min-width: 78px;
          padding: 10px 18px;

          border-radius: 0 0 20px 20px;

          background: linear-gradient(
            135deg,
            var(--accent),
            rgba(var(--accent-rgb), 0.82)
          );

          color: #ffffff;
          font-size: 26px;
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: 0.02em;
          text-align: center;

          box-shadow: 0 6px 16px rgba(var(--accent-rgb), 0.22);

          transition: box-shadow 0.3s ease;
        }

        .theme-card:hover .theme-number {
          box-shadow: 0 8px 22px rgba(var(--accent-rgb), 0.4);
        }

        .theme-title {
          margin: 0 0 12px;

          color: #071C59;

          font-size: clamp(16px, 1.15vw, 20px);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -0.35px;
        }

        .theme-description {
          margin: 0;

          color: #475569;

          font-size: clamp(13px, 0.92vw, 15px);
          line-height: 1.65;
          font-weight: 500;
        }

        .theme-wave {
          position: absolute;
          z-index: 0;

          right: 0;
          bottom: 0;

          width: 36%;
          height: 46px;

          background: linear-gradient(
            125deg,
            rgba(var(--accent-rgb), 0.55),
            var(--accent)
          );

          clip-path: polygon(
            0 100%,
            38% 100%,
            66% 76%,
            84% 40%,
            100% 0,
            100% 100%
          );

          pointer-events: none;

          transition: height 0.3s ease;
        }

        .theme-card:hover .theme-wave {
          height: 56px;
        }

        @media (max-width: 1100px) {
          .theme-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }

          .theme-card {
            min-height: 268px;
          }

          .theme-image-wrap {
            width: 128px;
            height: 128px;
          }

          .theme-title {
            font-size: 17px;
          }

          .theme-description {
            font-size: 14px;
          }
        }

        @media (max-width: 640px) {
          .theme-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .theme-card {
            min-height: 240px;
            grid-template-columns: 34% minmax(0, 1fr);
            border-radius: 24px;
          }

          .theme-visual {
            padding: 18px 10px;
          }

          .theme-image-wrap {
            width: 100px;
            height: 100px;
            border-radius: 20px;
          }

          .theme-content {
            padding: 48px 16px 22px 8px;
          }

          .theme-number {
            min-width: 68px;
            padding: 9px 14px;
            font-size: 22px;
            border-radius: 0 0 16px 16px;
          }

          .theme-title {
            font-size: 16px;
            margin-bottom: 10px;
          }

          .theme-description {
            font-size: 13px;
            line-height: 1.6;
          }

          .theme-wave {
            height: 40px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .theme-card,
          .theme-card *,
          .theme-card::before {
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
              <div className="theme-visual">
                <div className="theme-image-wrap">
                  <Image
                    src={theme.image}
                    alt={theme.imageAlt}
                    fill
                    className="theme-image"
                    sizes="140px"
                  />
                </div>
              </div>

              <div className="theme-content">
                <div className="theme-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="theme-title">{theme.title}</h3>

                <p className="theme-description">{theme.description}</p>
              </div>

              <div className="theme-wave" />
            </article>
          );
        })}
      </div>
    </>
  );
}
