"use client";

import Image from "next/image";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { asset } from "@/lib/basePath";
import { themes } from "@/lib/content";

export default function ThemeCards() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  const onCardKeyDown = (event: KeyboardEvent<HTMLElement>, id: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle(id);
    }
  };

  return (
    <>
      <style>{`
        .theme-grid {
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          gap: 1.25rem;
          width: 100%;
          margin: 0;
          padding: 0.15rem 0 0.25rem;
        }

        .theme-card {
          --theme-accent: var(--primary);
          grid-column: span 3;
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          overflow: hidden;
          border: 1px solid var(--line);
          border-radius: 26px;
          background:
            linear-gradient(180deg, #ffffff 0%, #fbfcfe 100%);
          box-shadow: 0 8px 22px rgba(6, 40, 72, 0.05);
          cursor: pointer;
          outline: none;
          transition:
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.35s ease,
            border-color 0.3s ease;
          -webkit-tap-highlight-color: transparent;
          animation: theme-rise 0.7s ease both;
        }

        .theme-card:nth-child(1) { animation-delay: 0.02s; }
        .theme-card:nth-child(2) { animation-delay: 0.08s; }
        .theme-card:nth-child(3) { animation-delay: 0.14s; }
        .theme-card:nth-child(4) { animation-delay: 0.2s; }
        .theme-card:nth-child(5) { animation-delay: 0.26s; }
        .theme-card:nth-child(6) { animation-delay: 0.32s; }
        .theme-card:nth-child(7) { animation-delay: 0.38s; }

        /* Bottom row of 3 on desktop — wider cards */
        .theme-card:nth-child(n + 5) {
          grid-column: span 4;
        }

        .theme-card::before {
          content: "";
          position: absolute;
          inset: 0 0 auto 0;
          height: 3px;
          z-index: 3;
          background: linear-gradient(
            90deg,
            var(--theme-accent),
            color-mix(in srgb, var(--theme-accent) 30%, var(--accent))
          );
          opacity: 0;
          transform: scaleX(0.35);
          transform-origin: left center;
          transition: opacity 0.3s ease, transform 0.35s ease;
        }

        .theme-card:hover,
        .theme-card:focus-visible,
        .theme-card.is-open {
          transform: translateY(-5px);
          border-color: color-mix(in srgb, var(--theme-accent) 40%, var(--line));
          box-shadow: 0 16px 34px rgba(6, 40, 72, 0.1);
        }

        .theme-card:hover::before,
        .theme-card:focus-visible::before,
        .theme-card.is-open::before {
          opacity: 1;
          transform: scaleX(1);
        }

        .theme-card:focus-visible {
          box-shadow:
            0 16px 34px rgba(6, 40, 72, 0.1),
            0 0 0 3px color-mix(in srgb, var(--accent) 35%, transparent);
        }

        .theme-visual {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9.5;
          flex-shrink: 0;
          overflow: hidden;
          background: #e7eef5;
        }

        .theme-visual::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background:
            linear-gradient(
              180deg,
              rgba(6, 40, 72, 0.04) 0%,
              transparent 35%,
              rgba(6, 40, 72, 0.28) 100%
            );
        }

        .theme-image {
          object-fit: cover;
          object-position: center;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .theme-card:hover .theme-image,
        .theme-card.is-open .theme-image {
          transform: scale(1.045);
        }

        .theme-number {
          position: absolute;
          z-index: 2;
          top: 0.85rem;
          left: 0.85rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 2.35rem;
          height: 1.9rem;
          padding: 0 0.55rem;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 9px;
          background: color-mix(in srgb, var(--theme-accent) 88%, #031222 12%);
          color: #fff;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          backdrop-filter: blur(6px);
          box-shadow: 0 4px 12px rgba(6, 40, 72, 0.2);
        }

        .theme-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 0.55rem;
          padding: 1.15rem 1.15rem 1.2rem;
        }

        .theme-meta {
          display: flex;
          align-items: center;
          gap: 0.55rem;
        }

        .theme-gold-line {
          width: 2.4rem;
          height: 2.5px;
          border-radius: 999px;
          background: linear-gradient(90deg, var(--accent), #d4b45b);
          transition: width 0.35s ease;
        }

        .theme-card:hover .theme-gold-line,
        .theme-card.is-open .theme-gold-line {
          width: 3.4rem;
        }

        .theme-label {
          color: color-mix(in srgb, var(--theme-accent) 75%, var(--muted));
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .theme-title {
          margin: 0;
          color: var(--primary);
          font-size: clamp(1.02rem, 0.95vw + 0.55rem, 1.18rem);
          font-weight: 700;
          line-height: 1.32;
          letter-spacing: -0.025em;
          text-wrap: balance;
        }

        .theme-points {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          color: var(--muted);
          font-size: 0.9rem;
          font-weight: 500;
          line-height: 1.45;
        }

        .theme-points li {
          position: relative;
          padding-left: 0.95rem;
        }

        .theme-points li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.55em;
          width: 0.35rem;
          height: 0.35rem;
          border-radius: 999px;
          background: color-mix(in srgb, var(--theme-accent) 70%, var(--accent));
        }

        .theme-points.collapsed li:nth-child(n + 3) {
          display: none;
        }

        .theme-read-more {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          align-self: flex-start;
          margin-top: auto;
          padding: 0.55rem 0 0;
          border: none;
          background: transparent;
          color: var(--primary);
          font-size: 0.86rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: color 0.25s ease;
        }

        .theme-read-more:hover,
        .theme-card.is-open .theme-read-more {
          color: var(--accent);
        }

        .theme-read-more span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 1.3rem;
          height: 1.3rem;
          border-radius: 7px;
          border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
          background: color-mix(in srgb, var(--accent-soft) 70%, white);
          color: var(--accent);
          font-size: 0.95rem;
          line-height: 1;
          transition:
            transform 0.25s ease,
            background-color 0.25s ease,
            border-color 0.25s ease;
        }

        .theme-read-more:hover span,
        .theme-card.is-open .theme-read-more span {
          transform: translateX(2px);
          border-color: color-mix(in srgb, var(--accent) 55%, transparent);
          background: var(--accent-soft);
        }

        @keyframes theme-rise {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1100px) {
          .theme-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.1rem;
          }

          /* Reset all desktop column overrides for tablet */
          .theme-card,
          .theme-card:nth-child(n + 5) {
            grid-column: auto;
          }

          .theme-title {
            font-size: 1.08rem;
          }
        }

        @media (max-width: 640px) {
          .theme-grid {
            grid-template-columns: 1fr;
            gap: 0.95rem;
          }

          .theme-card {
            display: grid;
            grid-template-columns: 7.75rem 1fr;
            border-radius: 20px;
            min-height: 8.5rem;
          }

          .theme-card:hover,
          .theme-card:focus-visible,
          .theme-card.is-open {
            transform: translateY(-3px);
          }

          .theme-visual {
            aspect-ratio: auto;
            height: 100%;
            min-height: 100%;
          }

          .theme-number {
            top: 0.55rem;
            left: 0.55rem;
            min-width: 2rem;
            height: 1.65rem;
            font-size: 0.7rem;
          }

          .theme-content {
            padding: 0.9rem 0.9rem 0.95rem 0.85rem;
            gap: 0.4rem;
          }

          .theme-label {
            display: none;
          }

          .theme-gold-line {
            width: 1.85rem;
            margin-bottom: 0.1rem;
          }

          .theme-title {
            font-size: 0.98rem;
            line-height: 1.3;
          }

          .theme-points {
            font-size: 0.82rem;
            gap: 0.28rem;
          }

          .theme-points.collapsed li:nth-child(n + 2) {
            display: none;
          }

          .theme-read-more {
            padding-top: 0.35rem;
            font-size: 0.8rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .theme-card,
          .theme-card *,
          .theme-card::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="theme-grid">
        {themes.map((theme, index) => {
          const isExpanded = expandedId === theme.id;

          return (
            <article
              className={`theme-card${isExpanded ? " is-open" : ""}`}
              key={theme.id}
              style={{ "--theme-accent": theme.color } as CSSProperties}
              tabIndex={0}
              role="button"
              aria-expanded={isExpanded}
              aria-label={`${theme.title}. ${isExpanded ? "Collapse" : "Expand"} description.`}
              onClick={() => toggle(theme.id)}
              onKeyDown={(event) => onCardKeyDown(event, theme.id)}
            >
              <div className="theme-visual">
                <Image
                  src={asset(theme.image)}
                  alt={theme.imageAlt}
                  fill
                  className="theme-image"
                  sizes="
                    (max-width: 640px) 124px,
                    (max-width: 1100px) 50vw,
                    33vw
                  "
                />
                <div className="theme-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="theme-content">
                <div className="theme-meta">
                  <div className="theme-gold-line" />
                  <span className="theme-label">Theme</span>
                </div>

                <h3 className="display-font theme-title">{theme.title}</h3>

                <ul
                  className={`theme-points${isExpanded ? "" : " collapsed"}`}
                >
                  {theme.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="theme-read-more"
                  aria-expanded={isExpanded}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggle(theme.id);
                  }}
                >
                  {isExpanded ? "Read Less" : "Read More"}
                  <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
