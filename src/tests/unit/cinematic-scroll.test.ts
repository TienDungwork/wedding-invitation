import { describe, expect, it } from "vitest";
import {
  computeGlideDurationMs,
  easeInOutCubic,
  getSectionDwellMs,
  resolveNextSectionIndex,
} from "@/lib/utils/cinematic-scroll";

describe("Cinematic Auto-Scroll Utilities", () => {
  it("computes smooth monotonic cubic ease-in-out clamped to [0, 1]", () => {
    expect(easeInOutCubic(-0.2)).toBe(0);
    expect(easeInOutCubic(0)).toBe(0);
    expect(easeInOutCubic(0.5)).toBeCloseTo(0.5, 5);
    expect(easeInOutCubic(1)).toBe(1);
    expect(easeInOutCubic(1.5)).toBe(1);
    expect(easeInOutCubic(0.25)).toBeLessThan(0.25);
    expect(easeInOutCubic(0.75)).toBeGreaterThan(0.75);
  });

  it("bounds glide duration gracefully for short and long distances", () => {
    expect(computeGlideDurationMs(10)).toBe(350);
    expect(computeGlideDurationMs(500)).toBeGreaterThanOrEqual(1150);
    expect(computeGlideDurationMs(4000)).toBeLessThanOrEqual(2300);
  });

  it("returns appropriate reading dwell time per section", () => {
    expect(getSectionDwellMs("hero")).toBeGreaterThanOrEqual(2000);
    expect(getSectionDwellMs("story")).toBeGreaterThan(getSectionDwellMs("hero"));
    expect(getSectionDwellMs("rsvp")).toBeGreaterThanOrEqual(3000);
  });

  it("resolves the next section accurately from arbitrary scroll positions", () => {
    const tops = [0, 820, 1950, 2700, 3800];
    expect(resolveNextSectionIndex(tops, 0)).toBe(1);
    expect(resolveNextSectionIndex(tops, 810)).toBe(2);
    expect(resolveNextSectionIndex(tops, 1960)).toBe(3);
    expect(resolveNextSectionIndex(tops, 3750)).toBe(-1);
  });
});
