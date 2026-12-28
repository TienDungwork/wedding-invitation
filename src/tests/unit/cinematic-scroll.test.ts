import { describe, expect, it } from "vitest";
import {
  computeContinuousVelocity,
  computeScrollProgressPct,
  getContinuousScrollSpeedPxPerSec,
  smoothstep,
} from "@/lib/utils/cinematic-scroll";

describe("Continuous Slow Cinematic Scroll Utilities", () => {
  it("computes smooth monotonic smoothstep clamped to [0, 1]", () => {
    expect(smoothstep(-0.3)).toBe(0);
    expect(smoothstep(0)).toBe(0);
    expect(smoothstep(0.5)).toBeCloseTo(0.5, 5);
    expect(smoothstep(1)).toBe(1);
    expect(smoothstep(1.5)).toBe(1);
  });

  it("uses calm continuous reading speeds tuned for mobile and desktop", () => {
    const mobileSpeed = getContinuousScrollSpeedPxPerSec(390);
    const desktopSpeed = getContinuousScrollSpeedPxPerSec(1440);
    expect(mobileSpeed).toBeGreaterThanOrEqual(30);
    expect(mobileSpeed).toBeLessThanOrEqual(45);
    expect(desktopSpeed).toBeGreaterThan(mobileSpeed);
  });

  it("ramps up smoothly at start and decelerates softly near bottom", () => {
    const atStart = computeContinuousVelocity({
      elapsedMs: 0,
      baseSpeedPxPerSec: 40,
      remainingPx: 3000,
    });
    const midRamp = computeContinuousVelocity({
      elapsedMs: 900,
      baseSpeedPxPerSec: 40,
      remainingPx: 3000,
    });
    const cruising = computeContinuousVelocity({
      elapsedMs: 2500,
      baseSpeedPxPerSec: 40,
      remainingPx: 3000,
    });
    const nearEnd = computeContinuousVelocity({
      elapsedMs: 10000,
      baseSpeedPxPerSec: 40,
      remainingPx: 80,
    });
    const atEnd = computeContinuousVelocity({
      elapsedMs: 12000,
      baseSpeedPxPerSec: 40,
      remainingPx: 0,
    });

    expect(atStart).toBe(0);
    expect(midRamp).toBeCloseTo(20, 1);
    expect(cruising).toBe(40);
    expect(nearEnd).toBeLessThan(cruising);
    expect(nearEnd).toBeGreaterThan(0);
    expect(atEnd).toBe(0);
  });

  it("computes clamped scroll progress percentage", () => {
    expect(computeScrollProgressPct(0, 1000)).toBe(0);
    expect(computeScrollProgressPct(500, 1000)).toBe(50);
    expect(computeScrollProgressPct(1200, 1000)).toBe(100);
    expect(computeScrollProgressPct(100, 0)).toBe(0);
  });
});
