/**
 * Pure math helpers for the Continuous Slow Cinematic Auto-Scroll experience.
 * Smooth, unhurried, constant-velocity editorial drift with gentle ease-in/ease-out —
 * never jumps abruptly slide-by-slide.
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
 * Smoothstep S-curve for gentle start/stop velocity ramping (clamped to [0, 1]).
 */
export function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Computes comfortable base continuous scroll speed (pixels per second)
 * tuned for calm reading on mobile vs desktop.
 */
export function getContinuousScrollSpeedPxPerSec(viewportWidth: number): number {
  if (viewportWidth < 640) return 36; // ~23s per mobile screen height — serene reading pace
  if (viewportWidth < 1024) return 42;
  return 48; // ~19s per desktop viewport height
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
    rampUpMs = 1800,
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
 * Computes overall scroll progress percentage (0..100) for discreet visual feedback.
 */
export function computeScrollProgressPct(
  currentScrollY: number,
  maxScrollY: number
): number {
  if (maxScrollY <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((currentScrollY / maxScrollY) * 100)));
}
