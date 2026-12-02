export type ArtifactId =
  | "paper-ink"
  | "green-room"
  | "sandbox"
  | "blind-copy"
  | "agpl"
  | "removed-safe";

export function renderArtifactCardSvg(id: ArtifactId): string {
  switch (id) {
    case "paper-ink":
      return `<svg viewBox="0 0 260 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paper and Ink token card">
        <rect width="130" height="164" fill="#f2efe8" />
        <rect x="130" width="130" height="164" fill="#161513" />
        <rect x="1" y="1" width="258" height="162" fill="none" stroke="#ece9e1" stroke-opacity="0.45" />
        <text x="16" y="34" fill="#161513" font-family="Instrument Serif, serif" font-size="26">Paper</text>
        <text x="16" y="56" fill="#6e6a61" font-family="IBM Plex Mono, monospace" font-size="9.5">#F2EFE8</text>
        <text x="16" y="142" fill="#c9412f" font-family="IBM Plex Mono, monospace" font-size="9">RED #C9412F</text>
        <text x="146" y="34" fill="#f2efe8" font-family="Instrument Serif, serif" font-size="26">Ink</text>
        <text x="146" y="56" fill="#9b968a" font-family="IBM Plex Mono, monospace" font-size="9.5">#161513</text>
        <text x="146" y="142" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="9">RED #E8554A</text>
      </svg>`;
    case "green-room":
      return `<svg viewBox="0 0 260 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Green Room Builder Residency pass">
        <rect width="260" height="164" fill="#141714" stroke="#6ca684" stroke-width="1.4" />
        <text x="18" y="30" fill="#6ca684" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1.6">GREEN ROOM RESIDENCY</text>
        <line x1="18" y1="42" x2="242" y2="42" stroke="#6ca684" stroke-opacity="0.4" />
        <text x="18" y="88" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="34">20 Fellows</text>
        <text x="18" y="116" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10">ONE SHARED MAC · LOCAL WI-FI</text>
        <text x="18" y="138" fill="#6ca684" font-family="IBM Plex Mono, monospace" font-size="9.5">WALLETS SET TO PLAY MONEY</text>
      </svg>`;
    case "sandbox":
      return `<svg viewBox="0 0 260 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zero-network plug-in sandbox spec">
        <rect width="260" height="164" fill="#141413" stroke="#ece9e1" stroke-opacity="0.45" />
        <text x="18" y="30" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1.6">SEALED CSP SANDBOX</text>
        <text x="18" y="68" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="10.5">NETWORK: NONE</text>
        <text x="18" y="92" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="10.5">WANTS: OPT-IN ONLY</text>
        <text x="18" y="116" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10">SHIPS: THREAD + SHELVES</text>
        <text x="18" y="140" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="9">EVERY PICK SAYS WHY</text>
      </svg>`;
    case "blind-copy":
      return `<svg viewBox="0 0 260 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="128k blind listening copy stamp">
        <rect width="260" height="164" fill="#171413" stroke="#e8554a" stroke-width="1.4" />
        <circle cx="204" cy="82" r="38" fill="#111" stroke="#ece9e1" stroke-opacity="0.3" />
        <circle cx="204" cy="82" r="14" fill="#e8554a" fill-opacity="0.3" stroke="#e8554a" />
        <text x="18" y="42" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="10">128K MP3 COPY</text>
        <text x="18" y="78" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="30">Blind 10/day</text>
        <text x="18" y="108" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="9.5">TAGS STRIPPED</text>
        <text x="18" y="128" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="9.5">BORROW ENCRYPTED</text>
      </svg>`;
    case "removed-safe":
      return `<svg viewBox="0 0 260 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Non-destructive removal guarantee">
        <rect width="260" height="164" fill="#151412" stroke="#d4a656" stroke-width="1.4" />
        <text x="18" y="34" fill="#d4a656" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1.4">SAFETY GUARANTEE</text>
        <text x="18" y="78" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="28">Nothing deleted.</text>
        <text x="18" y="108" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="9.5">PARKS IN REMOVED FOLDER</text>
        <text x="18" y="132" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="9.5">UNPLUGGED DRIVES REST</text>
      </svg>`;
    default:
      return `<svg viewBox="0 0 260 164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AGPL-3.0 Open Source Imprint">
        <rect width="260" height="164" fill="#141312" stroke="#ece9e1" stroke-opacity="0.45" />
        <text x="18" y="34" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1.6">OPEN SOURCE LICENCE</text>
        <text x="18" y="84" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="40">AGPL-3.0</text>
        <text x="18" y="118" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="9.5">DBREEN101 / MUSICROOM</text>
        <text x="18" y="138" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="9.5">RELEASE v2026.11.24-2</text>
      </svg>`;
  }
}
