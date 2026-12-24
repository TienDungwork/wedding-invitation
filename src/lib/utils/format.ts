export type CountdownPhase = "upcoming" | "wedding-day" | "completed";

export interface CountdownSnapshot {
  phase: CountdownPhase;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function computeCountdown(
  targetIso: string,
  nowMs: number = Date.now()
): CountdownSnapshot {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return { phase: "upcoming", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diffMs = targetMs - nowMs;
  const twelveHoursMs = 12 * 60 * 60 * 1000;

  if (diffMs > 0) {
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { phase: "upcoming", days, hours, minutes, seconds };
  }

  if (Math.abs(diffMs) <= twelveHoursMs) {
    return { phase: "wedding-day", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return { phase: "completed", days: 0, hours: 0, minutes: 0, seconds: 0 };
}

export function padTwoDigits(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

export function formatWishDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  try {
    return new Intl.DateTimeFormat("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  } catch {
    return iso.slice(0, 10);
  }
}
