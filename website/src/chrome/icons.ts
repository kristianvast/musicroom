export function iconSpectrum(): string {
  return `<svg class="hud-spectrum" viewBox="0 0 48 18" aria-hidden="true">
    <polygon points="4,1 46,1 44,4.2 2,4.2" fill="#e8554a" />
    <polygon points="3,4.8 45,4.8 43,8 1,8" fill="#d4a656" />
    <polygon points="2,8.6 44,8.6 42,11.8 0,11.8" fill="#6ca684" />
    <polygon points="1,12.4 43,12.4 41,15.6 0,15.6" fill="#5c84c4" />
  </svg>`;
}

export function iconHomeBars(): string {
  return `<svg class="hud-home-bars" viewBox="0 0 14 10" aria-hidden="true">
    <line x1="0" y1="1.5" x2="14" y2="1.5" stroke="currentColor" stroke-width="1.3" />
    <line x1="0" y1="5" x2="14" y2="5" stroke="currentColor" stroke-width="1.3" />
    <line x1="0" y1="8.5" x2="14" y2="8.5" stroke="currentColor" stroke-width="1.3" />
  </svg>`;
}

export function iconArrow(direction: "left" | "right"): string {
  const path = direction === "left" ? "M11 3L5 8l6 5" : "M5 3l6 5-6 5";
  return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="${path}" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" />
  </svg>`;
}

export function iconPlay(): string {
  return `<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <polygon points="3,2 14,8 3,14" />
  </svg>`;
}

export function iconPause(): string {
  return `<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="2" width="3.5" height="12" />
    <rect x="9.5" y="2" width="3.5" height="12" />
  </svg>`;
}

export function iconFlip(): string {
  return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2.5 8a5.5 5.5 0 0 1 9.6-3.6M13.5 8a5.5 5.5 0 0 1-9.6 3.6" stroke="currentColor" stroke-width="1.4" />
    <polyline points="12.5,2 12.5,5 9.5,5" stroke="currentColor" stroke-width="1.4" />
    <polyline points="3.5,14 3.5,11 6.5,11" stroke="currentColor" stroke-width="1.4" />
  </svg>`;
}

export function iconDisc(): string {
  return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-width="1.3" />
    <circle cx="8" cy="8" r="2.1" stroke="currentColor" stroke-width="1.3" />
  </svg>`;
}

export function iconCopy(): string {
  return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="5" y="5" width="8.5" height="8.5" stroke="currentColor" stroke-width="1.3" />
    <path d="M11 5V2.5H2.5V11H5" stroke="currentColor" stroke-width="1.3" />
  </svg>`;
}

export function iconCheck(): string {
  return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <polyline points="3,8.5 6.5,12 13,4.5" stroke="currentColor" stroke-width="1.6" />
  </svg>`;
}
