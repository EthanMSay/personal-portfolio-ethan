"use client";

import { useState } from "react";
import type { PointerEvent } from "react";

export default function HeroGraphic() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (event.pointerType !== "mouse") return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const x =
      ((event.clientX - rect.left) / rect.width - 0.5) * 24;

    const y =
      ((event.clientY - rect.top) / rect.height - 0.5) * 24;

    setPosition({ x, y });
  }

  return (
    <div
      className="relative mx-auto flex w-full max-w-[380px]
                 flex-col items-center justify-center
                 text-accent"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPosition({ x: 0, y: 0 })}
    >
      <svg
        viewBox="0 0 300 300"
        className="w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hero-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 H 0 V 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              opacity="0.12"
            />
          </pattern>

          <radialGradient id="hero-glow">
            <stop
              offset="0%"
              stopColor="currentColor"
              stopOpacity="0.08"
            />
            <stop
              offset="100%"
              stopColor="currentColor"
              stopOpacity="0"
            />
          </radialGradient>
        </defs>

        {/* Background glow */}

        <circle
          cx="150"
          cy="150"
          r="145"
          fill="url(#hero-glow)"
        />

        {/* Background grid */}

        <rect
          x="25"
          y="25"
          width="250"
          height="250"
          fill="url(#hero-grid)"
        />

        {/* Coordinate axes */}

        <path
          d="M 150 25 V 275 M 25 150 H 275"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="4 5"
          opacity="0.25"
        />

        {/* Mouse-responsive orbital system */}

        <g
          style={{
            transform: `translate(${position.x}px, ${position.y}px)`,
          }}
          className="transition-transform duration-300
                     ease-out motion-reduce:transition-none"
        >
          <circle
            cx="150"
            cy="150"
            r="104"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.7"
          />

          {[0, 60, 120].map((angle, index) => (
            <g
              key={angle}
              className={`hero-orbit hero-orbit-${index + 1}`}
            >
              <g transform={`rotate(${angle} 150 150)`}>
                <ellipse
                  cx="150"
                  cy="150"
                  rx="104"
                  ry="42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  opacity="0.7"
                />

                <circle
                  cx={index === 1 ? "46" : "254"}
                  cy="150"
                  r={index === 0 ? "3" : "2"}
                  fill="currentColor"
                />
              </g>
            </g>
          ))}

          <circle
            cx="150"
            cy="150"
            r="4"
            fill="currentColor"
            className="hero-core"
          />

        </g>
      </svg>

      <span className="mt-3 font-mono text-[10px]
                       uppercase tracking-[0.3em] text-muted">
        Always curious.
      </span>
    </div>
  );
}