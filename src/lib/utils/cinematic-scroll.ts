/**
 * Pure math helpers for the Automatic Cinematic Guided Scroll experience.
 * Kept framework-agnostic for deterministic unit testing.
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
 * Serene ease-in-out cubic curve tuned for editorial wedding presentation gliding.
 */
export function easeInOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 4 * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
}

/**
 * Computes comfortable glide duration (ms) from scroll distance (px).
 * Never jolts too fast; never drags endlessly across tall sections.
 */
export function computeGlideDurationMs(distancePx: number): number {
  const absDist = Math.abs(distancePx);
  if (absDist < 24) return 350;
  return Math.round(Math.max(1150, Math.min(2300, absDist * 1.15)));
}

/**
 * Computes dignified reading dwell duration (ms) per wedding section.
 */
export function getSectionDwellMs(sectionId: string): number {
  switch (sectionId) {
    case "hero":
      return 2400;
    case "countdown":
    case "dresscode":
      return 3400;
    case "rsvp":
    case "guestbook":
      return 3800;
    default:
      return 4300;
  }
}

/**
 * Determines which section index to advance toward when resuming presentation
 * from an arbitrary scroll position.
 */
export function resolveNextSectionIndex(
  sectionTops: number[],
  currentScrollY: number,
  tolerancePx = 120
): number {
  for (let i = 0; i < sectionTops.length; i++) {
    if (sectionTops[i] > currentScrollY + tolerancePx) {
      return i;
    }
  }
  return -1;
}
