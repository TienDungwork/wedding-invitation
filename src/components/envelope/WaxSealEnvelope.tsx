"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Music, VolumeX } from "lucide-react";
import { useCallback, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import { WaxSealEmblem } from "./WaxSealEmblem";

interface WaxSealEnvelopeProps {
  wedding: WeddingConfig;
  guestName: string | null;
  visible: boolean;
  onComplete: (withMusic: boolean) => void;
}

type EnvelopeStage = "sealed" | "opening" | "emerging" | "done";

export function WaxSealEnvelope({
  wedding,
  guestName,
  visible,
  onComplete,
}: WaxSealEnvelopeProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<EnvelopeStage>("sealed");
  const [audioOptIn, setAudioOptIn] = useState(wedding.features.musicEnabled);

  const handleOpen = useCallback(
    (playMusic: boolean) => {
      if (stage !== "sealed") return;

      if (prefersReduced) {
        setStage("done");
        onComplete(playMusic);
        return;
      }

      setStage("opening");
      window.setTimeout(() => {
        setStage("emerging");
      }, 460);
      window.setTimeout(() => {
        setStage("done");
        onComplete(playMusic);
      }, 1350);
    },
    [onComplete, prefersReduced, stage]
  );

  const handleSkip = useCallback(() => {
    setStage("done");
    onComplete(false);
  }, [onComplete]);

  const displayGuest = guestName || wedding.envelope.defaultGuestGreeting;
  const isOpened = stage === "opening" || stage === "emerging" || stage === "done";

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="envelope-threshold"
          role="dialog"
          aria-modal="true"
          aria-label="Mở phong bì thiệp mời cưới"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: prefersReduced ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 min-h-[100dvh] bg-[var(--bg-surface)] paper-grain flex flex-col items-center justify-between px-5 py-6 sm:py-10 overflow-y-auto"
        >
          {/* Top quiet editorial header + instant Skip */}
          <div className="w-full max-w-2xl flex items-center justify-between text-xs">
            <span className="font-medium tracking-[0.22em] uppercase text-[var(--accent-brass-text)]">
              {wedding.envelope.eyebrow}
            </span>
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2 -mr-2 text-xs font-medium tracking-[0.12em] uppercase text-[var(--ink-secondary)] hover:text-[var(--accent-wax)] transition-colors cursor-pointer"
            >
              <span>{wedding.envelope.skipCta}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Center Tactile Cotton Envelope Stage */}
          <div className="w-full max-w-[460px] my-auto py-4 flex flex-col items-center">
            {/* Recipient Addressing */}
            <motion.div
              animate={{ opacity: stage === "emerging" ? 0 : 1, y: stage === "emerging" ? -10 : 0 }}
              transition={{ duration: 0.4 }}
              className="text-center mb-7 sm:mb-9"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                {wedding.invitation.salutationPrefix}
              </p>
              <h1
                className="font-display font-normal text-[var(--ink-primary)] mt-1.5 leading-[1.22]"
                style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)" }}
              >
                {displayGuest}
              </h1>
              <p className="font-editorial italic text-sm text-[var(--ink-secondary)] mt-2 max-w-xs mx-auto leading-relaxed">
                {wedding.envelope.invitationLine}
              </p>
            </motion.div>

            {/* Physical Layered Envelope Artifact */}
            <div className="relative w-full aspect-[16/11] max-w-[440px] perspective-1200">
              {/* Back interior of envelope (Champagne lined) */}
              <div
                className="absolute inset-0 rounded-[4px] bg-[#E7DEC9] border border-[var(--border-hairline)] overflow-hidden"
                style={{ boxShadow: "var(--shadow-envelope)" }}
              >
                {/* Subtle geometric architectural liner lines */}
                <div
                  className="absolute inset-3 border border-[var(--accent-brass-foil)]/45 pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Inner Letterpress Invitation Card that glides upward when opened */}
              <motion.div
                initial={{ y: 12, scale: 0.94, opacity: 0.95 }}
                animate={
                  stage === "emerging"
                    ? { y: -118, scale: 1.03, opacity: 1 }
                    : stage === "opening"
                      ? { y: -22, scale: 0.97, opacity: 1 }
                      : { y: 12, scale: 0.94, opacity: 0.92 }
                }
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-4 top-3 bottom-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[2px] shadow-md flex flex-col items-center justify-center px-6 text-center z-10 pointer-events-none"
              >
                <div className="absolute inset-2 border border-[var(--accent-brass-foil)]/45" />
                <p className="text-[10px] tracking-[0.24em] uppercase text-[var(--accent-brass-text)]">
                  SAVE THE DATE
                </p>
                <p className="font-display text-2xl sm:text-3xl text-[var(--ink-primary)] mt-2 leading-[1.2]">
                  {wedding.couple.partnerA.shortName}{" "}
                  <span className="italic text-[var(--accent-brass-text)]">&amp;</span>{" "}
                  {wedding.couple.partnerB.shortName}
                </p>
                <div className="w-8 h-px bg-[var(--accent-brass-foil)] my-2.5" />
                <p className="font-editorial text-xs tracking-[0.18em] text-[var(--ink-secondary)] tabular-nums">
                  {wedding.couple.weddingDateDisplay}
                </p>
              </motion.div>

              {/* Left & Right Cotton Envelope Pocket Flaps */}
              <svg
                viewBox="0 0 440 302"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full z-20 pointer-events-none"
                aria-hidden="true"
              >
                {/* Left triangle fold */}
                <polygon
                  points="0,0 220,162 0,302"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-hairline)"
                  strokeWidth="1"
                />
                {/* Right triangle fold */}
                <polygon
                  points="440,0 220,162 440,302"
                  fill="#F7F2E8"
                  stroke="var(--border-hairline)"
                  strokeWidth="1"
                />
                {/* Bottom pocket */}
                <polygon
                  points="0,302 220,144 440,302"
                  fill="var(--bg-canvas)"
                  stroke="var(--border-hairline)"
                  strokeWidth="1"
                />
                {/* Subtle embossed diagonal shimmer line */}
                <line
                  x1="12"
                  y1="296"
                  x2="220"
                  y2="152"
                  stroke="var(--accent-brass-foil)"
                  strokeOpacity="0.32"
                  strokeWidth="0.9"
                />
                <line
                  x1="428"
                  y1="296"
                  x2="220"
                  y2="152"
                  stroke="var(--accent-brass-foil)"
                  strokeOpacity="0.32"
                  strokeWidth="0.9"
                />
              </svg>

              {/* Minimalist Postal Date Stamp on bottom-right pocket */}
              <div
                className="absolute bottom-3.5 right-4 z-20 border border-[var(--accent-brass-foil)]/65 px-2 py-1 text-[10px] tracking-[0.18em] text-[var(--accent-brass-text)] font-medium tabular-nums pointer-events-none bg-[var(--bg-canvas)]/75"
                aria-hidden="true"
              >
                {wedding.envelope.stampDate}
              </div>

              {/* Articulated Top Triangular Flap (rotates open in 3D) */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={
                  isOpened
                    ? { rotateX: 175, zIndex: 5 }
                    : { rotateX: 0, zIndex: 30 }
                }
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "top center" }}
                className="absolute inset-x-0 top-0 h-[59%] preserve-3d pointer-events-none"
              >
                <svg
                  viewBox="0 0 440 178"
                  preserveAspectRatio="none"
                  className="w-full h-full drop-shadow-[0_6px_12px_rgba(31,26,23,0.12)]"
                  aria-hidden="true"
                >
                  <polygon
                    points="0,0 440,0 220,174"
                    fill="var(--bg-elevated)"
                    stroke="var(--border-hairline)"
                    strokeWidth="1.2"
                  />
                  <polyline
                    points="18,6 220,162 422,6"
                    fill="none"
                    stroke="var(--accent-brass-foil)"
                    strokeWidth="1"
                    strokeOpacity="0.65"
                  />
                </svg>
              </motion.div>

              {/* Interactive Embossed Oxblood Wax Seal Button */}
              <motion.button
                type="button"
                onClick={() => handleOpen(audioOptIn)}
                disabled={isOpened}
                aria-label={`${wedding.envelope.openCta} — ${wedding.couple.partnerA.shortName} và ${wedding.couple.partnerB.shortName}`}
                initial={{ scale: 1, opacity: 1 }}
                animate={
                  isOpened
                    ? { scale: 1.18, opacity: 0, y: -14 }
                    : { scale: 1, opacity: 1, y: 0 }
                }
                whileHover={prefersReduced ? undefined : { scale: 1.06 }}
                whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 z-40 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-wax)] focus-visible:outline-offset-4"
              >
                <WaxSealEmblem
                  monogram={wedding.couple.monogram}
                  size={88}
                  cracked={isOpened}
                />
              </motion.button>
            </div>

            {/* Tactile Hint + Audio Consent Choice */}
            <motion.div
              animate={{ opacity: isOpened ? 0 : 1 }}
              transition={{ duration: 0.25 }}
              className="mt-8 flex flex-col items-center gap-4 w-full"
            >
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[var(--accent-brass-text)]">
                {wedding.envelope.sealLabel}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm">
                <button
                  type="button"
                  onClick={() => handleOpen(audioOptIn)}
                  className="w-full sm:w-auto min-h-[46px] px-8 rounded-[4px] bg-[var(--accent-wax)] hover:bg-[var(--accent-wax-hover)] text-[var(--ink-inverse)] text-sm font-medium tracking-[0.1em] uppercase transition-all cursor-pointer shadow-sm"
                >
                  {audioOptIn
                    ? wedding.envelope.openWithMusicCta
                    : wedding.envelope.openCta}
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
                      className="w-3.5 h-3.5 text-[var(--accent-wax)]"
                      strokeWidth={1.75}
                    />
                  ) : (
                    <VolumeX
                      className="w-3.5 h-3.5 text-[var(--ink-muted)]"
                      strokeWidth={1.75}
                    />
                  )}
                  <span>
                    {audioOptIn
                      ? `Bật nhạc nền nhẹ khi mở (${wedding.music.title})`
                      : "Mở thiệp ở chế độ yên lặng (có thể bật nhạc sau)"}
                  </span>
                </button>
              ) : null}
            </motion.div>
          </div>

          {/* Bottom Couple Monogram Sign-off */}
          <div className="text-center text-[11px] tracking-[0.2em] uppercase text-[var(--ink-muted)]">
            {wedding.couple.partnerA.shortName} · {wedding.couple.partnerB.shortName} ·{" "}
            <span className="tabular-nums">{wedding.couple.weddingDateDisplay}</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
