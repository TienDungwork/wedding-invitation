"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Music, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { WeddingConfig } from "@/config/schema";
import {
  BotanicalCornerFlourish,
  BotanicalLeafBranch,
  BotanicalSprigDivider,
} from "@/components/ui/BotanicalMotifs";
import { WaxSealEmblem } from "./WaxSealEmblem";

interface WaxSealEnvelopeProps {
  wedding: WeddingConfig;
  guestName: string | null;
  visible: boolean;
  /** Fires synchronously inside the click gesture so browsers allow immediate music playback. */
  onOpenGesture: (withMusic: boolean) => void;
  /** Fires once the envelope choreography finishes to reveal the invitation and start guided scroll. */
  onComplete: (options: { withAutoScroll: boolean }) => void;
}

type EnvelopeStage = "sealed" | "opening" | "emerging" | "done";

export function WaxSealEnvelope({
  wedding,
  guestName,
  visible,
  onOpenGesture,
  onComplete,
}: WaxSealEnvelopeProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<EnvelopeStage>("sealed");
  const [audioOptIn, setAudioOptIn] = useState(wedding.features.musicEnabled);
  const timersRef = useRef<number[]>([]);

  // Reset stage cleanly whenever envelope is replayed from footer
  useEffect(() => {
    if (visible) {
      setStage("sealed");
    }
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [visible]);

  const handleOpen = useCallback(
    (playMusic: boolean) => {
      if (stage !== "sealed") return;

      // Initiate audio synchronously inside click gesture before any setTimeout
      onOpenGesture(playMusic);

      if (prefersReduced) {
        setStage("done");
        onComplete({ withAutoScroll: false });
        return;
      }

      setStage("opening");
      const t1 = window.setTimeout(() => {
        setStage("emerging");
      }, 290);
      const t2 = window.setTimeout(() => {
        setStage("done");
        onComplete({ withAutoScroll: true });
      }, 980);
      timersRef.current = [t1, t2];
    },
    [onComplete, onOpenGesture, prefersReduced, stage]
  );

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
          initial={{ opacity: 1, scale: 1 }}
          exit={{
            opacity: 0,
            scale: prefersReduced ? 1 : 1.02,
            transition: {
              duration: prefersReduced ? 0.1 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          style={{ willChange: "transform, opacity" }}
          className="fixed inset-0 z-50 min-h-[100svh] min-h-[100dvh] bg-[var(--bg-canvas)] paper-grain flex flex-col items-center justify-between px-5 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))] overflow-y-auto overflow-x-hidden"
        >
          {/* Delicate Sage Green botanical background wash & corner illustrations */}
          <div
            className="pointer-events-none fixed inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 opacity-65"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, var(--warm-white) 0%, var(--warm-ivory) 46%, var(--sage-pale) 100%)",
              }}
            />
            <BotanicalCornerFlourish position="top-left" className="opacity-70" />
            <BotanicalCornerFlourish position="top-right" className="opacity-70" />
            <BotanicalCornerFlourish position="bottom-left" className="opacity-60" />
            <BotanicalCornerFlourish position="bottom-right" className="opacity-60" />

            {/* Subtle floating botanical sprigs (visible softly on mobile & desktop) */}
            <div className="absolute left-1 sm:left-[6%] top-[28%] sm:top-[34%] w-10 sm:w-16 opacity-30 sm:opacity-35 animate-botanical-float">
              <BotanicalLeafBranch />
            </div>
            <div className="absolute right-1 sm:right-[6%] top-[32%] sm:top-[38%] w-9 sm:w-14 opacity-25 sm:opacity-30 -scale-x-100 animate-botanical-float-slow">
              <BotanicalLeafBranch />
            </div>
          </div>

          {/* Top quiet editorial header */}
          <div className="relative z-10 w-full max-w-2xl flex items-center justify-center min-h-[44px] text-xs">
            <span className="font-medium tracking-[0.24em] uppercase text-[var(--muted-olive)]">
              {wedding.envelope.eyebrow}
            </span>
          </div>

          {/* Center Tactile Botanical Cotton Envelope Stage */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[360px] sm:max-w-[440px] my-auto py-2 sm:py-3 flex flex-col items-center"
          >
            {/* Recipient Addressing */}
            <motion.div
              animate={{
                opacity: stage === "emerging" ? 0 : 1,
                y: stage === "emerging" ? -10 : 0,
              }}
              transition={{ duration: 0.38 }}
              className="text-center mb-4 sm:mb-8"
            >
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
            </motion.div>

            {/* Physical Layered Sage Cotton Envelope Artifact */}
            <div className="relative w-full aspect-[16/11] max-w-[336px] sm:max-w-[420px] perspective-1200">
              {/* Back interior of envelope (Pale Sage lined) */}
              <div
                className="absolute inset-0 rounded-[4px] bg-[var(--sage-pale)] border border-[var(--border-hairline)] overflow-hidden"
                style={{ boxShadow: "var(--shadow-envelope)" }}
              >
                <div
                  className="absolute inset-3 border border-[var(--sage-deep)]/40 pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Inner Warm White Letterpress Invitation Card that glides upward in one fluid arc */}
              <motion.div
                initial={{ y: 10, scale: 0.94, opacity: 0.96 }}
                animate={
                  stage === "emerging" || stage === "done"
                    ? { y: -92, scale: 1.03, opacity: 1 }
                    : { y: 10, scale: 0.94, opacity: 0.96 }
                }
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                style={{ willChange: "transform, opacity" }}
                className="absolute inset-x-4 top-3 bottom-3 bg-[var(--warm-white)] border border-[var(--border-hairline)] rounded-[2px] shadow-md flex flex-col items-center justify-center px-5 text-center z-10 pointer-events-none"
              >
                <div className="absolute inset-2 border border-[var(--sage-soft)]/55" />
                <p className="text-[10px] tracking-[0.26em] uppercase text-[var(--muted-olive)]">
                  SAVE THE DATE
                </p>
                <p className="font-display text-2xl sm:text-3xl text-[var(--ink-primary)] mt-1.5 leading-[1.2]">
                  {wedding.couple.partnerA.shortName}{" "}
                  <span className="italic text-[var(--sage-deep)]">&amp;</span>{" "}
                  {wedding.couple.partnerB.shortName}
                </p>
                <BotanicalSprigDivider className="my-2 scale-75" />
                <p className="font-editorial text-xs tracking-[0.2em] text-[var(--ink-secondary)] tabular-nums">
                  {wedding.couple.weddingDateDisplay}
                </p>
              </motion.div>

              {/* Left, Right & Bottom Sage Cotton Envelope Pocket Flaps */}
              <svg
                viewBox="0 0 440 302"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full z-20 pointer-events-none"
                aria-hidden="true"
              >
                <polygon
                  points="0,0 220,162 0,302"
                  fill="var(--warm-white)"
                  stroke="var(--border-hairline)"
                  strokeWidth="1"
                />
                <polygon
                  points="440,0 220,162 440,302"
                  fill="var(--bg-surface-soft)"
                  stroke="var(--border-hairline)"
                  strokeWidth="1"
                />
                <polygon
                  points="0,302 220,144 440,302"
                  fill="var(--warm-ivory)"
                  stroke="var(--border-hairline)"
                  strokeWidth="1"
                />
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
              </svg>

              {/* Minimalist Botanical Date Stamp on bottom-right pocket */}
              <div
                className="absolute bottom-3 right-3.5 z-20 border border-[var(--sage-soft)]/80 px-2 py-0.5 text-[10px] tracking-[0.18em] text-[var(--muted-olive)] font-medium tabular-nums pointer-events-none bg-[var(--warm-white)]/85"
                aria-hidden="true"
              >
                {wedding.envelope.stampDate}
              </div>

              {/* Articulated Top Triangular Flap (pure GPU rotateX, flips z-index cleanly once edge-on) */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={isOpened ? { rotateX: 178 } : { rotateX: 0 }}
                transition={{
                  duration: 0.56,
                  delay: isOpened ? 0.06 : 0,
                  ease: [0.25, 1, 0.5, 1],
                }}
                style={{
                  transformOrigin: "top center",
                  willChange: "transform",
                  zIndex: stage === "emerging" || stage === "done" ? 5 : 30,
                }}
                className="absolute inset-x-0 top-0 h-[59%] preserve-3d pointer-events-none"
              >
                <svg
                  viewBox="0 0 440 178"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                  aria-hidden="true"
                >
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
              </motion.div>

              {/* Interactive Embossed Sage Green Botanical Wax Seal */}
              <motion.button
                type="button"
                onClick={() => handleOpen(audioOptIn)}
                disabled={isOpened}
                aria-label={`${wedding.envelope.openCta} — ${wedding.couple.partnerA.shortName} và ${wedding.couple.partnerB.shortName}`}
                initial={{ scale: 1, opacity: 1 }}
                animate={
                  isOpened
                    ? { scale: 0.88, opacity: 0, y: -6 }
                    : { scale: 1, opacity: 1, y: 0 }
                }
                whileHover={prefersReduced ? undefined : { scale: 1.05 }}
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                style={{ willChange: "transform, opacity" }}
                className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 z-40 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--dark-forest)] focus-visible:outline-offset-4"
              >
                <WaxSealEmblem
                  monogram={wedding.couple.monogram}
                  size={88}
                  cracked={isOpened}
                />
              </motion.button>
            </div>

            {/* Clear Primary CTA ("Mở Thiệp Mời") + Audio Consent Toggle */}
            <motion.div
              animate={{ opacity: isOpened ? 0 : 1 }}
              transition={{ duration: 0.24 }}
              className="mt-5 sm:mt-8 flex flex-col items-center gap-3 w-full"
            >
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--muted-olive)] text-center">
                {wedding.envelope.sealLabel}
              </p>

              <div className="flex items-center justify-center w-full max-w-xs">
                <button
                  type="button"
                  data-testid="open-invitation-cta"
                  onClick={() => handleOpen(audioOptIn)}
                  className="w-full sm:w-auto min-h-[48px] px-10 rounded-[4px] bg-[var(--dark-forest)] hover:bg-[var(--dark-forest-hover)] text-[var(--warm-white)] border border-[var(--sage-deep)]/40 text-xs sm:text-sm font-medium tracking-[0.16em] uppercase transition-all cursor-pointer shadow-[var(--shadow-card)] active:scale-[0.985]"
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
          </motion.div>

          {/* Bottom Couple Monogram Sign-off */}
          <div className="relative z-10 text-center text-[11px] tracking-[0.2em] uppercase text-[var(--soft-text)]">
            {wedding.couple.partnerA.shortName} · {wedding.couple.partnerB.shortName} ·{" "}
            <span className="tabular-nums">{wedding.couple.weddingDateDisplay}</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
