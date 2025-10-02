"use client";

import * as React from "react";

type MarqueeProps = {
  items: React.ReactNode[];
  /** seconds for one full loop (lower = faster) */
  duration?: number;
  /** "left" (default) or "right" */
  direction?: "left" | "right";
  /** pause animation on hover (default true) */
  pauseOnHover?: boolean;
  /** show edge gradient masks (default true) */
  gradient?: boolean;
  className?: string;
  /** accessible label for the region */
  ariaLabel?: string;
  /** spacing between items (Tailwind class), default: gap-8 */
  gapClassName?: string;
};

export const Marquee: React.FC<MarqueeProps> = ({
  items,
  duration = 28,
  direction = "left",
  pauseOnHover = true,
  gradient = true,
  className = "",
  ariaLabel = "Scrolling content",
  gapClassName = "gap-8",
}) => {
  // CSS var for animation duration
  const style =
    { "--duration": `${Math.max(4, duration)}s` } as React.CSSProperties & Record<string, string>;

  // duplicate content so it loops seamlessly
  const content = (
    <ul
      className={`flex ${gapClassName} items-center whitespace-nowrap pr-8`}
      aria-hidden="true"
    >
      {items.map((it, i) => (
        <li key={`a-${i}`} className="shrink-0">
          {it}
        </li>
      ))}
    </ul>
  );

  const contentClone = (
    <ul className={`flex ${gapClassName} items-center whitespace-nowrap pr-8`} aria-hidden="true">
      {items.map((it, i) => (
        <li key={`b-${i}`} className="shrink-0">
          {it}
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label={ariaLabel}
      className={`group relative isolate w-full overflow-hidden ${className}`}
    >
      {/* edge fades */}
      {gradient && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
        </>
      )}

      <div
        className={`flex w-max ${direction === "left" ? "marquee-left" : "marquee-right"}`}
        style={style}
      >
        {content}
        {contentClone}
      </div>

      <style jsx>{`
        .marquee-left {
          animation: marquee-left var(--duration) linear infinite;
        }
        .marquee-right {
          animation: marquee-right var(--duration) linear infinite;
        }
        /* pause on hover if enabled */
        ${pauseOnHover ? `.group:hover .marquee-left, .group:hover .marquee-right { animation-play-state: paused; }` : ""}
        /* accessibility: respect prefers-reduced-motion */
        @media (prefers-reduced-motion: reduce) {
          .marquee-left,
          .marquee-right {
            animation-duration: 0.001s;
            animation-iteration-count: 1;
          }
        }
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};
