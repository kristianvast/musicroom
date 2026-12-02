import type { BlindRecord } from "../data/blindCrates";
import { escapeXml, sleeveHeader, wearBorder } from "./sleevePrimitives";

export { renderCatalogSleeveSvg } from "./catalogSleeves";

export function renderAboutSleeveFrontSvg(): string {
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Music Room Green Room edition front sleeve">
    <defs>
      <linearGradient id="ab-scuff" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.3" />
        <stop offset="50%" stop-color="#000000" stop-opacity="0" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.2" />
      </linearGradient>
    </defs>
    <rect width="400" height="400" fill="#151412" />
    <rect x="24" y="54" width="352" height="290" fill="#0d0c0b" stroke="#ece9e1" stroke-opacity="0.22" />
    <g transform="translate(200,196)">
      <circle r="98" fill="none" stroke="#ece9e1" stroke-opacity="0.16" />
      <circle r="72" fill="none" stroke="#e8554a" stroke-opacity="0.6" stroke-dasharray="3 4" />
      <circle r="40" fill="#e8554a" fill-opacity="0.18" stroke="#e8554a" />
      <circle r="5" fill="#ece9e1" />
    </g>
    <text x="200" y="156" text-anchor="middle" fill="#ece9e1" font-family="Instrument Serif, Georgia, serif" font-size="56">The Music</text>
    <text x="200" y="218" text-anchor="middle" fill="#e8554a" font-family="Instrument Serif, Georgia, serif" font-size="66">Room.</text>
    <text x="200" y="294" text-anchor="middle" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="2">GREEN ROOM RESIDENCY EDITION</text>
    <text x="200" y="316" text-anchor="middle" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.6">v2026.11.24-2 · OPEN SOURCE</text>
    ${sleeveHeader("MR-000", "2026", "#e8554a")}
    ${wearBorder("ab")}
  </svg>`;
}

export function renderAboutSleeveBackSvg(): string {
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Music Room sleeve back cover with tracklist and barcode">
    <defs>
      <linearGradient id="abb-scuff" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.15" />
      </linearGradient>
    </defs>
    <rect width="400" height="400" fill="#181715" />
    <text x="28" y="40" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="2">SIDE A · LOCAL ROOM</text>
    <line x1="28" y1="50" x2="372" y2="50" stroke="#ece9e1" stroke-opacity="0.25" />
    <g fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="11.5" letter-spacing="0.8">
      <text x="28" y="76">01  YOUR ROOM OF RECORDS ........ 127.0.0.1</text>
      <text x="28" y="100">02  GRÚPAÍ &amp; LINER NOTES ........ MIXED OBJ</text>
      <text x="28" y="124">03  SEINNTEOIR DECK ............. PERSISTENT</text>
    </g>
    <text x="28" y="164" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="2">SIDE B · GREEN ROOM SERVER</text>
    <line x1="28" y1="174" x2="372" y2="174" stroke="#ece9e1" stroke-opacity="0.25" />
    <g fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="11.5" letter-spacing="0.8">
      <text x="28" y="200">04  THREE CRATES A DAY .......... 25 RECORDS</text>
      <text x="28" y="224">05  BLIND LISTEN COUNTER ........ 128K MP3</text>
      <text x="28" y="248">06  PUBLIC ROOMS &amp; GLOBE ........ SEALED CSP</text>
      <text x="28" y="272">07  ZERO-NETWORK PLUG-INS ....... AGPL-3.0</text>
    </g>
    <line x1="28" y1="296" x2="372" y2="296" stroke="#ece9e1" stroke-opacity="0.22" />
    <text x="28" y="318" fill="#d4cfc4" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="0.8">NO MACHINE TASTE</text>
    <text x="28" y="335" fill="#d4cfc4" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="0.8">NOTHING DELETED FOR REAL</text>
    <text x="28" y="354" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="0.8">DBREEN101 / MUSICROOM</text>
    <g transform="translate(288,310)" fill="#ece9e1">
      <rect x="0" y="0" width="2" height="44" /><rect x="5" y="0" width="3.5" height="44" />
      <rect x="11" y="0" width="1.5" height="44" /><rect x="16" y="0" width="3" height="44" />
      <rect x="22" y="0" width="2" height="44" /><rect x="27" y="0" width="4.5" height="44" />
      <rect x="35" y="0" width="2" height="44" /><rect x="40" y="0" width="1.5" height="44" />
      <rect x="45" y="0" width="3.5" height="44" /><rect x="52" y="0" width="2" height="44" />
      <rect x="57" y="0" width="3" height="44" /><rect x="64" y="0" width="2" height="44" />
      <rect x="69" y="0" width="3.5" height="44" /><rect x="76" y="0" width="2" height="44" />
      <rect x="80" y="0" width="2.5" height="44" />
    </g>
    ${wearBorder("abb")}
  </svg>`;
}

export function renderBlindSleeveMaskedSvg(record: BlindRecord): string {
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Face-down blind listening sleeve ${escapeXml(record.slotLabel)}">
    <defs>
      <linearGradient id="bm-scuff" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.12" />
      </linearGradient>
    </defs>
    <rect width="400" height="400" fill="#1a1815" />
    <circle cx="200" cy="200" r="88" fill="#111110" stroke="#ece9e1" stroke-opacity="0.26" stroke-width="1.5" />
    <circle cx="200" cy="200" r="32" fill="#e8554a" fill-opacity="0.22" stroke="#e8554a" stroke-width="1.2" />
    <circle cx="200" cy="200" r="5" fill="#111110" stroke="#ece9e1" stroke-opacity="0.6" />
    <text x="200" y="76" text-anchor="middle" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="13" letter-spacing="3">BLIND LISTEN · ${escapeXml(record.slotLabel)}</text>
    <text x="200" y="96" text-anchor="middle" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="1.8">TAG-STRIPPED 128K LISTENING COPY</text>
    <text x="200" y="330" text-anchor="middle" fill="#b8b3a8" font-family="Instrument Serif, Georgia, serif" font-size="30">Listen first. Turn over after.</text>
    <text x="200" y="362" text-anchor="middle" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="2">${escapeXml(record.catalogCode)}</text>
    ${wearBorder("bm")}
  </svg>`;
}

export function renderBlindSleeveRevealedSvg(record: BlindRecord): string {
  const accent = record.accent;
  let motif = "";
  switch (record.styleMotif) {
    case "rings":
      motif = `<g transform="translate(200,170)" fill="none" stroke="${accent}">
        <circle r="86" stroke-opacity="0.25" /><circle r="64" stroke-opacity="0.45" /><circle r="42" stroke-opacity="0.8" stroke-width="1.5" />
      </g>`;
      break;
    case "grid":
      motif = `<g stroke="${accent}" stroke-opacity="0.35">
        <rect x="86" y="88" width="228" height="148" fill="none" />
        <line x1="86" y1="138" x2="314" y2="138" /><line x1="86" y1="186" x2="314" y2="186" />
        <line x1="162" y1="88" x2="162" y2="236" /><line x1="238" y1="88" x2="238" y2="236" />
      </g>`;
      break;
    case "steps":
      motif = `<g fill="${accent}" fill-opacity="0.28" stroke="${accent}">
        <rect x="70" y="176" width="44" height="58" /><rect x="122" y="142" width="44" height="92" />
        <rect x="174" y="108" width="44" height="126" /><rect x="226" y="132" width="44" height="102" />
        <rect x="278" y="160" width="44" height="74" />
      </g>`;
      break;
    case "horizon":
      motif = `<g stroke="${accent}">
        <line x1="40" y1="172" x2="360" y2="172" stroke-width="1.8" />
        <line x1="60" y1="188" x2="340" y2="188" stroke-opacity="0.55" />
        <line x1="90" y1="204" x2="310" y2="204" stroke-opacity="0.32" />
        <circle cx="200" cy="140" r="28" fill="${accent}" fill-opacity="0.2" />
      </g>`;
      break;
    case "bars":
      motif = `<g stroke="${accent}" stroke-width="3">
        <line x1="92" y1="110" x2="92" y2="220" /><line x1="128" y1="90" x2="128" y2="220" />
        <line x1="164" y1="130" x2="164" y2="220" /><line x1="200" y1="82" x2="200" y2="220" />
        <line x1="236" y1="120" x2="236" y2="220" /><line x1="272" y1="98" x2="272" y2="220" />
        <line x1="308" y1="140" x2="308" y2="220" />
      </g>`;
      break;
  }

  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(record.artist)} — ${escapeXml(record.title)} revealed sleeve">
    <defs>
      <linearGradient id="br-scuff" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.16" />
      </linearGradient>
    </defs>
    <rect width="400" height="400" fill="#141312" />
    ${motif}
    <text x="200" y="280" text-anchor="middle" fill="#ece9e1" font-family="Instrument Serif, Georgia, serif" font-size="40">${escapeXml(record.title)}</text>
    <text x="200" y="308" text-anchor="middle" fill="${accent}" font-family="IBM Plex Mono, monospace" font-size="12" letter-spacing="2">${escapeXml(record.artist.toUpperCase())}</text>
    <text x="200" y="334" text-anchor="middle" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="1.4">${escapeXml(record.label.toUpperCase())} · ${escapeXml(record.city.toUpperCase())}</text>
    ${sleeveHeader(record.catalogCode, record.year, accent)}
    ${wearBorder("br")}
  </svg>`;
}
