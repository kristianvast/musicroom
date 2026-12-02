export type CarouselState = {
  readonly offset: number;
  readonly target: number;
  readonly velocity: number;
  readonly count: number;
};

export type SleeveProjection = {
  readonly index: number;
  readonly delta: number;
  readonly xPx: number;
  readonly yPx: number;
  readonly rotateDeg: number;
  readonly rotateYDeg: number;
  readonly scale: number;
  readonly opacity: number;
  readonly zIndex: number;
  readonly discPeek: number;
  readonly isActive: boolean;
  readonly visible: boolean;
};

export type ArcGeometry = {
  readonly spacingPx: number;
  readonly arcRadiusPx: number;
  readonly maxTiltDeg: number;
};

export function wrapIndex(value: number, count: number): number {
  if (count <= 1) return 0;
  return ((Math.round(value) % count) + count) % count;
}

export function wrapDelta(index: number, offset: number, count: number): number {
  if (count <= 1) return 0;
  let d = (index - offset) % count;
  if (d > count / 2) d -= count;
  if (d < -count / 2) d += count;
  return d;
}

export function geometryForWidth(width: number): ArcGeometry {
  if (width < 760) {
    return { spacingPx: Math.max(216, width * 0.62), arcRadiusPx: 980, maxTiltDeg: 19 };
  }
  return {
    spacingPx: Math.min(368, Math.max(264, width * 0.258)),
    arcRadiusPx: Math.max(1280, width * 1.06),
    maxTiltDeg: 22,
  };
}

export function createCarouselState(count: number, initialIndex = 0): CarouselState {
  const safeCount = Math.max(1, count);
  const start = wrapIndex(initialIndex, safeCount);
  return {
    offset: start,
    target: start,
    velocity: 0,
    count: safeCount,
  };
}

export function activeIndexFromOffset(offset: number, count: number): number {
  return wrapIndex(offset, count);
}

export function goToNearestIndex(state: CarouselState, desiredIndex: number): CarouselState {
  const delta = wrapDelta(desiredIndex, state.target, state.count);
  return {
    ...state,
    target: Math.round(state.target + delta),
  };
}

export function nudgeCarousel(state: CarouselState, delta: number): CarouselState {
  return {
    ...state,
    target: Math.round(state.target) + delta,
  };
}

export function applyFling(state: CarouselState, dragVelocityItemsPerSec: number): CarouselState {
  const clampedVel = Math.max(-3.2, Math.min(3.2, dragVelocityItemsPerSec));
  const projected = state.offset + clampedVel * 0.26;
  return {
    ...state,
    target: Math.round(projected),
    velocity: clampedVel * 0.35,
  };
}

export function stepCarousel(
  state: CarouselState,
  dtSec: number,
  isDragging: boolean,
): CarouselState {
  if (isDragging) {
    return state;
  }
  const dt = Math.min(0.05, Math.max(0.001, dtSec));
  const stiffness = 140;
  const damping = 21;
  const displacement = state.target - state.offset;
  const accel = displacement * stiffness - state.velocity * damping;
  const nextVelocity = state.velocity + accel * dt;
  const nextOffset = state.offset + nextVelocity * dt;

  if (Math.abs(displacement) < 0.0008 && Math.abs(nextVelocity) < 0.001) {
    return {
      ...state,
      offset: state.target,
      velocity: 0,
    };
  }
  return {
    ...state,
    offset: nextOffset,
    velocity: nextVelocity,
  };
}

export function projectSleeve(
  index: number,
  offset: number,
  geometry: ArcGeometry,
  count: number,
): SleeveProjection {
  const delta = wrapDelta(index, offset, count);
  const absDelta = Math.abs(delta);
  const angleRad = (delta * geometry.spacingPx) / geometry.arcRadiusPx;
  const xPx = Math.sin(angleRad) * geometry.arcRadiusPx;
  const yPx = (1 - Math.cos(angleRad)) * geometry.arcRadiusPx * 0.74;
  const rotateDeg = Math.max(
    -geometry.maxTiltDeg,
    Math.min(geometry.maxTiltDeg, ((angleRad * 180) / Math.PI) * 0.9),
  );
  const rotateYDeg = Math.max(-34, Math.min(34, -delta * 14));
  const scale = Math.max(0.75, 1 - absDelta * 0.085);
  const opacity = absDelta > 2.6 ? 0 : Math.max(0.12, 1 - Math.pow(absDelta / 2.6, 1.55));
  const discPeek = Math.max(0, 1 - absDelta / 0.36);
  const zIndex = Math.max(1, Math.round(50 - absDelta * 10));

  return {
    index,
    delta,
    xPx,
    yPx,
    rotateDeg,
    rotateYDeg,
    scale,
    opacity,
    zIndex,
    discPeek,
    isActive: absDelta < 0.34,
    visible: absDelta <= 2.7,
  };
}
