"use client";

interface WaxSealEmblemProps {
  monogram: string;
  size?: number;
  cracked?: boolean;
}

/**
 * Artisanal embossed Sage Green botanical wax seal rendered as pure declarative SVG.
 * Features organic hand-poured melted wax silhouette, delicate engraved botanical wreath,
 * and Warm White embossed couple monogram styled via centralized Sage Green tokens.
 */
export function WaxSealEmblem({
  monogram,
  size = 92,
  cracked = false,
}: WaxSealEmblemProps) {
  const monogramParts = monogram.includes("&")
    ? monogram.split("&").map((part) => part.trim())
    : null;
  const hasSplitMonogram =
    monogramParts !== null &&
    monogramParts.length === 2 &&
    monogramParts[0].length > 0 &&
    monogramParts[1].length > 0;

  return (
    <div
      className="relative inline-flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="drop-shadow-[0_10px_18px_rgba(37,48,39,0.3)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="sageWaxBody" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="var(--sage-soft)" />
            <stop offset="50%" stopColor="var(--sage-deep)" />
            <stop offset="100%" stopColor="var(--dark-forest)" />
          </radialGradient>
          <radialGradient id="sageWaxInner" cx="46%" cy="42%" r="58%">
            <stop offset="0%" stopColor="var(--dark-forest)" />
            <stop offset="68%" stopColor="var(--muted-olive)" />
            <stop offset="100%" stopColor="var(--sage-deep)" />
          </radialGradient>
        </defs>

        {/* Organic hand-poured melted wax silhouette */}
        <path
          d="M60 7 C71 6, 84 10, 93 18 C104 26, 111 39, 112 53 C114 66, 110 81, 101 92 C92 103, 78 111, 63 113 C48 114, 33 110, 22 99 C12 89, 7 74, 8 59 C8 44, 15 29, 26 20 C36 11, 48 8, 60 7 Z"
          fill="url(#sageWaxBody)"
        />
        {/* Raised rim bevel highlight */}
        <path
          d="M60 12 C70 11, 81 15, 89 22 C99 29, 106 41, 107 54 C108 66, 105 79, 97 89 C89 99, 76 106, 63 108 C49 109, 36 105, 26 95 C17 86, 12 73, 13 59 C13 46, 19 32, 29 24 C38 16, 49 13, 60 12 Z"
          fill="none"
          stroke="rgba(250,250,246,0.34)"
          strokeWidth="1.4"
        />

        {/* Pressed inner coin recess */}
        <circle
          cx="60"
          cy="60"
          r="39"
          fill="url(#sageWaxInner)"
          stroke="var(--warm-ivory)"
          strokeWidth="1.15"
          strokeOpacity="0.68"
        />
        {/* Fine secondary inner engraved hair-ring */}
        <circle
          cx="60"
          cy="60"
          r="35.2"
          fill="none"
          stroke="var(--warm-ivory)"
          strokeWidth="0.55"
          strokeOpacity="0.34"
        />

        {/* Delicate engraved botanical wreath arcs (left & right) */}
        <path
          d="M34 78 C24 66, 24 46, 36 33"
          fill="none"
          stroke="var(--warm-ivory)"
          strokeWidth="0.9"
          strokeOpacity="0.58"
          strokeLinecap="round"
        />
        <path
          d="M86 78 C96 66, 96 46, 84 33"
          fill="none"
          stroke="var(--warm-ivory)"
          strokeWidth="0.9"
          strokeOpacity="0.58"
          strokeLinecap="round"
        />
        {/* Tiny botanical leaves on seal wreath */}
        <ellipse cx="27" cy="56" rx="3.4" ry="1.6" transform="rotate(-30 27 56)" fill="var(--warm-ivory)" fillOpacity="0.5" />
        <ellipse cx="30" cy="43" rx="3.2" ry="1.5" transform="rotate(-55 30 43)" fill="var(--warm-ivory)" fillOpacity="0.45" />
        <ellipse cx="30" cy="68" rx="3.2" ry="1.5" transform="rotate(28 30 68)" fill="var(--warm-ivory)" fillOpacity="0.45" />
        <ellipse cx="93" cy="56" rx="3.4" ry="1.6" transform="rotate(30 93 56)" fill="var(--warm-ivory)" fillOpacity="0.5" />
        <ellipse cx="90" cy="43" rx="3.2" ry="1.5" transform="rotate(55 90 43)" fill="var(--warm-ivory)" fillOpacity="0.45" />
        <ellipse cx="90" cy="68" rx="3.2" ry="1.5" transform="rotate(-28 90 68)" fill="var(--warm-ivory)" fillOpacity="0.45" />
        {/* Top & bottom blossom dot */}
        <circle cx="60" cy="25" r="1.6" fill="var(--warm-ivory)" fillOpacity="0.62" />
        <circle cx="60" cy="95" r="1.6" fill="var(--warm-ivory)" fillOpacity="0.62" />

        {/* Subtle top-left specular gleam */}
        <ellipse
          cx="42"
          cy="32"
          rx="13"
          ry="4.5"
          transform="rotate(-28 42 32)"
          fill="rgba(250,250,246,0.22)"
        />
      </svg>

      <span
        className={`absolute inline-flex items-baseline justify-center font-display text-[var(--warm-white)] transition-opacity duration-300 leading-none ${
          cracked ? "opacity-55" : "opacity-100"
        }`}
        style={{
          textShadow:
            "0 1.5px 2.5px rgba(20, 30, 22, 0.58), 0 -0.5px 0 rgba(250, 250, 246, 0.35)",
        }}
      >
        {hasSplitMonogram ? (
          <>
            <span
              className="font-medium tracking-[0.02em]"
              style={{ fontSize: size * 0.255 }}
            >
              {monogramParts[0]}
            </span>
            <span
              className="italic font-normal text-[var(--warm-ivory)]/85 mx-[0.14em] translate-y-[0.04em]"
              style={{ fontSize: size * 0.195 }}
            >
              &amp;
            </span>
            <span
              className="font-medium tracking-[0.02em]"
              style={{ fontSize: size * 0.255 }}
            >
              {monogramParts[1]}
            </span>
          </>
        ) : (
          <span
            className="font-medium tracking-[0.06em]"
            style={{ fontSize: size * 0.225 }}
          >
            {monogram}
          </span>
        )}
      </span>
    </div>
  );
}
