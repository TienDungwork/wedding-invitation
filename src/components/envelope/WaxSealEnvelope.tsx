"use client";

import { Music, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { BotanicalCornerFlourish } from "@/components/ui/BotanicalMotifs";
import { WaxSealEmblem } from "./WaxSealEmblem";

interface WaxSealEnvelopeProps {
  wedding: WeddingConfig;
  guestName: string | null;
  visible: boolean;
  /** Fires synchronously inside the click gesture so browsers allow immediate music playback. */
  onOpenGesture: (withMusic: boolean) => void;
  /** Fires once the slow two-wing opening completes to unmount the overlay and begin guided scroll. */
  onComplete: (options: { withAutoScroll: boolean }) => void;
}

/**
 * Tactile Sage Cotton Envelope Cover with Slow GPU-Composited Gatefold Reveal.
 * - Preserves the classic folded cotton envelope centerpiece with date stamp and
 *   embossed Sage Green botanical wax seal.
 * - On tap, the envelope softly dissolves while two isolated GPU-composited Sage
 *   cotton wings glide slowly and majestically apart (`1650ms` pure CSS `translate3d`),
 *   unveiling the full-bleed Hero portrait beneath with zero stutter or 3D polygon jank.
 */
export function WaxSealEnvelope({
  wedding,
  guestName,
  visible,
  onOpenGesture,
  onComplete,
}: WaxSealEnvelopeProps) {
  const [opening, setOpening] = useState(false);
  const [audioOptIn, setAudioOptIn] = useState(wedding.features.musicEnabled);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (visible) {
      setOpening(false);
    }
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [visible]);

  const handleOpen = useCallback(
    (playMusic: boolean) => {
      if (opening) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Initiate audio synchronously inside click gesture
      onOpenGesture(playMusic);

      if (prefersReduced) {
        setOpening(true);
        onComplete({ withAutoScroll: false });
        return;
      }

      setOpening(true);
      // Matches slow CSS gatefold glide (180ms delay + 1650ms glide = 1830ms) + 50ms buffer
      timerRef.current = window.setTimeout(() => {
        onComplete({ withAutoScroll: true });
      }, 1880);
    },
    [onComplete, onOpenGesture, opening]
  );

  if (!visible) return null;

  const displayGuest = guestName || wedding.envelope.defaultGuestGreeting;

  const wingTransition =
    "transform 1650ms cubic-bezier(0.22, 1, 0.36, 1) 180ms";
  const contentTransition =
    "opacity 480ms cubic-bezier(0.22, 1, 0.36, 1), transform 520ms cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mở phong bì thiệp mời cưới"
      className="fixed inset-0 z-50 h-[100svh] h-[100dvh] w-full overflow-hidden select-none"
      style={{ pointerEvents: opening ? "none" : "auto" }}
    >
      {/* LEFT GATEFOLD WING — slow, silky GPU compositor layer */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, var(--sage-pale) 0%, var(--warm-ivory) 55%, var(--warm-white) 100%)",
          transform: opening
            ? "translate3d(-102%, 0, 0)"
            : "translate3d(0, 0, 0)",
          transition: wingTransition,
          willChange: "transform",
          backfaceVisibility: "hidden",
          contain: "layout style paint",
        }}
      >
        <BotanicalCornerFlourish position="top-left" className="opacity-65" />
        <BotanicalCornerFlourish position="bottom-left" className="opacity-55" />
        <div
          className="absolute inset-y-0 right-0 w-4 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(37,48,39,0.035) 100%)",
          }}
        />
      </div>

      {/* RIGHT GATEFOLD WING — slow, silky GPU compositor layer */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
        style={{
          background:
            "linear-gradient(225deg, var(--sage-pale) 0%, var(--warm-ivory) 55%, var(--warm-white) 100%)",
          transform: opening
            ? "translate3d(102%, 0, 0)"
            : "translate3d(0, 0, 0)",
          transition: wingTransition,
          willChange: "transform",
          backfaceVisibility: "hidden",
          contain: "layout style paint",
        }}
      >
        <BotanicalCornerFlourish position="top-right" className="opacity-65" />
        <BotanicalCornerFlourish position="bottom-right" className="opacity-55" />
        <div
          className="absolute inset-y-0 left-0 w-4 pointer-events-none"
          style={{
            background:
              "linear-gradient(270deg, transparent 0%, rgba(37,48,39,0.03) 100%)",
          }}
        />
      </div>

      {/* CENTER TACTILE COTTON ENVELOPE ARTIFACT & ADDRESSING */}
      <div
        className="relative z-10 h-full w-full flex flex-col items-center justify-between px-5 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
        style={{
          opacity: opening ? 0 : 1,
          transform: opening
            ? "translate3d(0, -10px, 0) scale(1.03)"
            : "translate3d(0, 0, 0) scale(1)",
          transition: contentTransition,
          willChange: "opacity, transform",
          backfaceVisibility: "hidden",
        }}
      >
        {/* Top quiet editorial header */}
        <div className="w-full max-w-2xl flex items-center justify-center min-h-[40px] text-xs">
          <span className="font-medium tracking-[0.24em] uppercase text-[var(--muted-olive)]">
            {wedding.envelope.eyebrow}
          </span>
        </div>

        {/* Center Envelope Stage */}
        <div className="w-full max-w-[360px] sm:max-w-[440px] my-auto py-2 flex flex-col items-center">
          {/* Recipient Addressing */}
          <div className="text-center mb-4 sm:mb-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--muted-olive)]">
              {wedding.invitation.salutationPrefix}
            </p>
            <h1
              className="font-display font-normal text-[var(--ink-primary)] mt-1 leading-[1.2] text-balance"
              style={{ fontSize: "clamp(1.6rem, 5vw, 2.45rem)" }}
            >
              {displayGuest}
            </h1>
            <p className="font-editorial italic text-[13px] sm:text-sm text-[var(--ink-secondary)] mt-1.5 max-w-[280px] sm:max-w-xs mx-auto leading-relaxed">
              {wedding.envelope.invitationLine}
            </p>
          </div>

          {/* Classic Folded Sage Cotton Envelope Centerpiece */}
          <div
            className="relative w-full aspect-[16/11] max-w-[336px] sm:max-w-[420px] rounded-[4px] bg-[var(--warm-white)] border border-[var(--border-hairline)] overflow-hidden"
            style={{ boxShadow: "var(--shadow-envelope)" }}
          >
            {/* Folded Cotton Envelope Pocket & Top Flap Geometry */}
            <svg
              viewBox="0 0 440 302"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {/* Left pocket */}
              <polygon
                points="0,0 220,162 0,302"
                fill="var(--warm-white)"
                stroke="var(--border-hairline)"
                strokeWidth="1"
              />
              {/* Right pocket */}
              <polygon
                points="440,0 220,162 440,302"
                fill="var(--bg-surface-soft)"
                stroke="var(--border-hairline)"
                strokeWidth="1"
              />
              {/* Bottom pocket */}
              <polygon
                points="0,302 220,144 440,302"
                fill="var(--warm-ivory)"
                stroke="var(--border-hairline)"
                strokeWidth="1"
              />
              {/* Delicate bottom inner fold lines */}
              <line
                x1="14"
                y1="296"
                x2="220"
                y2="152"
                stroke="var(--sage-soft)"
                strokeOpacity="0.5"
                strokeWidth="0.9"
              />
              <line
                x1="426"
                y1="296"
                x2="220"
                y2="152"
                stroke="var(--sage-soft)"
                strokeOpacity="0.5"
                strokeWidth="0.9"
              />
              {/* Top triangular flap */}
              <polygon
                points="0,0 440,0 220,174"
                fill="var(--warm-white)"
                stroke="var(--border-hairline)"
                strokeWidth="1.2"
              />
              <polyline
                points="20,7 220,162 420,7"
                fill="none"
                stroke="var(--sage-soft)"
                strokeWidth="1"
                strokeOpacity="0.7"
              />
            </svg>

            {/* Minimalist Botanical Date Stamp on bottom-right pocket */}
            <div
              className="absolute bottom-3 right-3.5 z-10 border border-[var(--sage-soft)]/80 px-2 py-0.5 text-[10px] tracking-[0.18em] text-[var(--muted-olive)] font-medium tabular-nums pointer-events-none bg-[var(--warm-white)]/85"
              aria-hidden="true"
            >
              {wedding.envelope.stampDate}
            </div>

            {/* Embossed Sage Green Botanical Wax Seal centered on envelope */}
            <button
              type="button"
              onClick={() => handleOpen(audioOptIn)}
              disabled={opening}
              aria-label={`${wedding.envelope.openCta} — ${wedding.couple.partnerA.shortName} và ${wedding.couple.partnerB.shortName}`}
              className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 z-20 rounded-full cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--dark-forest)] focus-visible:outline-offset-4"
            >
              <WaxSealEmblem
                monogram={wedding.couple.monogram}
                size={88}
                cracked={opening}
              />
            </button>
          </div>

          {/* Primary CTA ("Mở Thiệp Mời") + Audio Consent */}
          <div className="mt-5 sm:mt-8 flex flex-col items-center gap-3 w-full">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--muted-olive)] text-center">
              {wedding.envelope.sealLabel}
            </p>

            <div className="flex items-center justify-center w-full max-w-xs">
              <button
                type="button"
                data-testid="open-invitation-cta"
                onClick={() => handleOpen(audioOptIn)}
                className="w-full sm:w-auto min-h-[48px] px-10 rounded-[4px] bg-[var(--dark-forest)] hover:bg-[var(--dark-forest-hover)] text-[var(--warm-white)] border border-[var(--sage-deep)]/40 text-xs sm:text-sm font-medium tracking-[0.16em] uppercase transition-colors cursor-pointer shadow-[var(--shadow-card)] active:scale-[0.985]"
              >
                {wedding.envelope.openCta}
              </button>
            </div>

            {wedding.features.musicEnabled ? (
              <button
                type="button"
                role="switch"
                aria-checked={audioOptIn}
                onClick={() => setAudioOptIn((v) => !v)}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
              >
                {audioOptIn ? (
                  <Music
                    className="w-3.5 h-3.5 text-[var(--dark-forest)] shrink-0"
                    strokeWidth={1.75}
                  />
                ) : (
                  <VolumeX
                    className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0"
                    strokeWidth={1.75}
                  />
                )}
                <span>
                  {audioOptIn
                    ? `Bật nhạc lễ đường nhẹ khi mở (${wedding.music.title})`
                    : "Mở thiệp ở chế độ yên lặng (có thể bật nhạc sau)"}
                </span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Bottom Couple Monogram Sign-off */}
        <div className="text-center text-[11px] tracking-[0.2em] uppercase text-[var(--soft-text)]">
          {wedding.couple.partnerA.shortName} · {wedding.couple.partnerB.shortName} ·{" "}
          <span className="tabular-nums">{wedding.couple.weddingDateDisplay}</span>
        </div>
      </div>
    </div>
  );
}
