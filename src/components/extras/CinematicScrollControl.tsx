"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, X } from "lucide-react";
import type { AutoScrollStatus } from "@/hooks/useCinematicAutoScroll";
import { CINEMATIC_SECTION_LABELS } from "@/lib/utils/cinematic-scroll";

interface CinematicScrollControlProps {
  status: AutoScrollStatus;
  activeSectionId: string;
  activeIndex: number;
  totalSections: number;
  visible: boolean;
  onPause: () => void;
  onResume: () => void;
  onDisable: () => void;
}

/**
 * Whisper-light Sage Green floating control for continuous slow presentation scroll.
 * - Sleek low-profile pill on mobile (`h-10`) so content stays clean and unobstructed.
 * - Never overlaps with the bottom-right FloatingMusicPill (even at 360px).
 */
export function CinematicScrollControl({
  status,
  activeSectionId,
  activeIndex,
  totalSections,
  visible,
  onPause,
  onResume,
  onDisable,
}: CinematicScrollControlProps) {
  const prefersReduced = useReducedMotion();
  const shouldShow =
    visible && (status === "playing" || status === "paused_by_user");
  const sectionLabel = CINEMATIC_SECTION_LABELS[activeSectionId] ?? "Thiệp Cưới";

  return (
    <AnimatePresence>
      {shouldShow ? (
        <motion.div
          key={`cinematic-pill-${status}`}
          data-cinematic-control="true"
          data-testid="cinematic-scroll-control"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed left-3 sm:left-5 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40"
        >
          {status === "playing" ? (
            <div className="inline-flex items-center gap-1 h-10 sm:h-11 pl-2.5 sm:pl-3 pr-1 sm:pr-1.5 rounded-full bg-[var(--bg-elevated)]/90 backdrop-blur-md border border-[var(--border-hairline)] shadow-[var(--shadow-floating-pill)]">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[var(--sage-deep)] animate-pulse shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium text-[var(--ink-primary)] pl-0.5 pr-1 whitespace-nowrap">
                <span className="hidden sm:inline">{sectionLabel} · </span>
                <span className="tabular-nums text-[var(--muted-olive)]">
                  {String(activeIndex + 1).padStart(2, "0")}/
                  {String(totalSections).padStart(2, "0")}
                </span>
              </span>
              <button
                type="button"
                data-testid="cinematic-pause-btn"
                onClick={onPause}
                aria-label="Tạm dừng trình chiếu tự động"
                className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full bg-[var(--bg-surface)] hover:bg-[var(--sage-soft)]/50 text-[var(--dark-forest)] text-[11px] font-medium transition-colors cursor-pointer"
              >
                <Pause className="w-3 h-3" strokeWidth={2} />
                <span>Dừng</span>
              </button>
            </div>
          ) : (
            <div className="inline-flex items-center h-10 sm:h-11 p-1 rounded-full bg-[var(--bg-elevated)]/90 backdrop-blur-md border border-[var(--border-hairline)] shadow-[var(--shadow-floating-pill)]">
              <button
                type="button"
                data-testid="cinematic-resume-btn"
                onClick={onResume}
                className="inline-flex items-center gap-1.5 h-8 pl-2.5 pr-2.5 sm:pr-3 rounded-full bg-[var(--dark-forest)] hover:bg-[var(--dark-forest-hover)] text-[var(--warm-white)] text-[10.5px] sm:text-[11px] font-medium tracking-[0.02em] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3 h-3 translate-x-[0.5px] shrink-0" strokeWidth={2} />
                <span>Tiếp tục trình chiếu</span>
              </button>
              <button
                type="button"
                data-testid="cinematic-disable-btn"
                onClick={onDisable}
                aria-label="Tắt trình chiếu tự động"
                title="Tắt trình chiếu tự động"
                className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 ml-0.5 rounded-full text-[var(--soft-text)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
