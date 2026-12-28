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
 * Lower (< 1.0) = slower for dense reading content; higher (> 1.0) = brisk visual glide.
 */
const SECTION_SPEED_MULTIPLIER: Record<string, number> = {
  hero: 1.45,
  story: 0.72,
  countdown: 1.05,
  timeline: 0.66,
  invitation: 0.62,
  gallery: 1.2,
  location: 0.75,
  dresscode: 1.05,
  rsvp: 0.85,
  guestbook: 0.85,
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
 * Combined with per-section multipliers:
 * - Reading sections (~0.62x–0.75x): ~52–63 px/s mobile, ~68–82 px/s desktop
 * - Visual/transition zones (~1.2x–1.45x): ~101–122+ px/s mobile, ~132–160+ px/s desktop
 */
export function getContinuousScrollSpeedPxPerSec(viewportWidth: number): number {
  if (viewportWidth < 640) return 84;
  if (viewportWidth < 1024) return 96;
  return 110;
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
 * Gently boosts speed in top/bottom 14% decorative padding/wave transition zones
 * while keeping the core reading body comfortably paced.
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

  // Decorative wave / section padding transition zone at top & bottom 14%
  let edgeBoost = 1.0;
  if (sectionId !== "hero") {
    if (clamped < 0.14) {
      edgeBoost = 1 + 0.4 * (1 - smoothstep(clamped / 0.14));
    } else if (clamped > 0.86) {
      edgeBoost = 1 + 0.4 * smoothstep((clamped - 0.86) / 0.14);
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
