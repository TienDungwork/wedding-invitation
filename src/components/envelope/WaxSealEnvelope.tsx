"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Music, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import {
  BotanicalCornerFlourish,
  BotanicalLeafBranch,
} from "@/components/ui/BotanicalMotifs";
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
 * Luxury Gatefold Botanical Wedding Invitation Cover.
 * - Two cotton-paper Sage Green folio wings meet seamlessly at the center,
 *   sealed together by an embossed botanical wax seal.
 * - On tap ("Mở Thiệp Mời" or wax seal), the seal softly releases with a delicate
 *   halo ripple and both folio wings glide smoothly apart on pure GPU layers
 *   (`translate3d`), directly unveiling the live full-bleed Hero portrait beneath —
 *   zero 3D polygon jank, zero z-index pop, zero mid-flight stall.
 */
export function WaxSealEnvelope({
  wedding,
  guestName,
  visible,
  onOpenGesture,
  onComplete,
}: WaxSealEnvelopeProps) {
  const prefersReduced = useReducedMotion();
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

      // Initiate audio synchronously inside click gesture before any timer
      onOpenGesture(playMusic);

      if (prefersReduced) {
        setOpening(true);
        onComplete({ withAutoScroll: false });
        return;
      }

      setOpening(true);
      // Unmount right as the two gatefold wings finish parting (1080ms)
      timerRef.current = window.setTimeout(() => {
        onComplete({ withAutoScroll: true });
      }, 1080);
    },
    [onComplete, onOpenGesture, opening, prefersReduced]
  );

  const displayGuest = guestName || wedding.envelope.defaultGuestGreeting;
  const doorEase = [0.76, 0, 0.24, 1] as const;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="envelope-threshold"
          role="dialog"
          aria-modal="true"
          aria-label="Mở phong bì thiệp mời cưới"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: prefersReduced ? 0.1 : 0.22 },
          }}
          className="fixed inset-0 z-50 h-[100svh] h-[100dvh] w-full overflow-hidden select-none"
        >
          {/* LEFT GATEFOLD WING — glides smoothly left on pure GPU transform */}
          <motion.div
            initial={{ x: "0%" }}
            animate={opening ? { x: "-104%" } : { x: "0%" }}
            transition={{
              duration: prefersReduced ? 0.15 : 0.96,
              delay: opening && !prefersReduced ? 0.12 : 0,
              ease: doorEase,
            }}
            style={{ willChange: "transform" }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[var(--bg-canvas)] paper-grain overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 opacity-75"
              style={{
                background:
                  "radial-gradient(circle at 100% 48%, var(--warm-white) 0%, var(--warm-ivory) 52%, var(--sage-pale) 100%)",
              }}
            />
            <BotanicalCornerFlourish position="top-left" className="opacity-70" />
            <BotanicalCornerFlourish position="bottom-left" className="opacity-60" />
            <div className="absolute left-2 sm:left-[12%] top-[32%] w-10 sm:w-16 opacity-30 animate-botanical-float">
              <BotanicalLeafBranch />
            </div>
            {/* Fine recessed folio frame border on left wing */}
            <div className="absolute top-3.5 sm:top-6 bottom-3.5 sm:bottom-6 left-3.5 sm:left-6 right-0 border-y border-l border-[var(--sage-soft)]/55 pointer-events-none" />
            {/* Subtle tactile paper seam shadow along center fold */}
            <div
              className="absolute inset-y-0 right-0 w-6 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(37,48,39,0.06) 100%)",
              }}
            />
            <div className="absolute inset-y-0 right-0 w-px bg-[var(--sage-soft)]/60" />
          </motion.div>

          {/* RIGHT GATEFOLD WING — glides smoothly right on pure GPU transform */}
          <motion.div
            initial={{ x: "0%" }}
            animate={opening ? { x: "104%" } : { x: "0%" }}
            transition={{
              duration: prefersReduced ? 0.15 : 0.96,
              delay: opening && !prefersReduced ? 0.12 : 0,
              ease: doorEase,
            }}
            style={{ willChange: "transform" }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[var(--bg-canvas)] paper-grain overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 opacity-75"
              style={{
                background:
                  "radial-gradient(circle at 0% 48%, var(--warm-white) 0%, var(--warm-ivory) 52%, var(--sage-pale) 100%)",
              }}
            />
            <BotanicalCornerFlourish position="top-right" className="opacity-70" />
            <BotanicalCornerFlourish position="bottom-right" className="opacity-60" />
            <div className="absolute right-2 sm:right-[12%] top-[36%] w-9 sm:w-14 opacity-25 -scale-x-100 animate-botanical-float-slow">
              <BotanicalLeafBranch />
            </div>
            {/* Fine recessed folio frame border on right wing */}
            <div className="absolute top-3.5 sm:top-6 bottom-3.5 sm:bottom-6 right-3.5 sm:right-6 left-0 border-y border-r border-[var(--sage-soft)]/55 pointer-events-none" />
            {/* Subtle tactile paper seam highlight along center fold */}
            <div
              className="absolute inset-y-0 left-0 w-6 pointer-events-none"
              style={{
                background:
                  "linear-gradient(270deg, transparent 0%, rgba(37,48,39,0.045) 100%)",
              }}
            />
          </motion.div>

          {/* CENTER EDITORIAL CONTENT & WAX SEAL (fades smoothly as the folio wings part) */}
          <div className="relative z-10 h-full w-full flex flex-col items-center justify-between px-6 pt-[calc(1.5rem+env(safe-area-inset-top))] pb-[calc(1.6rem+env(safe-area-inset-bottom))]">
            {/* Top quiet eyebrow */}
            <motion.div
              animate={{ opacity: opening ? 0 : 1, y: opening ? -10 : 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl flex items-center justify-center min-h-[40px] text-xs"
            >
              <span className="font-medium tracking-[0.26em] uppercase text-[var(--muted-olive)]">
                {wedding.envelope.eyebrow}
              </span>
            </motion.div>

            {/* Middle Guest Addressing + Central Embossed Wax Seal + CTA */}
            <div className="my-auto w-full max-w-[360px] sm:max-w-[420px] flex flex-col items-center text-center">
              {/* Recipient Addressing */}
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                animate={
                  opening
                    ? { opacity: 0, y: -14 }
                    : { opacity: 1, y: 0 }
                }
                transition={{ duration: opening ? 0.28 : 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="mb-7 sm:mb-9"
              >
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
              </motion.div>

              {/* Center Interactive Wax Seal with Luminous Botanical Halo Ripple */}
              <div className="relative flex items-center justify-center my-2 sm:my-3">
                {/* Soft breathing outer ring when sealed; expands smoothly on tap */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 1, opacity: 0.35 }}
                  animate={
                    opening
                      ? { scale: 2.1, opacity: 0 }
                      : { scale: [1, 1.12, 1], opacity: [0.35, 0.14, 0.35] }
                  }
                  transition={
                    opening
                      ? { duration: 0.52, ease: [0.16, 1, 0.3, 1] }
                      : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                  }
                  style={{ willChange: "transform, opacity" }}
                  className="absolute w-[116px] h-[116px] rounded-full border border-[var(--sage-deep)]/55 pointer-events-none"
                />

                {/* Second subtle fine ring */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 1, opacity: 0.22 }}
                  animate={
                    opening
                      ? { scale: 2.6, opacity: 0 }
                      : { scale: 1, opacity: 0.22 }
                  }
                  transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                  style={{ willChange: "transform, opacity" }}
                  className="absolute w-[138px] h-[138px] rounded-full border border-[var(--sage-soft)]/50 pointer-events-none"
                />

                <motion.button
                  type="button"
                  onClick={() => handleOpen(audioOptIn)}
                  disabled={opening}
                  aria-label={`${wedding.envelope.openCta} — ${wedding.couple.partnerA.shortName} và ${wedding.couple.partnerB.shortName}`}
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={
                    opening
                      ? { scale: 0.78, opacity: 0 }
                      : { scale: 1, opacity: 1 }
                  }
                  whileHover={prefersReduced || opening ? undefined : { scale: 1.05 }}
                  whileTap={prefersReduced || opening ? undefined : { scale: 0.94 }}
                  transition={{
                    duration: opening ? 0.32 : 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ willChange: "transform, opacity" }}
                  className="relative z-20 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--dark-forest)] focus-visible:outline-offset-4"
                >
                  <WaxSealEmblem
                    monogram={wedding.couple.monogram}
                    size={104}
                    cracked={opening}
                  />
                </motion.button>
              </div>

              {/* Primary CTA ("Mở Thiệp Mời") + Audio Consent */}
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                animate={
                  opening
                    ? { opacity: 0, y: 12 }
                    : { opacity: 1, y: 0 }
                }
                transition={{ duration: opening ? 0.24 : 0.65, delay: opening ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 sm:mt-9 flex flex-col items-center gap-3 w-full"
              >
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
              </motion.div>
            </div>

            {/* Bottom Couple Monogram & Date Sign-off */}
            <motion.div
              animate={{ opacity: opening ? 0 : 1, y: opening ? 10 : 0 }}
              transition={{ duration: 0.26 }}
              className="text-center text-[11px] tracking-[0.22em] uppercase text-[var(--soft-text)]"
            >
              {wedding.couple.partnerA.shortName} · {wedding.couple.partnerB.shortName} ·{" "}
              <span className="tabular-nums">{wedding.couple.weddingDateDisplay}</span>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
