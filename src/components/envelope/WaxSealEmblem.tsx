"use client";

interface WaxSealEmblemProps {
  monogram: string;
  size?: number;
  cracked?: boolean;
}

/**
 * Artisanal embossed oxblood wax seal rendered as pure declarative SVG
 * with organic melted wax rim, specular highlight, and champagne brass monogram.
 */
export function WaxSealEmblem({
  monogram,
  size = 92,
  cracked = false,
}: WaxSealEmblemProps) {
  return (
    <div
      className="relative inline-flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="drop-shadow-[0_10px_18px_rgba(45,10,16,0.42)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="waxBody" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#8E2B3B" />
            <stop offset="52%" stopColor="var(--accent-wax)" />
            <stop offset="100%" stopColor="#461019" />
          </radialGradient>
          <radialGradient id="waxInner" cx="45%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#571520" />
            <stop offset="75%" stopColor="var(--accent-wax)" />
            <stop offset="100%" stopColor="#7C2433" />
          </radialGradient>
        </defs>

        {/* Organic hand-poured melted wax silhouette */}
        <path
          d="M60 7 C71 6, 84 10, 93 18 C104 26, 111 39, 112 53 C114 66, 110 81, 101 92 C92 103, 78 111, 63 113 C48 114, 33 110, 22 99 C12 89, 7 74, 8 59 C8 44, 15 29, 26 20 C36 11, 48 8, 60 7 Z"
          fill="url(#waxBody)"
        />
        {/* Raised rim bevel highlight */}
        <path
          d="M60 12 C70 11, 81 15, 89 22 C99 29, 106 41, 107 54 C108 66, 105 79, 97 89 C89 99, 76 106, 63 108 C49 109, 36 105, 26 95 C17 86, 12 73, 13 59 C13 46, 19 32, 29 24 C38 16, 49 13, 60 12 Z"
          fill="none"
          stroke="rgba(255,232,214,0.22)"
          strokeWidth="1.5"
        />
        {/* Pressed inner coin recess */}
        <circle
          cx="60"
          cy="60"
          r="39"
          fill="url(#waxInner)"
          stroke="var(--accent-brass-foil)"
          strokeWidth="1.25"
          strokeOpacity="0.82"
        />
        <circle
          cx="60"
          cy="60"
          r="34"
          fill="none"
          stroke="var(--accent-brass-foil)"
          strokeWidth="0.7"
          strokeDasharray="2 3"
          strokeOpacity="0.6"
        />
        {/* Subtle top-left specular gleam */}
        <ellipse
          cx="42"
          cy="34"
          rx="14"
          ry="5"
          transform="rotate(-28 42 34)"
          fill="rgba(255,244,234,0.16)"
        />
      </svg>

      <span
        className={`absolute font-display font-medium tracking-[0.06em] text-[var(--accent-brass-foil)] transition-opacity duration-300 ${
          cracked ? "opacity-60" : "opacity-100"
        }`}
        style={{
          fontSize: size * 0.23,
          textShadow: "0 1px 2px rgba(34, 6, 10, 0.75)",
        }}
      >
        {monogram}
      </span>
    </div>
  );
}
