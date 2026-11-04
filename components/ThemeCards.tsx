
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
          grid-template-columns: 36% minmax(0, 1fr);
          min-width: 0;
          min-height: 250px;
          overflow: hidden;
          border: 1px solid rgba(9, 43, 89, 0.13);
          border-radius: 22px;
          background: linear-gradient(
            115deg,
            #ffffff 0%,
            #ffffff 65%,
            #f8fafc 100%
          );
          box-shadow:
            0 5px 16px rgba(9, 43, 89, 0.075),
            0 1px 3px rgba(9, 43, 89, 0.04);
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
            transparent 65%,
            rgba(255, 255, 255, 0.12) 82%,
            rgba(255, 255, 255, 0.95) 100%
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
          top: 0;
          right: 0;
          width: 4px;
          height: 100%;
          background: linear-gradient(
            to bottom,
            rgba(201, 149, 32, 0.2),
            #c99520,
            rgba(201, 149, 32, 0.4)
          );
          transform: skewX(-8deg);
          transform-origin: bottom;
        }

        /* Content */
        .theme-content {
          position: relative;
          z-index: 2;
          min-width: 0;
          padding: 53px 17px 20px 10px;
        }

        /* Number badge */
        .theme-number {
          position: absolute;
          top: 0;
          left: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 66px;
          height: 43px;
          padding: 0 15px;
          border-radius: 0 0 15px 15px;
          background: linear-gradient(
            135deg,
            #092b59,
            #17477f
          );
          color: #ffffff;
          font-size: 20px;
          font-weight: 800;
          line-height: 1;
          box-shadow: 3px 4px 0 rgba(201, 149, 32, 0.75);
        }

        .theme-title {
          margin: 0 0 10px;
          color: #092b59;
          font-size: clamp(14px, 1.02vw, 17px);
          font-weight: 800;
          line-height: 1.35;
          letter-spacing: -0.25px;
        }

        .theme-description {
          margin: 0;
          color: #3e4d63;
          font-size: clamp(12px, 0.85vw, 14px);
          font-weight: 400;
          line-height: 1.65;
        }

        /* Gold bottom detail */
        .theme-bottom-line {
          position: absolute;
          z-index: 2;
          right: 17px;
          bottom: 0;
          width: 65px;
          height: 3px;
          border-radius: 5px 5px 0 0;
          background: #c99520;
          transition: width 0.35s ease;
        }

        .theme-card:hover .theme-bottom-line {
          width: 105px;
        }

        /* Tablet */
        @media (max-width: 1150px) {
          .theme-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }

          .theme-card {
            min-height: 235px;
          }

          .theme-title {
            font-size: 16px;
          }

          .theme-description {
            font-size: 13px;
          }
        }

        /* Mobile */
        @media (max-width: 680px) {
          .theme-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .theme-card {
            grid-template-columns: 34% minmax(0, 1fr);
            min-height: 215px;
            border-radius: 18px;
          }

          .theme-content {
            padding: 49px 13px 17px 9px;
          }

          .theme-number {
            left: 9px;
            min-width: 57px;
            height: 39px;
            font-size: 18px;
          }

          .theme-title {
            font-size: 15px;
            line-height: 1.35;
          }

          .theme-description {
            font-size: 12px;
            line-height: 1.55;
          }
        }

        @media (max-width: 380px) {
          .theme-card {
            grid-template-columns: 30% minmax(0, 1fr);
            min-height: 225px;
          }

          .theme-content {
            padding-right: 10px;
          }

          .theme-title {
            font-size: 14px;
          }

          .theme-description {
            font-size: 11.5px;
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

              <p className="theme-description">
                {theme.description}
              </p>
            </div>

            <div className="theme-bottom-line" />
          </article>
        ))}
      </div>
    </>
  );
}
