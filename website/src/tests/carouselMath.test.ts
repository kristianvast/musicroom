import { describe, expect, test } from "bun:test";
import {
  activeIndexFromOffset,
  applyFling,
  createCarouselState,
  goToNearestIndex,
  nudgeCarousel,
  projectSleeve,
  stepCarousel,
  wrapDelta,
  wrapIndex,
  type ArcGeometry,
} from "../core/carouselMath";

const DESKTOP_GEO: ArcGeometry = {
  spacingPx: 320,
  arcRadiusPx: 1400,
  maxTiltDeg: 22,
};

describe("carouselMath", () => {
  test("wraps indices and nudges infinitely in both directions", () => {
    const start = createCarouselState(6, 0);
    const leftOne = nudgeCarousel(start, -1);
    expect(leftOne.target).toBe(-1);
    expect(wrapIndex(leftOne.target, 6)).toBe(5);

    const rightWrap = nudgeCarousel(createCarouselState(6, 5), 1);
    expect(wrapIndex(rightWrap.target, 6)).toBe(0);
  });

  test("takes shortest arc path when clicking a wrapped neighbor", () => {
    const start = createCarouselState(6, 0);
    const toLast = goToNearestIndex(start, 5);
    expect(toLast.target).toBe(-1);
    expect(wrapDelta(5, 0, 6)).toBe(-1);
  });

  test("spring integration settles smoothly onto target index", () => {
    let state = nudgeCarousel(createCarouselState(6, 0), 2);
    for (let i = 0; i < 160; i += 1) {
      state = stepCarousel(state, 1 / 60, false);
    }
    expect(state.offset).toBe(2);
    expect(state.velocity).toBe(0);
    expect(activeIndexFromOffset(state.offset, state.count)).toBe(2);
  });

  test("projects symmetric arc coordinates and vinyl peek only near center", () => {
    const center = projectSleeve(0, 0, DESKTOP_GEO, 6);
    const left = projectSleeve(5, 0, DESKTOP_GEO, 6);
    const right = projectSleeve(1, 0, DESKTOP_GEO, 6);

    expect(center.xPx).toBeCloseTo(0, 5);
    expect(center.yPx).toBeCloseTo(0, 5);
    expect(center.discPeek).toBe(1);
    expect(center.isActive).toBe(true);

    expect(left.xPx).toBeCloseTo(-right.xPx, 5);
    expect(left.yPx).toBeCloseTo(right.yPx, 5);
    expect(left.yPx).toBeGreaterThan(0);
    expect(left.rotateDeg).toBeCloseTo(-right.rotateDeg, 5);
    expect(left.discPeek).toBe(0);
    expect(right.discPeek).toBe(0);
  });

  test("fling velocity projects target forward smoothly", () => {
    const flung = applyFling(createCarouselState(6, 1), 3.0);
    expect(flung.target).toBeGreaterThan(1);
  });
});
