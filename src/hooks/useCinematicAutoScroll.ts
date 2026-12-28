"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  computeAdaptiveTargetSpeed,
  computeContinuousVelocity,
  lerpVelocity,
} from "@/lib/utils/cinematic-scroll";

export type AutoScrollStatus =
  | "idle"
  | "playing"
  | "paused_by_user"
  | "disabled"
  | "completed";

interface UseCinematicAutoScrollOptions {
  sectionIds: string[];
  slug: string;
  /** True while overlays/modals/envelope are active so scrolling stays cleanly suspended. */
  suspended: boolean;
}

export interface CinematicAutoScrollController {
  status: AutoScrollStatus;
  activeSectionId: string;
  activeIndex: number;
  totalSections: number;
  start: () => void;
  pause: () => void;
  resume: () => void;
  disable: () => void;
  restart: () => void;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  return Boolean(
    target.closest("input, textarea, select, [contenteditable='true']")
  );
}

function isCinematicControlTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest("[data-cinematic-control='true']"));
}

/**
 * Continuous, slow, silky-smooth cinematic auto-scroll engine.
 * - Drifts gently downward at a calm reading pace (~36px/s mobile, ~48px/s desktop)
 *   with smooth ease-in startup and ease-out finish (never steps/jumps like slides).
 * - Uses sub-pixel float accumulation inside a single requestAnimationFrame loop so
 *   slow motion stays buttery smooth on 60Hz, 90Hz, and 120Hz displays.
 * - Immediately stops on any manual touch, wheel, keyboard, scrollbar drag, or form focus.
 * - Resumes smoothly from the guest's exact current scroll position.
 */
export function useCinematicAutoScroll({
  sectionIds,
  slug,
  suspended,
}: UseCinematicAutoScrollOptions): CinematicAutoScrollController {
  const [status, setStatus] = useState<AutoScrollStatus>("idle");
  const [activeSectionId, setActiveSectionId] = useState<string>(
    sectionIds[0] ?? "hero"
  );

  const statusRef = useRef<AutoScrollStatus>("idle");
  const rafRef = useRef<number | null>(null);
  const startDelayRef = useRef<number | null>(null);
  const virtualYRef = useRef<number>(0);
  const currentVelocityRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);
  const driftStartTimeRef = useRef<number>(0);
  const sectionIdsRef = useRef<string[]>(sectionIds);
  sectionIdsRef.current = sectionIds;

  const setStatusSynced = useCallback((next: AutoScrollStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const clearScheduledMotion = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (startDelayRef.current !== null) {
      window.clearTimeout(startDelayRef.current);
      startDelayRef.current = null;
    }
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("cinematic-scrolling");
    }
  }, []);

  const beginContinuousDrift = useCallback(
    (initialDelayMs: number) => {
      clearScheduledMotion();

      const launchLoop = () => {
        if (statusRef.current !== "playing") return;
        if (isEditableElement(document.activeElement)) {
          setStatusSynced("paused_by_user");
          return;
        }

        document.documentElement.classList.add("cinematic-scrolling");
        virtualYRef.current = window.scrollY;
        currentVelocityRef.current = 0;
        const now0 = performance.now();
        lastFrameTimeRef.current = now0;
        driftStartTimeRef.current = now0;

        // Probe which section occupies the focal reading line (~38% down the viewport)
        const getFocalSectionContext = (): {
          sectionId: string;
          sectionProgress: number;
        } => {
          const focalY = window.innerHeight * 0.38;
          for (const id of sectionIdsRef.current) {
            const el = document.getElementById(id);
            if (!el) continue;
            const rect = el.getBoundingClientRect();
            if (rect.top <= focalY && rect.bottom >= focalY) {
              const progress =
                rect.height > 0 ? (focalY - rect.top) / rect.height : 0.5;
              return { sectionId: id, sectionProgress: progress };
            }
          }
          // Between sections / footer whitespace -> brisk smooth transition
          return { sectionId: "transition", sectionProgress: 0.5 };
        };

        const tick = (now: number) => {
          if (statusRef.current !== "playing") {
            clearScheduledMotion();
            return;
          }
          if (isEditableElement(document.activeElement)) {
            clearScheduledMotion();
            setStatusSynced("paused_by_user");
            return;
          }

          // Clamp dt so background throttling never causes a sudden leap
          const dtSec = Math.min(0.05, Math.max(0, (now - lastFrameTimeRef.current) / 1000));
          lastFrameTimeRef.current = now;

          const maxScrollY = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          );
          const remainingPx = maxScrollY - virtualYRef.current;

          if (remainingPx <= 1) {
            clearScheduledMotion();
            setStatusSynced("completed");
            return;
          }

          const { sectionId, sectionProgress } = getFocalSectionContext();
          const adaptiveTarget =
            sectionId === "transition"
              ? computeAdaptiveTargetSpeed({
                  viewportWidth: window.innerWidth,
                  sectionId: "hero",
                  sectionProgress: 0.5,
                })
              : computeAdaptiveTargetSpeed({
                  viewportWidth: window.innerWidth,
                  sectionId,
                  sectionProgress,
                });

          const desiredVelocity = computeContinuousVelocity({
            elapsedMs: now - driftStartTimeRef.current,
            baseSpeedPxPerSec: adaptiveTarget,
            remainingPx,
            rampUpMs: 1100,
            slowdownZonePx: 320,
          });

          currentVelocityRef.current = lerpVelocity(
            currentVelocityRef.current,
            desiredVelocity,
            dtSec,
            3.5
          );

          virtualYRef.current = Math.min(
            maxScrollY,
            virtualYRef.current + currentVelocityRef.current * dtSec
          );
          window.scrollTo(0, virtualYRef.current);

          rafRef.current = window.requestAnimationFrame(tick);
        };

        rafRef.current = window.requestAnimationFrame(tick);
      };

      if (initialDelayMs > 0) {
        virtualYRef.current = window.scrollY;
        startDelayRef.current = window.setTimeout(launchLoop, initialDelayMs);
      } else {
        launchLoop();
      }
    },
    [clearScheduledMotion, setStatusSynced]
  );

  const interruptByUser = useCallback(() => {
    if (statusRef.current !== "playing") return;
    clearScheduledMotion();
    setStatusSynced("paused_by_user");
  }, [clearScheduledMotion, setStatusSynced]);

  const start = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    try {
      if (window.sessionStorage.getItem(`wedding_autoscroll_${slug}`) === "off") {
        setStatusSynced("disabled");
        return;
      }
    } catch {
      // ignore
    }

    setStatusSynced("playing");
    // Brief calm breath on the Hero cover, then adaptive continuous drift
    beginContinuousDrift(900);
  }, [beginContinuousDrift, setStatusSynced, slug]);

  const pause = useCallback(() => {
    clearScheduledMotion();
    setStatusSynced("paused_by_user");
  }, [clearScheduledMotion, setStatusSynced]);

  const resume = useCallback(() => {
    if (typeof window === "undefined") return;
    try {
      window.sessionStorage.removeItem(`wedding_autoscroll_${slug}`);
    } catch {
      // ignore
    }

    const maxScrollY = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    if (window.scrollY >= maxScrollY - 40) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    setStatusSynced("playing");
    beginContinuousDrift(120);
  }, [beginContinuousDrift, setStatusSynced, slug]);

  const restart = useCallback(() => {
    if (typeof window === "undefined") return;
    try {
      window.sessionStorage.removeItem(`wedding_autoscroll_${slug}`);
    } catch {
      // ignore
    }
    clearScheduledMotion();
    window.scrollTo({ top: 0, behavior: "instant" });
    setStatusSynced("playing");
    beginContinuousDrift(600);
  }, [beginContinuousDrift, clearScheduledMotion, setStatusSynced, slug]);

  const disable = useCallback(() => {
    clearScheduledMotion();
    setStatusSynced("disabled");
    try {
      window.sessionStorage.setItem(`wedding_autoscroll_${slug}`, "off");
    } catch {
      // ignore
    }
  }, [clearScheduledMotion, setStatusSynced, slug]);

  // Suspend cleanly whenever a modal, lightbox, or envelope overlay is open
  useEffect(() => {
    if (suspended && statusRef.current === "playing") {
      clearScheduledMotion();
      setStatusSynced("paused_by_user");
    }
  }, [clearScheduledMotion, setStatusSynced, suspended]);

  // Observe active section via IntersectionObserver for quiet nav & pill indicator
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (
              !bestEntry ||
              entry.intersectionRatio > bestEntry.intersectionRatio
            ) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry?.target.id) {
          setActiveSectionId(bestEntry.target.id);
        }
      },
      {
        rootMargin: "-18% 0px -48% 0px",
        threshold: [0.05, 0.2, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  // Immediate manual-override listeners while playing (zero scroll-fighting guarantee)
  useEffect(() => {
    if (status !== "playing") return;

    const onWheel = () => interruptByUser();
    const onTouchStart = (e: TouchEvent) => {
      if (isCinematicControlTarget(e.target)) return;
      interruptByUser();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (isCinematicControlTarget(e.target)) return;
      interruptByUser();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const scrollKeys = [
        "ArrowDown",
        "ArrowUp",
        "PageDown",
        "PageUp",
        "Space",
        " ",
        "Home",
        "End",
      ];
      if (scrollKeys.includes(e.key) || isEditableElement(e.target)) {
        interruptByUser();
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      if (isEditableElement(e.target)) {
        interruptByUser();
      }
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - virtualYRef.current) > 26) {
        interruptByUser();
      }
    };
    const onVisibility = () => {
      if (document.hidden) {
        interruptByUser();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [interruptByUser, status]);

  useEffect(() => {
    return () => {
      clearScheduledMotion();
    };
  }, [clearScheduledMotion]);

  const activeIndex = Math.max(0, sectionIds.indexOf(activeSectionId));

  return {
    status,
    activeSectionId,
    activeIndex,
    totalSections: sectionIds.length,
    start,
    pause,
    resume,
    disable,
    restart,
  };
}
