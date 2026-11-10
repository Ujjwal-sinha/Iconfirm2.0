
"use client";

import Image from "next/image";
import { useState } from "react";
import { themes } from "@/lib/content";

export default function ThemeCards() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <>
      <style>{`
        .theme-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: stretch;
          gap: 28px 24px;
          width: 100%;
          margin: 0;
          padding: 12px 0 45px;
        }

        /* All desktop cards have identical widths */
        .theme-card {
          position: relative;
          isolation: isolate;
          display: flex;
          flex-direction: column;
          flex: 0 1 calc((100% - 72px) / 4);
          min-width: 0;
          overflow: hidden;
          border: 1px solid rgba(9, 43, 89, 0.13);
          border-radius: 22px;
          background: #ffffff;
          box-shadow: 0 7px 22px rgba(9, 43, 89, 0.075);
          transition:
            transform 0.35s ease,
            box-shadow 0.4s ease,
            border-color 0.35s ease;
          -webkit-tap-highlight-color: transparent;
        }

        /* Golden hover glow */
        .theme-card::before {
          content: "";
          position: absolute;
          z-index: 0;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: radial-gradient(
            circle at 50% 55%,
            rgba(255, 193, 55, 0.25) 0%,
            rgba(255, 193, 55, 0.13) 35%,
            rgba(255, 193, 55, 0.05) 65%,
            transparent 85%
          );
          opacity: 0;
          transition: opacity 0.45s ease;
        }

        .theme-card:hover,
        .theme-card:focus-within {
          transform: translateY(-5px);
          border-color: rgba(201, 149, 32, 0.8);
          box-shadow:
            0 9px 24px rgba(9, 43, 89, 0.09),
            0 0 18px rgba(255, 190, 50, 0.22),
            0 0 38px rgba(255, 190, 50, 0.13);
        }

        .theme-card:hover::before,
        .theme-card:focus-within::before {
          opacity: 1;
        }

        /* Image */
        .theme-visual {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 205px;
          flex-shrink: 0;
          overflow: hidden;
          background: #e9eef4;
        }

        .theme-image {
          object-fit: cover;
          object-position: center;
          transition: transform 0.55s ease;
        }

        .theme-card:hover .theme-image {
          transform: scale(1.045);
        }

        /* Number badge */
        .theme-number {
          position: absolute;
          z-index: 2;
          left: 16px;
          bottom: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 55px;
          height: 43px;
          padding: 0 12px;
          border-radius: 12px 12px 0 0;
          background: linear-gradient(135deg, #092b59, #17477f);
          color: #ffffff;
          font-size: 19px;
          font-weight: 800;
          box-shadow: 3px 3px 0 #c99520;
        }

        /* Card content */
        .theme-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 22px 20px 25px;
          background: transparent;
        }

        .theme-gold-line {
          width: 65px;
          height: 4px;
          margin-bottom: 17px;
          border-radius: 10px;
          background: #c99520;
          transition: width 0.35s ease;
        }

        .theme-card:hover .theme-gold-line {
          width: 95px;
        }

        .theme-title {
          margin: 0;
          color: #111820;
          font-size: clamp(18px, 1.15vw, 22px);
          font-weight: 800;
          line-height: 1.32;
          letter-spacing: -0.45px;
        }

        /* Four-line description */
        .theme-description {
          margin: 12px 0 0;
          color: #4b5c75;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.7;
          overflow-wrap: break-word;
        }

        .theme-description.collapsed {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 4;
          line-clamp: 4;
          overflow: hidden;
        }

        /* Read More */
        .theme-read-more {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          align-self: flex-start;
          margin-top: 3px;
          padding: 0;
          border: none;
          background: transparent;
          color: #092b59;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          transition: color 0.25s ease;
        }

        .theme-read-more:hover {
          color: #c99520;
        }

        .theme-read-more span {
          color: #c99520;
          font-size: 21px;
          line-height: 1;
          transition: transform 0.25s ease;
        }

        .theme-read-more:hover span {
          transform: translateX(3px);
        }

        /* Tablet */
        @media (max-width: 1100px) {
          .theme-grid {
            gap: 22px;
          }

          .theme-card {
            flex-basis: calc((100% - 22px) / 2);
          }

          .theme-visual {
            height: 215px;
          }

          .theme-title {
            font-size: 20px;
          }

          .theme-description {
            font-size: 15px;
          }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .theme-grid {
            gap: 20px;
            padding-bottom: 30px;
          }

          .theme-card {
            flex-basis: 100%;
            border-radius: 19px;
          }

          .theme-visual {
            height: 220px;
          }

          .theme-content {
            padding: 20px 17px 23px;
          }

          .theme-title {
            font-size: 19px;
          }

          .theme-description {
            font-size: 15px;
            line-height: 1.7;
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

      <div className="container-site">
        <div className="theme-grid">
          {themes.map((theme, index) => {
            const isExpanded = expandedId === theme.id;

            return (
              <article className="theme-card" key={theme.id}>
                <div className="theme-visual">
                  <Image
                    src={theme.image}
                    alt={theme.imageAlt}
                    fill
                    className="theme-image"
                    sizes="
                      (max-width: 600px) 100vw,
                      (max-width: 1100px) 50vw,
                      25vw
                    "
                  />

                  <div className="theme-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

                <div className="theme-content">
                  <div className="theme-gold-line" />

                  <h3 className="display-font text-balance text-[1.15rem] leading-snug font-bold text-[var(--primary)] sm:text-[1.22rem]">
                    {theme.title}
                  </h3>

                  <p
                    className={`theme-description ${
                      isExpanded ? "" : "collapsed"
                    }`}
                  >
                    {theme.description.trim()}
                  </p>

                  <button
                    type="button"
                    className="theme-read-more"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedId(isExpanded ? null : theme.id)
                    }
                  >
                    {isExpanded ? "Read Less" : "Read More"}
                    <span>{isExpanded ? "−" : "+"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
