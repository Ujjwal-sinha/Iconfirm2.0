
import Image from "next/image";
import { themes } from "@/lib/content";

export default function ThemeCards() {
  return (
    <>
      <style>{`
        .theme-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          align-items: stretch;
          width: 100%;
        }

        .theme-card {
          position: relative;
          isolation: isolate;
          display: grid;
          grid-template-columns: 34% minmax(0, 1fr);
          min-width: 0;
          min-height: 100%;
          overflow: hidden;
          border: 1px solid rgba(9, 43, 89, 0.12);
          border-radius: 28px;
          background: #ffffff;
          box-shadow:
            0 16px 40px rgba(9, 43, 89, 0.07),
            0 1px 2px rgba(9, 43, 89, 0.04);
          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
          -webkit-tap-highlight-color: transparent;
        }

        /* Animated navy and gold glow */
        .theme-card::before {
          content: "";
          position: absolute;
          z-index: 0;
          inset: -40%;
          pointer-events: none;
          background: radial-gradient(
            circle at 65% 45%,
            rgba(201, 149, 32, 0.19) 0%,
            rgba(201, 149, 32, 0.09) 25%,
            rgba(9, 43, 89, 0.055) 45%,
            transparent 68%
          );
          opacity: 0;
          transform: scale(0.75);
          transition:
            opacity 0.45s ease,
            transform 0.55s ease;
        }

        .theme-card:hover,
        .theme-card:focus-within {
          transform: translateY(-5px);
          border-color: rgba(201, 149, 32, 0.65);
          box-shadow:
            0 12px 30px rgba(9, 43, 89, 0.12),
            0 0 22px rgba(201, 149, 32, 0.14);
        }

        .theme-card:hover::before,
        .theme-card:focus-within::before {
          opacity: 1;
          transform: scale(1);
        }

        /* Image section */
        .theme-visual {
          position: relative;
          z-index: 1;
          min-width: 0;
          min-height: 100%;
          overflow: hidden;
          background: #e9eef4;
        }

        .theme-visual::after {
          content: "";
          position: absolute;
          z-index: 2;
          inset: 0;
          background: linear-gradient(
            90deg,
            transparent 72%,
            rgba(255, 255, 255, 0.35) 100%
          );
          pointer-events: none;
        }

        .theme-image {
          object-fit: cover;
          object-position: center;
          transition: transform 0.6s ease;
        }

        .theme-card:hover .theme-image {
          transform: scale(1.07);
        }

        /* Gold separator beside image */
        .theme-image-accent {
          position: absolute;
          z-index: 3;
          top: 18px;
          bottom: 18px;
          right: 0;
          width: 3px;
          border-radius: 999px;
          background: linear-gradient(
            to bottom,
            rgba(201, 149, 32, 0.15),
            #c99520,
            rgba(201, 149, 32, 0.15)
          );
        }

        /* Content */
        .theme-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 0;
          padding: 22px 20px 22px 18px;
        }

        /* Number badge */
        .theme-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: fit-content;
          margin-bottom: 12px;
          padding: 6px 12px;
          border-radius: 999px;
          background: #092b59;
          color: #ffffff;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.12em;
          line-height: 1;
          box-shadow: 3px 3px 0 rgba(201, 149, 32, 0.85);
        }

        .theme-title {
          margin: 0;
          color: #092b59;
          font-family: var(--font-display), var(--font-body), sans-serif;
          font-size: clamp(16px, 1.05vw, 18px);
          font-weight: 700;
          line-height: 1.35;
          letter-spacing: -0.02em;
        }

        .theme-rule {
          width: 42px;
          height: 3px;
          margin: 12px 0 12px;
          border-radius: 999px;
          background: linear-gradient(90deg, #c99520, #e4c56a);
        }

        .theme-description {
          margin: 0;
          color: #3e4d63;
          font-size: clamp(14px, 0.92vw, 15.5px);
          font-weight: 500;
          line-height: 1.6;
        }

        /* Tablet */
        @media (max-width: 1150px) {
          .theme-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }

          .theme-title {
            font-size: 17px;
          }

          .theme-description {
            font-size: 14.5px;
          }
        }

        /* Mobile */
        @media (max-width: 680px) {
          .theme-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .theme-card {
            grid-template-columns: 1fr;
            border-radius: 22px;
          }

          .theme-visual {
            min-height: 180px;
          }

          .theme-content {
            padding: 18px 16px 20px;
          }

          .theme-number {
            margin-bottom: 10px;
            font-size: 12px;
          }

          .theme-title {
            font-size: 16px;
          }

          .theme-description {
            font-size: 14px;
            line-height: 1.55;
          }
        }

        /* Accessibility */
        @media (prefers-reduced-motion: reduce) {
          .theme-card,
          .theme-card *,
          .theme-card::before {
            transition: none !important;
          }
        }
      `}</style>

      <div className="theme-grid">
        {themes.map((theme, index) => (
          <article
            key={theme.id}
            className="theme-card"
          >
            {/* Research image */}
            <div className="theme-visual">
              <Image
                src={theme.image}
                alt={theme.imageAlt}
                fill
                className="theme-image"
                sizes="
                  (max-width: 680px) 34vw,
                  (max-width: 1150px) 20vw,
                  12vw
                "
              />

              <div className="theme-image-accent" />
            </div>

            {/* Theme content */}
            <div className="theme-content">
              <div className="theme-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="theme-title">
                {theme.title}
              </h3>
              <div className="theme-rule" />

              <p className="theme-description">
                {theme.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
