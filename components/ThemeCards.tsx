
import { themes } from "@/lib/content";
import type { CSSProperties } from "react";

const themeColors = [
  "#0799E5", // Blue
  "#42B900", // Green
  "#FF8900", // Orange
  "#E60070", // Pink
  "#812BDB", // Purple
  "#00AAA6", // Teal
];

export default function ThemeCards() {
  return (
    <>
      <style>{`
        .theme-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          align-items: stretch;
        }

        .theme-card {
          --accent: #0799E5;
          --accent-rgb: 7, 153, 229;

          position: relative;
          isolation: isolate;
          display: grid;
          grid-template-columns: 34% minmax(0, 1fr);
          min-width: 0;
          min-height: 225px;
          overflow: hidden;

          border: 1px solid var(--accent);
          border-radius: 24px;

          background: linear-gradient(
            110deg,
            rgba(var(--accent-rgb), 0.035),
            #ffffff 70%
          );

          box-shadow: 0 5px 15px rgba(var(--accent-rgb), 0.045);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }

        /* Soft coloured hover glow */

        .theme-card::before {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;

          background: radial-gradient(
            ellipse at 65% 50%,
            rgba(var(--accent-rgb), 0.17),
            rgba(var(--accent-rgb), 0.07) 42%,
            transparent 75%
          );

          opacity: 0;
          transition: opacity 0.35s ease;
          pointer-events: none;
        }

        .theme-card:hover {
          transform: translateY(-4px);

          box-shadow:
            0 9px 24px rgba(var(--accent-rgb), 0.13),
            0 0 17px rgba(var(--accent-rgb), 0.09);
        }

        .theme-card:hover::before {
          opacity: 1;
        }

        /* Left placeholder area */

        .theme-visual {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
          padding: 20px 8px;
        }

        /* Diagonal translucent panel */

        .theme-visual::before {
          content: "";
          position: absolute;
          inset: 0 0 0 0;

          background: rgba(var(--accent-rgb), 0.065);

          clip-path: polygon(
            0 0,
            100% 0,
            68% 100%,
            0 100%
          );

          transition: background 0.3s ease;
        }

        .theme-card:hover .theme-visual::before {
          background: rgba(var(--accent-rgb), 0.12);
        }

        /* Empty icon placeholder */

        .theme-icon-placeholder {
          position: relative;
          z-index: 1;

          width: 105px;
          height: 105px;
          max-width: 90%;

          border: 1.5px dashed rgba(var(--accent-rgb), 0.32);
          border-radius: 22px;

          background: rgba(var(--accent-rgb), 0.035);

          transition:
            border-color 0.3s ease,
            background 0.3s ease,
            transform 0.3s ease;
        }

        .theme-card:hover .theme-icon-placeholder {
          border-color: rgba(var(--accent-rgb), 0.65);
          background: rgba(var(--accent-rgb), 0.075);
          transform: scale(1.035);
        }

        /* Right content */

        .theme-content {
          position: relative;
          z-index: 2;

          min-width: 0;
          padding: 43px 16px 20px 8px;
        }

        /* Number badge */

        .theme-number {
          position: absolute;
          top: 0;
          left: 8px;

          min-width: 68px;
          padding: 8px 15px;

          border-radius: 0 0 17px 17px;

          background: linear-gradient(
            135deg,
            var(--accent),
            rgba(var(--accent-rgb), 0.82)
          );

          color: #ffffff;
          font-size: 22px;
          font-weight: 800;
          line-height: 1.25;
          text-align: center;

          box-shadow: 0 5px 12px rgba(var(--accent-rgb), 0.18);

          transition: box-shadow 0.3s ease;
        }

        .theme-card:hover .theme-number {
          box-shadow: 0 5px 18px rgba(var(--accent-rgb), 0.35);
        }

        /* Theme heading */

        .theme-title {
          margin: 0 0 9px;

          color: #071C59;

          font-size: clamp(14px, 1.05vw, 18px);
          font-weight: 800;
          line-height: 1.35;
          letter-spacing: -0.3px;
        }

        /* Theme description */

        .theme-description {
          margin: 0;

          color: #334155;

          font-size: clamp(12px, 0.88vw, 14px);
          line-height: 1.65;
          font-weight: 400;
        }

        /* Bottom-right curved accent */

        .theme-wave {
          position: absolute;
          z-index: 0;

          right: 0;
          bottom: 0;

          width: 34%;
          height: 38px;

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
          height: 47px;
        }

        /* Tablet */

        @media (max-width: 1050px) {
          .theme-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .theme-card {
            min-height: 225px;
          }

          .theme-title {
            font-size: 16px;
          }

          .theme-description {
            font-size: 13px;
          }
        }

        /* Mobile */

        @media (max-width: 640px) {
          .theme-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .theme-card {
            min-height: 205px;
            grid-template-columns: 31% minmax(0, 1fr);
          }

          .theme-icon-placeholder {
            width: 78px;
            height: 78px;
            border-radius: 17px;
          }

          .theme-content {
            padding: 42px 13px 18px 7px;
          }

          .theme-number {
            min-width: 58px;
            font-size: 19px;
          }

          .theme-title {
            font-size: 16px;
          }

          .theme-description {
            font-size: 12.5px;
            line-height: 1.55;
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
            <article
              key={theme.id}
              className="theme-card"
              style={cardStyle}
            >
              {/* Empty placeholder for future icons */}
              <div className="theme-visual">
                <div
                  className="theme-icon-placeholder"
                  aria-hidden="true"
                />
              </div>

              {/* Theme content */}
              <div className="theme-content">
                <div className="theme-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="theme-title">
                  {theme.title}
                </h3>

                <p className="theme-description">
                  {theme.description}
                </p>
              </div>

              {/* Bottom colour accent */}
              <div className="theme-wave" />
            </article>
          );
        })}
      </div>
    </>
  );
}
