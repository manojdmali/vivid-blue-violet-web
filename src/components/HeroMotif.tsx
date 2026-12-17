/**
 * Animated decorative SVG motif for the hero section.
 * Pure SVG + SMIL/CSS animations — no runtime JS state, GPU-friendly.
 */
export function HeroMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="hm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="oklch(0.70 0.19 50)" stopOpacity="0.35" />
          <stop offset="60%" stopColor="oklch(0.70 0.19 50)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="oklch(0.70 0.19 50)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hm-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.30 0.10 260)" />
          <stop offset="100%" stopColor="oklch(0.70 0.19 50)" />
        </linearGradient>
        <linearGradient id="hm-arc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="oklch(0.52 0.14 150)" stopOpacity="0" />
          <stop offset="50%" stopColor="oklch(0.52 0.14 150)" stopOpacity="1" />
          <stop offset="100%" stopColor="oklch(0.52 0.14 150)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Glow halo */}
      <circle cx="300" cy="300" r="260" fill="url(#hm-glow)">
        <animate attributeName="r" values="240;270;240" dur="6s" repeatCount="indefinite" />
      </circle>

      {/* Outer rotating dashed ring */}
      <g style={{ transformOrigin: "300px 300px", animation: "hm-spin 40s linear infinite" }}>
        <circle
          cx="300"
          cy="300"
          r="240"
          fill="none"
          stroke="url(#hm-ring)"
          strokeWidth="1.2"
          strokeDasharray="4 10"
          opacity="0.55"
        />
      </g>

      {/* Counter-rotating thin ring */}
      <g style={{ transformOrigin: "300px 300px", animation: "hm-spin-rev 60s linear infinite" }}>
        <circle
          cx="300"
          cy="300"
          r="210"
          fill="none"
          stroke="oklch(0.30 0.10 260)"
          strokeOpacity="0.25"
          strokeWidth="0.8"
        />
        <circle cx="300" cy="60" r="3" fill="oklch(0.70 0.19 50)" />
        <circle cx="540" cy="300" r="2" fill="oklch(0.52 0.14 150)" />
      </g>

      {/* Ashoka-style chakra with 24 spokes — rotating slowly */}
      <g
        style={{ transformOrigin: "300px 300px", animation: "hm-spin 24s linear infinite" }}
        stroke="oklch(0.30 0.10 260)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.85"
      >
        <circle cx="300" cy="300" r="150" fill="none" />
        <circle cx="300" cy="300" r="22" fill="oklch(0.30 0.10 260)" />
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 24;
          const x1 = 300 + Math.cos(a) * 22;
          const y1 = 300 + Math.sin(a) * 22;
          const x2 = 300 + Math.cos(a) * 150;
          const y2 = 300 + Math.sin(a) * 150;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>

      {/* Sweeping accent arc */}
      <g style={{ transformOrigin: "300px 300px", animation: "hm-spin 8s linear infinite" }}>
        <path
          d="M 300 60 A 240 240 0 0 1 540 300"
          fill="none"
          stroke="url(#hm-arc)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Orbiting nodes (3 dots on different orbits) */}
      <g>
        <g style={{ transformOrigin: "300px 300px", animation: "hm-spin 14s linear infinite" }}>
          <circle cx="480" cy="300" r="6" fill="oklch(0.70 0.19 50)">
            <animate attributeName="r" values="5;9;5" dur="2.4s" repeatCount="indefinite" />
          </circle>
        </g>
        <g style={{ transformOrigin: "300px 300px", animation: "hm-spin-rev 20s linear infinite" }}>
          <circle cx="120" cy="300" r="5" fill="oklch(0.52 0.14 150)">
            <animate attributeName="r" values="4;8;4" dur="3s" repeatCount="indefinite" />
          </circle>
        </g>
        <g style={{ transformOrigin: "300px 300px", animation: "hm-spin 30s linear infinite" }}>
          <circle cx="300" cy="90" r="4" fill="oklch(0.30 0.10 260)">
            <animate attributeName="r" values="3;7;3" dur="3.6s" repeatCount="indefinite" />
          </circle>
        </g>
      </g>

      {/* Floating tricolour bars (subtle) */}
      <g opacity="0.8">
        <rect x="60" y="120" width="40" height="3" fill="oklch(0.70 0.19 50)">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0; 0 -10; 0 0"
            dur="5s"
            repeatCount="indefinite"
          />
        </rect>
        <rect x="60" y="128" width="40" height="3" fill="oklch(0.99 0.004 85)" stroke="oklch(0.30 0.10 260)" strokeWidth="0.3">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0; 0 -10; 0 0"
            dur="5s"
            begin="0.2s"
            repeatCount="indefinite"
          />
        </rect>
        <rect x="60" y="136" width="40" height="3" fill="oklch(0.52 0.14 150)">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0; 0 -10; 0 0"
            dur="5s"
            begin="0.4s"
            repeatCount="indefinite"
          />
        </rect>
      </g>

      <g opacity="0.7" transform="translate(440 460)">
        <rect x="0" y="0" width="40" height="3" fill="oklch(0.70 0.19 50)">
          <animateTransform attributeName="transform" type="translate" values="0 0; 0 10; 0 0" dur="6s" repeatCount="indefinite" />
        </rect>
        <rect x="0" y="8" width="40" height="3" fill="oklch(0.52 0.14 150)">
          <animateTransform attributeName="transform" type="translate" values="0 0; 0 10; 0 0" dur="6s" begin="0.3s" repeatCount="indefinite" />
        </rect>
      </g>

      <style>{`
        @keyframes hm-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes hm-spin-rev { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @media (prefers-reduced-motion: reduce) {
          svg * { animation: none !important; }
        }
      `}</style>
    </svg>
  );
}
