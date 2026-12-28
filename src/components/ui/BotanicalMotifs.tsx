"use client";

/**
 * Fine botanical editorial line-art illustrations and organic dividers.
 * Pure declarative SVG styled strictly via centralized Sage Green CSS tokens
 * (zero raster assets, zero hardcoded colors, crisp at any DPR).
 */

interface BotanicalSprigDividerProps {
  className?: string;
  align?: "center" | "left";
  light?: boolean;
}

export function BotanicalSprigDivider({
  className = "",
  align = "center",
  light = false,
}: BotanicalSprigDividerProps) {
  const strokeColor = light ? "rgba(250, 250, 246, 0.72)" : "var(--sage-deep)";
  const lineColor = light ? "rgba(212, 222, 208, 0.55)" : "var(--sage-soft)";

  return (
    <div
      className={`inline-flex items-center gap-3 ${
        align === "center" ? "justify-center" : "justify-start"
      } ${className}`}
      aria-hidden="true"
    >
      <span
        className="w-10 sm:w-12 h-px"
        style={{ backgroundColor: lineColor }}
      />
      <svg
        viewBox="0 0 64 20"
        className="w-14 h-5 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Central delicate stem */}
        <path
          d="M4 11 C16 11, 24 10, 32 10 C40 10, 48 11, 60 11"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        {/* Left eucalyptus leaves */}
        <path
          d="M15 10.5 C16 5.5, 20.5 4.2, 23 7.5 C20.5 9.8, 17.5 10.8, 15 10.5 Z"
          stroke={strokeColor}
          strokeWidth="0.85"
          fill={lineColor}
          fillOpacity="0.28"
        />
        <path
          d="M21 11.2 C22 15.6, 26.2 16.5, 28.4 13.4 C26.2 11.5, 23.4 10.8, 21 11.2 Z"
          stroke={strokeColor}
          strokeWidth="0.85"
          fill={lineColor}
          fillOpacity="0.22"
        />
        {/* Center delicate botanical bud */}
        <circle
          cx="32"
          cy="10"
          r="2.2"
          stroke={strokeColor}
          strokeWidth="0.9"
          fill={lineColor}
          fillOpacity="0.45"
        />
        {/* Right eucalyptus leaves */}
        <path
          d="M49 10.5 C48 5.5, 43.5 4.2, 41 7.5 C43.5 9.8, 46.5 10.8, 49 10.5 Z"
          stroke={strokeColor}
          strokeWidth="0.85"
          fill={lineColor}
          fillOpacity="0.28"
        />
        <path
          d="M43 11.2 C42 15.6, 37.8 16.5, 35.6 13.4 C37.8 11.5, 40.6 10.8, 43 11.2 Z"
          stroke={strokeColor}
          strokeWidth="0.85"
          fill={lineColor}
          fillOpacity="0.22"
        />
      </svg>
      <span
        className="w-10 sm:w-12 h-px"
        style={{ backgroundColor: lineColor }}
      />
    </div>
  );
}

interface BotanicalCornerFlourishProps {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}

const CORNER_TRANSFORMS: Record<BotanicalCornerFlourishProps["position"], string> = {
  "top-left": "top-0 left-0",
  "top-right": "top-0 right-0 -scale-x-100",
  "bottom-left": "bottom-0 left-0 -scale-y-100",
  "bottom-right": "bottom-0 right-0 -scale-x-100 -scale-y-100",
};

export function BotanicalCornerFlourish({
  position,
  className = "",
}: BotanicalCornerFlourishProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute w-20 h-20 sm:w-28 sm:h-28 ${CORNER_TRANSFORMS[position]} ${className}`}
    >
      {/* Graceful arching stem */}
      <path
        d="M10 108 C14 70, 28 38, 62 18 C78 10, 96 9, 112 10"
        stroke="var(--sage-deep)"
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      {/* Secondary delicate tendril */}
      <path
        d="M22 72 C32 54, 48 44, 68 38"
        stroke="var(--sage-soft)"
        strokeWidth="0.85"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      {/* Botanical olive/eucalyptus leaves along stem */}
      <path
        d="M17 82 C9 76, 8 66, 15 62 C21 67, 22 75, 17 82 Z"
        stroke="var(--sage-deep)"
        strokeWidth="0.85"
        strokeOpacity="0.55"
        fill="var(--sage-soft)"
        fillOpacity="0.22"
      />
      <path
        d="M27 56 C18 49, 20 38, 28 36 C33 42, 33 50, 27 56 Z"
        stroke="var(--sage-deep)"
        strokeWidth="0.85"
        strokeOpacity="0.55"
        fill="var(--sage-soft)"
        fillOpacity="0.24"
      />
      <path
        d="M44 34 C38 25, 44 16, 52 17 C55 24, 51 31, 44 34 Z"
        stroke="var(--sage-deep)"
        strokeWidth="0.85"
        strokeOpacity="0.52"
        fill="var(--sage-soft)"
        fillOpacity="0.22"
      />
      <path
        d="M68 18 C67 10, 75 6, 82 10 C81 16, 74 20, 68 18 Z"
        stroke="var(--sage-deep)"
        strokeWidth="0.85"
        strokeOpacity="0.5"
        fill="var(--sage-soft)"
        fillOpacity="0.2"
      />
      {/* Inner foliage leaves */}
      <path
        d="M36 58 C43 52, 51 54, 52 60 C46 63, 40 62, 36 58 Z"
        stroke="var(--muted-olive)"
        strokeWidth="0.8"
        strokeOpacity="0.45"
        fill="var(--sage-pale)"
        fillOpacity="0.4"
      />
      <path
        d="M52 44 C59 38, 67 40, 68 46 C62 49, 56 48, 52 44 Z"
        stroke="var(--muted-olive)"
        strokeWidth="0.8"
        strokeOpacity="0.45"
        fill="var(--sage-pale)"
        fillOpacity="0.4"
      />
      {/* Tiny floral blossom dots */}
      <circle cx="94" cy="11" r="1.8" fill="var(--sage-deep)" fillOpacity="0.48" />
      <circle cx="74" cy="36" r="1.6" fill="var(--sage-deep)" fillOpacity="0.42" />
      <circle cx="14" cy="96" r="1.5" fill="var(--sage-deep)" fillOpacity="0.4" />
    </svg>
  );
}

interface OrganicSectionWaveProps {
  fillVar?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Ultra-subtle organic curved section transition so Sage Green & Warm Ivory
 * sections merge like hand-deckled botanical cotton stationery.
 */
export function OrganicSectionWave({
  fillVar = "var(--bg-surface)",
  flip = false,
  className = "",
}: OrganicSectionWaveProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className="block w-full h-[22px] sm:h-[32px] md:h-[40px]"
      >
        <path
          d="M0,28 C280,4 540,42 840,22 C1100,4 1300,32 1440,18 L1440,44 L0,44 Z"
          fill={fillVar}
        />
      </svg>
    </div>
  );
}

export function BotanicalLeafBranch({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M42 132 C38 96, 36 58, 44 12"
        stroke="var(--sage-deep)"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M39 102 C22 94, 15 80, 22 72 C32 76, 39 88, 39 102 Z"
        stroke="var(--sage-deep)"
        strokeWidth="0.95"
        strokeOpacity="0.45"
        fill="var(--sage-soft)"
        fillOpacity="0.22"
      />
      <path
        d="M40 84 C56 76, 65 62, 58 54 C48 58, 41 70, 40 84 Z"
        stroke="var(--sage-deep)"
        strokeWidth="0.95"
        strokeOpacity="0.45"
        fill="var(--sage-soft)"
        fillOpacity="0.22"
      />
      <path
        d="M39 62 C23 54, 17 40, 25 33 C34 38, 39 49, 39 62 Z"
        stroke="var(--sage-deep)"
        strokeWidth="0.95"
        strokeOpacity="0.45"
        fill="var(--sage-soft)"
        fillOpacity="0.22"
      />
      <path
        d="M41 42 C55 34, 62 22, 55 16 C46 20, 41 31, 41 42 Z"
        stroke="var(--sage-deep)"
        strokeWidth="0.95"
        strokeOpacity="0.45"
        fill="var(--sage-soft)"
        fillOpacity="0.22"
      />
      <path
        d="M44 12 C38 6, 44 2, 48 6 C50 10, 47 13, 44 12 Z"
        stroke="var(--sage-deep)"
        strokeWidth="0.9"
        strokeOpacity="0.5"
        fill="var(--sage-soft)"
        fillOpacity="0.3"
      />
    </svg>
  );
}
