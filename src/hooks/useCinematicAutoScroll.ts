"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  computeGlideDurationMs,
  easeInOutCubic,
  getSectionDwellMs,
  resolveNextSectionIndex,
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
  /** Fixed top navbar offset in pixels. */
  headerOffsetPx?: number;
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
  return Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
}

function isCinematicControlTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest("[data-cinematic-control='true']"));
}

/**
 * State-controlled Automatic Cinematic Scroll engine.
 * - Uses a single requestAnimationFrame loop (zero competing timers/loops).
 * - Temporarily disables CSS scroll-behavior during rAF glide to avoid jitter.
 * - Immediately yields to any manual user scroll, touch, wheel, keyboard, or form focus.
 * - Tracks visible section via IntersectionObserver.
 * - Respects prefers-reduced-motion cleanly.
 */
export function useCinematicAutoScroll({
  sectionIds,
  slug,
  suspended,
  headerOffsetPx = 64,
}: UseCinematicAutoScrollOptions): CinematicAutoScrollController {
  const [status, setStatus] = useState<AutoScrollStatus>("idle");
  const [activeSectionId, setActiveSectionId] = useState<string>(
    sectionIds[0] ?? "hero"
  );

  const statusRef = useRef<AutoScrollStatus>("idle");
  const rafRef = useRef<number | null>(null);
  const dwellTimerRef = useRef<number | null>(null);
  const isGlidingRef = useRef(false);
  const lastProgrammaticYRef = useRef<number>(0);
  const currentTargetIndexRef = useRef<number>(0);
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
    if (dwellTimerRef.current !== null) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
    isGlidingRef.current = false;
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("cinematic-scrolling");
    }
  }, []);

  const getSectionTops = useCallback((): Array<{ id: string; top: number }> => {
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const list: Array<{ id: string; top: number }> = [];
    for (const id of sectionIdsRef.current) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rawTop =
        id === "hero"
          ? 0
          : Math.round(el.getBoundingClientRect().top + window.scrollY - headerOffsetPx);
      list.push({
        id,
        top: Math.max(0, Math.min(maxScroll, rawTop)),
      });
    }
    return list;
  }, [headerOffsetPx]);

  const scheduleStepRef = useRef<(index: number, dwellFirst: boolean) => void>(() => {});

  const glideToY = useCallback(
    (targetY: number, onArrival: () => void) => {
      clearScheduledMotion();
      const startY = window.scrollY;
      const delta = targetY - startY;
      const duration = computeGlideDurationMs(delta);

      if (Math.abs(delta) < 6) {
        onArrival();
        return;
      }

      document.documentElement.classList.add("cinematic-scrolling");
      isGlidingRef.current = true;
      lastProgrammaticYRef.current = startY;
      const startTime = performance.now();

      const tick = (now: number) => {
        if (statusRef.current !== "playing") {
          clearScheduledMotion();
          return;
        }
        // Never interrupt if user focused an input/form while gliding
        if (isEditableElement(document.activeElement)) {
          clearScheduledMotion();
          setStatusSynced("paused_by_user");
          return;
        }

        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const nextY = startY + delta * easeInOutCubic(progress);

        lastProgrammaticYRef.current = nextY;
        window.scrollTo(0, nextY);

        if (progress < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          isGlidingRef.current = false;
          rafRef.current = null;
          document.documentElement.classList.remove("cinematic-scrolling");
          lastProgrammaticYRef.current = window.scrollY;
          onArrival();
        }
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [clearScheduledMotion, setStatusSynced]
  );

  const scheduleStep = useCallback(
    (index: number, dwellFirst: boolean) => {
      if (statusRef.current !== "playing") return;
      const sections = getSectionTops();
      if (sections.length === 0 || index < 0 || index >= sections.length) {
        clearScheduledMotion();
        setStatusSynced("completed");
        return;
      }

      currentTargetIndexRef.current = index;
      const currentSection = sections[index];
      if (!currentSection) {
        clearScheduledMotion();
        setStatusSynced("completed");
        return;
      }

      const advanceAfterDwell = (secIndex: number) => {
        const latestSections = getSectionTops();
        const sec = latestSections[secIndex];
        if (!sec || secIndex >= latestSections.length - 1) {
          // Arrived at the final guided section; finish serenely so guest can interact
          dwellTimerRef.current = window.setTimeout(() => {
            if (statusRef.current === "playing") {
              clearScheduledMotion();
              setStatusSynced("completed");
            }
          }, 1800);
          return;
        }

        const dwellMs = getSectionDwellMs(sec.id);
        lastProgrammaticYRef.current = window.scrollY;
        dwellTimerRef.current = window.setTimeout(() => {
          if (statusRef.current !== "playing") return;
          if (isEditableElement(document.activeElement)) {
            clearScheduledMotion();
            setStatusSynced("paused_by_user");
            return;
          }
          scheduleStepRef.current(secIndex + 1, false);
        }, dwellMs);
      };

      if (dwellFirst) {
        setActiveSectionId(currentSection.id);
        advanceAfterDwell(index);
      } else {
        glideToY(currentSection.top, () => {
          if (statusRef.current !== "playing") return;
          setActiveSectionId(currentSection.id);
          advanceAfterDwell(index);
        });
      }
    },
    [clearScheduledMotion, getSectionTops, glideToY, setStatusSynced]
  );

  scheduleStepRef.current = scheduleStep;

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

    clearScheduledMotion();
    setStatusSynced("playing");
    scheduleStep(0, true);
  }, [clearScheduledMotion, scheduleStep, setStatusSynced, slug]);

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

    const sections = getSectionTops();
    if (sections.length === 0) return;

    const nextIdx = resolveNextSectionIndex(
      sections.map((s) => s.top),
      window.scrollY,
      110
    );

    clearScheduledMotion();
    setStatusSynced("playing");

    if (nextIdx === -1) {
      // Guest was near bottom; smoothly guide from the very top again
      scheduleStep(0, false);
    } else {
      scheduleStep(nextIdx, false);
    }
  }, [clearScheduledMotion, getSectionTops, scheduleStep, setStatusSynced, slug]);

  const restart = useCallback(() => {
    if (typeof window === "undefined") return;
    try {
      window.sessionStorage.removeItem(`wedding_autoscroll_${slug}`);
    } catch {
      // ignore
    }
    clearScheduledMotion();
    setStatusSynced("playing");
    scheduleStep(0, false);
  }, [clearScheduledMotion, scheduleStep, setStatusSynced, slug]);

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

  // Observe section visibility via IntersectionObserver for smooth active tracking
  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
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
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.05, 0.2, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  // Attach manual-override listeners while playing (zero scroll-fighting guarantee)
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
      // Detect manual scrollbar drags or programmatic anchor jumps outside our rAF tick
      if (Math.abs(window.scrollY - lastProgrammaticYRef.current) > 28) {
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

  // Guaranteed cleanup on unmount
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
