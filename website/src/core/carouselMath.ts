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

export function geometryForWidth(width: number): ArcGeometry {
  if (width < 760) {
    return { spacingPx: Math.max(210, width * 0.62), arcRadiusPx: 980, maxTiltDeg: 18 };
  }
  return {
    spacingPx: Math.min(358, Math.max(255, width * 0.255)),
    arcRadiusPx: Math.max(1220, width * 1.04),
    maxTiltDeg: 22,
  };
}

export function createCarouselState(count: number, initialIndex = 0): CarouselState {
  const safeCount = Math.max(1, count);
  const clamped = Math.max(0, Math.min(safeCount - 1, initialIndex));
  return {
    offset: clamped,
    target: clamped,
    velocity: 0,
    count: safeCount,
  };
}

export function clampIndex(value: number, count: number): number {
  if (count <= 1) {
    return 0;
  }
  return Math.max(0, Math.min(count - 1, value));
}

export function activeIndexFromOffset(offset: number, count: number): number {
  return clampIndex(Math.round(offset), count);
}

export function setCarouselTarget(state: CarouselState, nextTarget: number): CarouselState {
  return {
    ...state,
    target: clampIndex(Math.round(nextTarget), state.count),
  };
}

export function nudgeCarousel(state: CarouselState, delta: number): CarouselState {
  return setCarouselTarget(state, Math.round(state.target) + delta);
}

export function applyFling(state: CarouselState, dragVelocityItemsPerSec: number): CarouselState {
  const clampedVel = Math.max(-2.6, Math.min(2.6, dragVelocityItemsPerSec));
  const projected = state.offset + clampedVel * 0.24;
  return {
    ...state,
    target: clampIndex(Math.round(projected), state.count),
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
  const stiffness = 145;
  const damping = 22;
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
): SleeveProjection {
  const delta = index - offset;
  const absDelta = Math.abs(delta);
  const angleRad = (delta * geometry.spacingPx) / geometry.arcRadiusPx;
  const xPx = Math.sin(angleRad) * geometry.arcRadiusPx;
  const yPx = (1 - Math.cos(angleRad)) * geometry.arcRadiusPx * 0.72;
  const rotateDeg = Math.max(
    -geometry.maxTiltDeg,
    Math.min(geometry.maxTiltDeg, (angleRad * 180) / Math.PI * 0.88),
  );
  const rotateYDeg = Math.max(-28, Math.min(28, -delta * 11));
  const scale = Math.max(0.76, 1 - absDelta * 0.085);
  const opacity = absDelta > 2.65 ? 0 : Math.max(0.14, 1 - Math.pow(absDelta / 2.65, 1.65));
  const discPeek = Math.max(0, 1 - absDelta / 0.38);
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
    isActive: absDelta < 0.35,
    visible: absDelta <= 2.75,
  };
}
