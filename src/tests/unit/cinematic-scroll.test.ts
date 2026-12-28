import { describe, expect, it } from "vitest";
import {
  computeAdaptiveTargetSpeed,
  computeContinuousVelocity,
  computeScrollProgressPct,
  getContinuousScrollSpeedPxPerSec,
  getSectionSpeedMultiplier,
  lerpVelocity,
  smoothstep,
} from "@/lib/utils/cinematic-scroll";

describe("Adaptive Continuous Cinematic Scroll Utilities", () => {
  it("computes smooth monotonic smoothstep clamped to [0, 1]", () => {
    expect(smoothstep(-0.3)).toBe(0);
    expect(smoothstep(0)).toBe(0);
    expect(smoothstep(0.5)).toBeCloseTo(0.5, 5);
    expect(smoothstep(1)).toBe(1);
    expect(smoothstep(1.5)).toBe(1);
  });

  it("slows down on text-rich reading sections and glides faster on visual/transition zones", () => {
    const mobileBase = getContinuousScrollSpeedPxPerSec(390);
    const desktopBase = getContinuousScrollSpeedPxPerSec(1440);
    expect(desktopBase).toBeGreaterThan(mobileBase);

    const invitationSpeed = computeAdaptiveTargetSpeed({
      viewportWidth: 390,
      sectionId: "invitation",
      sectionProgress: 0.5,
    });
    const timelineSpeed = computeAdaptiveTargetSpeed({
      viewportWidth: 390,
      sectionId: "timeline",
      sectionProgress: 0.5,
    });
    const gallerySpeed = computeAdaptiveTargetSpeed({
      viewportWidth: 390,
      sectionId: "gallery",
      sectionProgress: 0.5,
    });
    const heroExitSpeed = computeAdaptiveTargetSpeed({
      viewportWidth: 390,
      sectionId: "hero",
      sectionProgress: 0.5,
    });
    const edgePaddingSpeed = computeAdaptiveTargetSpeed({
      viewportWidth: 390,
      sectionId: "invitation",
      sectionProgress: 0.02,
    });

    expect(getSectionSpeedMultiplier("invitation")).toBeLessThan(
      getSectionSpeedMultiplier("gallery")
    );
    expect(invitationSpeed).toBeLessThan(gallerySpeed);
    expect(timelineSpeed).toBeLessThan(heroExitSpeed);
    expect(edgePaddingSpeed).toBeGreaterThan(invitationSpeed * 1.8);
  });

  it("ramps up smoothly at start, interpolates velocity organically, and slows near bottom", () => {
    const atStart = computeContinuousVelocity({
      elapsedMs: 0,
      baseSpeedPxPerSec: 80,
      remainingPx: 3000,
    });
    const midRamp = computeContinuousVelocity({
      elapsedMs: 550,
      baseSpeedPxPerSec: 80,
      remainingPx: 3000,
    });
    const cruising = computeContinuousVelocity({
      elapsedMs: 2500,
      baseSpeedPxPerSec: 80,
      remainingPx: 3000,
    });
    const nearEnd = computeContinuousVelocity({
      elapsedMs: 10000,
      baseSpeedPxPerSec: 80,
      remainingPx: 80,
    });
    const atEnd = computeContinuousVelocity({
      elapsedMs: 12000,
      baseSpeedPxPerSec: 80,
      remainingPx: 0,
    });

    expect(atStart).toBe(0);
    expect(midRamp).toBeCloseTo(40, 1);
    expect(cruising).toBe(80);
    expect(nearEnd).toBeLessThan(cruising);
    expect(nearEnd).toBeGreaterThan(0);
    expect(atEnd).toBe(0);

    const smoothed = lerpVelocity(50, 120, 0.016);
    expect(smoothed).toBeGreaterThan(50);
    expect(smoothed).toBeLessThan(65);
  });

  it("computes clamped scroll progress percentage", () => {
    expect(computeScrollProgressPct(0, 1000)).toBe(0);
    expect(computeScrollProgressPct(500, 1000)).toBe(50);
    expect(computeScrollProgressPct(1200, 1000)).toBe(100);
    expect(computeScrollProgressPct(100, 0)).toBe(0);
  });
});
