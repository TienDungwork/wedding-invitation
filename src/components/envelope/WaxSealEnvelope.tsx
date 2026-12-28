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
  /** Fires once the gatefold opening completes to unmount the overlay and begin guided scroll. */
  onComplete: (options: { withAutoScroll: boolean }) => void;
}

/**
 * Ultra-smooth GPU-composited Gatefold Botanical Wedding Cover.
 * - Uses pure native CSS `transform: translate3d(...)` transitions (never JS rAF)
 *   on two isolated GPU layers (`contain: layout style paint`, `backface-visibility: hidden`)
 *   so the two Sage cotton wings glide apart at locked 60/120fps on mobile — completely
 *   immune to main-thread work from YouTube player initialization.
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
      // Matches pure CSS transition (80ms delay + 920ms glide = 1000ms) with 40ms safety buffer
      timerRef.current = window.setTimeout(() => {
        onComplete({ withAutoScroll: true });
      }, 1040);
    },
    [onComplete, onOpenGesture, opening]
  );

  if (!visible) return null;

  const displayGuest = guestName || wedding.envelope.defaultGuestGreeting;

  const wingTransition =
    "transform 920ms cubic-bezier(0.22, 1, 0.36, 1) 80ms";
  const contentTransition =
    "opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mở phong bì thiệp mời cưới"
      className="fixed inset-0 z-50 h-[100svh] h-[100dvh] w-full overflow-hidden select-none"
      style={{ pointerEvents: opening ? "none" : "auto" }}
    >
      {/* LEFT GATEFOLD WING — pure GPU compositor layer */}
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
        <div className="absolute top-3.5 sm:top-6 bottom-3.5 sm:bottom-6 left-3.5 sm:left-6 right-0 border-y border-l border-[var(--sage-soft)]/55 pointer-events-none" />
        <div
          className="absolute inset-y-0 right-0 w-5 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(37,48,39,0.055) 100%)",
          }}
        />
        <div className="absolute inset-y-0 right-0 w-px bg-[var(--sage-soft)]/60" />
      </div>

      {/* RIGHT GATEFOLD WING — pure GPU compositor layer */}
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
        <div className="absolute top-3.5 sm:top-6 bottom-3.5 sm:bottom-6 right-3.5 sm:right-6 left-0 border-y border-r border-[var(--sage-soft)]/55 pointer-events-none" />
        <div
          className="absolute inset-y-0 left-0 w-5 pointer-events-none"
          style={{
            background:
              "linear-gradient(270deg, transparent 0%, rgba(37,48,39,0.045) 100%)",
          }}
        />
      </div>

      {/* CENTER EDITORIAL CONTENT & WAX SEAL — fast GPU opacity/scale dissolve before doors glide */}
      <div
        className="relative z-10 h-full w-full flex flex-col items-center justify-between px-6 pt-[calc(1.5rem+env(safe-area-inset-top))] pb-[calc(1.6rem+env(safe-area-inset-bottom))]"
        style={{
          opacity: opening ? 0 : 1,
          transform: opening
            ? "translate3d(0, 0, 0) scale(0.96)"
            : "translate3d(0, 0, 0) scale(1)",
          transition: contentTransition,
          willChange: "opacity, transform",
          backfaceVisibility: "hidden",
        }}
      >
        {/* Top quiet eyebrow */}
        <div className="w-full max-w-2xl flex items-center justify-center min-h-[40px] text-xs">
          <span className="font-medium tracking-[0.26em] uppercase text-[var(--muted-olive)]">
            {wedding.envelope.eyebrow}
          </span>
        </div>

        {/* Middle Guest Addressing + Central Embossed Wax Seal + CTA */}
        <div className="my-auto w-full max-w-[360px] sm:max-w-[420px] flex flex-col items-center text-center">
          {/* Recipient Addressing */}
          <div className="mb-7 sm:mb-9">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--muted-olive)]">
              {wedding.invitation.salutationPrefix}
            </p>
            <h1
              className="font-display font-normal text-[var(--ink-primary)] mt-1.5 leading-[1.2] text-balance"
              style={{ fontSize: "clamp(1.75rem, 6vw, 2.65rem)" }}
            >
              {displayGuest}
            </h1>
            <p className="font-editorial italic text-[13.5px] sm:text-[15px] text-[var(--ink-secondary)] mt-2 max-w-[290px] sm:max-w-xs mx-auto leading-relaxed">
              {wedding.envelope.invitationLine}
            </p>
          </div>

          {/* Center Interactive Wax Seal */}
          <div className="relative flex items-center justify-center my-2 sm:my-3">
            <span
              aria-hidden="true"
              className="absolute w-[118px] h-[118px] rounded-full border border-[var(--sage-deep)]/40 pointer-events-none"
            />
            <span
              aria-hidden="true"
              className="absolute w-[138px] h-[138px] rounded-full border border-[var(--sage-soft)]/35 pointer-events-none"
            />

            <button
              type="button"
              onClick={() => handleOpen(audioOptIn)}
              disabled={opening}
              aria-label={`${wedding.envelope.openCta} — ${wedding.couple.partnerA.shortName} và ${wedding.couple.partnerB.shortName}`}
              className="relative z-20 rounded-full cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--dark-forest)] focus-visible:outline-offset-4"
            >
              <WaxSealEmblem
                monogram={wedding.couple.monogram}
                size={104}
                cracked={opening}
              />
            </button>
          </div>

          {/* Primary CTA ("Mở Thiệp Mời") + Audio Consent */}
          <div className="mt-7 sm:mt-9 flex flex-col items-center gap-3 w-full">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--muted-olive)] text-center">
              {wedding.envelope.sealLabel}
            </p>

            <div className="flex items-center justify-center w-full max-w-[260px]">
              <button
                type="button"
                data-testid="open-invitation-cta"
                onClick={() => handleOpen(audioOptIn)}
                className="w-full min-h-[48px] px-9 rounded-full bg-[var(--dark-forest)] hover:bg-[var(--dark-forest-hover)] text-[var(--warm-white)] border border-[var(--sage-deep)]/40 text-xs sm:text-[13px] font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer shadow-[var(--shadow-card)] active:scale-[0.98]"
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

        {/* Bottom Couple Monogram & Date Sign-off */}
        <div className="text-center text-[11px] tracking-[0.22em] uppercase text-[var(--soft-text)]">
          {wedding.couple.partnerA.shortName} · {wedding.couple.partnerB.shortName} ·{" "}
          <span className="tabular-nums">{wedding.couple.weddingDateDisplay}</span>
        </div>
      </div>
    </div>
  );
}
