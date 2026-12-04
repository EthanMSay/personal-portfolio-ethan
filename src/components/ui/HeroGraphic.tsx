export default function HeroGraphic() {
  return (
    <div className="relative hidden aspect-square w-full
                    max-w-[380px] items-center justify-center
                    lg:flex">

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }}
      />

      {/* Geometric illustration */}
      <svg
        viewBox="0 0 300 300"
        className="relative w-3/4 text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        aria-hidden="true"
      >
        <circle cx="150" cy="150" r="110" />

        <ellipse
          cx="150"
          cy="150"
          rx="50"
          ry="110"
          transform="rotate(40 150 150)"
        />

        <ellipse
          cx="150"
          cy="150"
          rx="50"
          ry="110"
          transform="rotate(-40 150 150)"
        />

        <ellipse
          cx="150"
          cy="150"
          rx="110"
          ry="40"
        />

        <path
          d="M 20 150 H 280 M 150 20 V 280"
          strokeDasharray="4 6"
          opacity="0.4"
        />

        <circle
          cx="150"
          cy="150"
          r="4"
          fill="currentColor"
        />
      </svg>

      <span className="absolute bottom-4 font-mono
                       text-[10px] tracking-[0.2em] text-muted">
        ALWAYS CURIOUS.
      </span>

    </div>
  );
}