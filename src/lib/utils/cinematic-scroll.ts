/**
 * Pure math helpers for Content-Aware Adaptive Continuous Cinematic Auto-Scroll.
 * - Never jumps abruptly slide-by-slide.
 * - Dynamically modulates scrolling speed smoothly:
 *   * Slower, comfortable reading pace on information-rich sections (Invitation, Schedule, Story, Location).
 *   * Brisk, graceful glide across visual sections, Hero exit, and decorative wave/padding transitions.
 */

export const CINEMATIC_SECTION_LABELS: Record<string, string> = {
  hero: "Trang Bìa",
  story: "Chuyện Tình Yêu",
  countdown: "Đếm Ngược",
  timeline: "Lịch Trình",
  invitation: "Gia Đình & Lời Mời",
  gallery: "Album Ảnh",
  location: "Địa Điểm",
  dresscode: "Trang Phục",
  rsvp: "Xác Nhận Tham Dự",
  guestbook: "Sổ Lưu Bút",
};

/**
 * Per-section speed multipliers relative to base cruising velocity.
 * Lower (< 1.0) = calm reading valley for dense content; higher (> 1.0) = brisk visual glide.
 */
const SECTION_SPEED_MULTIPLIER: Record<string, number> = {
  hero: 1.75,
  story: 0.84,
  countdown: 1.15,
  timeline: 0.78,
  invitation: 0.74,
  gallery: 1.4,
  location: 0.86,
  dresscode: 1.15,
  rsvp: 1.0,
  guestbook: 1.0,
  transition: 2.1,
};

/**
 * Smoothstep S-curve for gentle start/stop velocity ramping (clamped to [0, 1]).
 */
export function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Base cruising continuous scroll speed (pixels per second).
 * Mobile pages stack vertically (taller total scroll height), so mobile stays nearly as fast
 * as desktop to keep the full tour breezy (~45–55s total):
 * - Reading valleys (~0.74x–0.86x): ~163–189 px/s mobile, ~170–198 px/s desktop
 * - Chapter entry/exit glides (~2.45x boost): ~400–480 px/s mobile, ~415–510 px/s desktop
 */
export function getContinuousScrollSpeedPxPerSec(viewportWidth: number): number {
  if (viewportWidth < 640) return 220;
  if (viewportWidth < 1024) return 225;
  return 230;
}

/**
 * Returns the content-density pacing multiplier for a section ID.
 */
export function getSectionSpeedMultiplier(sectionId: string): number {
  return SECTION_SPEED_MULTIPLIER[sectionId] ?? 1.0;
}

/**
 * Computes content-aware target scroll speed (px/s) given the current section and
 * normalized vertical progress inside that section (`sectionProgress` in [0, 1]).
 * Creates a clear chapter-breathing cadence:
 * - Glides briskly (up to 2.45x) into and out of each chapter (top/bottom 22%).
 * - Eases smoothly into a comfortable, crisp reading cruise across the middle 56%.
 */
export function computeAdaptiveTargetSpeed(params: {
  viewportWidth: number;
  sectionId: string;
  sectionProgress: number;
}): number {
  const { viewportWidth, sectionId, sectionProgress } = params;
  const base = getContinuousScrollSpeedPxPerSec(viewportWidth);
  const sectionMult = getSectionSpeedMultiplier(sectionId);
  const clamped = Math.max(0, Math.min(1, sectionProgress));

  // Brisk chapter-transition glide at top & bottom 22% so each chapter has a distinct fast -> read -> fast rhythm
  let edgeBoost = 1.0;
  if (sectionId !== "hero" && sectionId !== "transition") {
    const edgeZone = 0.22;
    const maxEdgeExtra = 1.45; // peaks at 2.45x reading speed at chapter boundaries
    if (clamped < edgeZone) {
      edgeBoost = 1 + maxEdgeExtra * (1 - smoothstep(clamped / edgeZone));
    } else if (clamped > 1 - edgeZone) {
      edgeBoost =
        1 + maxEdgeExtra * smoothstep((clamped - (1 - edgeZone)) / edgeZone);
    }
  }

  return base * sectionMult * edgeBoost;
}

/**
 * Computes instantaneous scroll velocity (px/s) accounting for:
 * - gentle ramp-up over the first `rampUpMs` ms so motion never jolts
 * - gentle slowdown over the final `slowdownZonePx` px before the end of the page
 */
export function computeContinuousVelocity(params: {
  elapsedMs: number;
  baseSpeedPxPerSec: number;
  remainingPx: number;
  rampUpMs?: number;
  slowdownZonePx?: number;
}): number {
  const {
    elapsedMs,
    baseSpeedPxPerSec,
    remainingPx,
    rampUpMs = 1100,
    slowdownZonePx = 320,
  } = params;

  if (remainingPx <= 0.5 || baseSpeedPxPerSec <= 0) return 0;

  const rampIn = rampUpMs > 0 ? smoothstep(elapsedMs / rampUpMs) : 1;
  const rampOut =
    remainingPx < slowdownZonePx
      ? Math.max(0.18, smoothstep(remainingPx / slowdownZonePx))
      : 1;

  return baseSpeedPxPerSec * rampIn * rampOut;
}

/**
 * Exponential frame-rate-independent velocity smoothing so speed transitions
 * between fast visual glides and slower reading zones feel organic and cinema-smooth.
 */
export function lerpVelocity(
  currentVelocity: number,
  targetVelocity: number,
  dtSec: number,
  responsiveness = 3.5
): number {
  if (dtSec <= 0) return currentVelocity;
  const alpha = 1 - Math.exp(-responsiveness * dtSec);
  return currentVelocity + (targetVelocity - currentVelocity) * alpha;
}

/**
 * Computes overall scroll progress percentage (0..100) for discreet visual feedback.
 */
export function computeScrollProgressPct(
  currentScrollY: number,
  maxScrollY: number
): number {
  if (maxScrollY <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((currentScrollY / maxScrollY) * 100)));
}
