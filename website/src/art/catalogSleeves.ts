import type { CatalogRecord } from "../data/catalog";
import { escapeXml, sleeveHeader, wearBorder } from "./sleevePrimitives";

export function renderCatalogSleeveSvg(record: CatalogRecord): string {
  const id = `slv-${record.slug}`;
  const accent = record.accent;
  let body = "";

  switch (record.slug) {
    case "your-room":
      body = `
        <g transform="translate(200,192)">
          <circle r="110" fill="none" stroke="#ece9e1" stroke-opacity="0.16" stroke-width="1" />
          <circle r="86" fill="none" stroke="#ece9e1" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="4 4" />
          <circle r="60" fill="none" stroke="${accent}" stroke-opacity="0.72" stroke-width="1.4" />
          <circle r="24" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.2" />
          <line x1="-124" y1="0" x2="124" y2="0" stroke="#ece9e1" stroke-opacity="0.15" />
          <line x1="0" y1="-124" x2="0" y2="124" stroke="#ece9e1" stroke-opacity="0.15" />
          <text x="0" y="-66" text-anchor="middle" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1.6">CAMELOT 8A · 122 BPM</text>
          <text x="0" y="6" text-anchor="middle" fill="#ece9e1" font-family="Instrument Serif, Georgia, serif" font-size="56">Your Room</text>
          <text x="0" y="42" text-anchor="middle" fill="${accent}" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="2.4">MP3 · FLAC · SEINNTEOIR</text>
        </g>
      `;
      break;
    case "grupai":
      body = `
        <rect x="24" y="156" width="352" height="74" fill="${accent}" fill-opacity="0.22" />
        <line x1="24" y1="156" x2="376" y2="156" stroke="${accent}" stroke-width="1.2" />
        <line x1="24" y1="230" x2="376" y2="230" stroke="${accent}" stroke-width="1.2" />
        <text x="200" y="138" text-anchor="middle" fill="${accent}" font-family="Instrument Serif, Georgia, serif" font-size="78" letter-spacing="4">GRÚPA</text>
        <text x="200" y="205" text-anchor="middle" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="13" letter-spacing="3">RECORDS · LABELS · PLACES · NOTES</text>
        <text x="200" y="302" text-anchor="middle" fill="#ece9e1" fill-opacity="0.88" font-family="Instrument Serif, Georgia, serif" font-size="72" letter-spacing="6">GRÚPAÍ</text>
        <text x="200" y="336" text-anchor="middle" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="2">HAND-SEQUENCED · ZERO ALGORITHM</text>
      `;
      break;
    case "record-shop":
      body = `
        <rect x="44" y="68" width="312" height="174" fill="#0d0c0b" stroke="${accent}" stroke-width="1.6" />
        <rect x="58" y="82" width="284" height="146" fill="none" stroke="#ece9e1" stroke-opacity="0.16" stroke-width="1" />
        <g stroke="#ece9e1" stroke-opacity="0.26" stroke-width="1">
          <line x1="88" y1="98" x2="88" y2="212" />
          <line x1="128" y1="98" x2="128" y2="212" />
          <line x1="168" y1="98" x2="168" y2="212" />
          <line x1="208" y1="98" x2="208" y2="212" />
          <line x1="248" y1="98" x2="248" y2="212" />
          <line x1="288" y1="98" x2="288" y2="212" />
        </g>
        <rect x="148" y="106" width="104" height="96" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="1.3" />
        <text x="200" y="150" text-anchor="middle" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="12" letter-spacing="2">CRATE 01 / 03</text>
        <text x="200" y="172" text-anchor="middle" fill="${accent}" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.6">128K BLIND COPY</text>
        <text x="200" y="294" text-anchor="middle" fill="${accent}" font-family="Instrument Serif, Georgia, serif" font-size="60" letter-spacing="1">RECORD</text>
        <text x="200" y="344" text-anchor="middle" fill="none" stroke="${accent}" stroke-width="1.2" font-family="Instrument Serif, Georgia, serif" font-size="58" letter-spacing="3">SHOP</text>
      `;
      break;
    case "public-rooms":
      body = `
        <g transform="translate(200,198)" fill="none">
          <circle r="112" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.2" />
          <ellipse rx="56" ry="112" stroke="${accent}" stroke-opacity="0.34" stroke-width="1" />
          <ellipse rx="112" ry="42" stroke="#ece9e1" stroke-opacity="0.18" stroke-width="1" />
          <ellipse rx="112" ry="78" stroke="#ece9e1" stroke-opacity="0.14" stroke-width="1" />
          <circle cx="-24" cy="-32" r="4" fill="${accent}" />
          <circle cx="38" cy="-12" r="4" fill="#ece9e1" />
          <circle cx="-10" cy="24" r="3.5" fill="${accent}" />
        </g>
        <text x="200" y="168" text-anchor="middle" fill="${accent}" font-family="Instrument Serif, Georgia, serif" font-size="70" letter-spacing="2">PUBLIC</text>
        <text x="200" y="246" text-anchor="middle" fill="#ece9e1" font-family="Instrument Serif, Georgia, serif" font-size="70" letter-spacing="2">ROOMS</text>
        <text x="200" y="330" text-anchor="middle" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="2">MAP · GLOBE · SEALED FRAMES</text>
      `;
      break;
    case "explore-plugins":
      body = `
        <rect x="38" y="72" width="324" height="252" fill="none" stroke="${accent}" stroke-opacity="0.48" stroke-width="1.2" />
        <line x1="38" y1="106" x2="362" y2="106" stroke="${accent}" stroke-opacity="0.42" />
        <text x="54" y="94" fill="${accent}" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="1.6">SANDBOX · NETWORK: NONE</text>
        <text x="200" y="182" text-anchor="middle" fill="#ece9e1" font-family="Instrument Serif, Georgia, serif" font-size="64">Explore &amp;</text>
        <text x="200" y="242" text-anchor="middle" fill="${accent}" font-family="Instrument Serif, Georgia, serif" font-size="64">Plug-ins</text>
        <text x="54" y="294" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="1.4">WANTS: CATALOGUE · ROOMS · GRUPAI</text>
        <text x="54" y="312" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.4">SHIPS WITH THREAD &amp; SHELVES</text>
      `;
      break;
    case "paper-and-ink":
      body = `
        <polygon points="24,58 376,58 24,344" fill="#f2efe8" />
        <polygon points="376,58 376,344 24,344" fill="#161513" />
        <line x1="24" y1="344" x2="376" y2="58" stroke="${accent}" stroke-width="2" />
        <text x="44" y="132" fill="#161513" font-family="Instrument Serif, Georgia, serif" font-size="64">Paper</text>
        <text x="44" y="160" fill="#5e5a52" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="1.5">#F2EFE8 · WORKING DOC</text>
        <text x="356" y="274" text-anchor="end" fill="#f2efe8" font-family="Instrument Serif, Georgia, serif" font-size="64">&amp; Ink</text>
        <text x="356" y="302" text-anchor="end" fill="${accent}" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="1.5">#161513 · ONE RED</text>
      `;
      break;
  }

  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(record.title)} record sleeve">
    <defs>
      <linearGradient id="${id}-scuff" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35" />
        <stop offset="45%" stop-color="#000000" stop-opacity="0" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.22" />
      </linearGradient>
    </defs>
    <rect width="400" height="400" fill="${record.sleeveTone}" />
    ${body}
    ${sleeveHeader(record.catalogNo, record.year, accent)}
    ${wearBorder(id)}
  </svg>`;
}
