export function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function wearBorder(id: string): string {
  return `
    <rect x="10" y="10" width="380" height="380" fill="none" stroke="#ece9e1" stroke-opacity="0.16" stroke-width="1" />
    <path d="M4,4 L34,4 M4,4 L4,34 M396,4 L366,4 M396,4 L396,34 M4,396 L34,396 M4,396 L4,366 M396,396 L366,396 M396,396 L396,366" stroke="#ece9e1" stroke-opacity="0.45" stroke-width="2" />
    <line x1="18" y1="0" x2="18" y2="400" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1" />
    <rect x="0" y="0" width="400" height="400" fill="url(#${id}-scuff)" opacity="0.22" />
  `;
}

export function sleeveHeader(catalogNo: string, year: string, accent: string): string {
  return `
    <text x="26" y="34" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="2">THE MUSIC ROOM.</text>
    <text x="374" y="34" text-anchor="end" fill="${accent}" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.5">${escapeXml(catalogNo)}</text>
    <line x1="24" y1="45" x2="376" y2="45" stroke="#ece9e1" stroke-opacity="0.24" stroke-width="1" />
    <text x="26" y="378" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="1.8">33 RPM · STEREO</text>
    <text x="200" y="378" text-anchor="middle" fill="${accent}" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="1.8">${escapeXml(year)}</text>
    <g transform="translate(332,366)">
      <ellipse cx="20" cy="8" rx="19" ry="7.5" fill="none" stroke="#b8b3a8" stroke-opacity="0.6" stroke-width="1" />
      <text x="20" y="11" text-anchor="middle" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="7.5" letter-spacing="1">AGPL</text>
    </g>
  `;
}
