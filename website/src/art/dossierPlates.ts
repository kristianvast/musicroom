export function renderDossierPlateSvg(plateId: string): string {
  switch (plateId) {
    case "room-cloud":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3D Cloud room layout diagram">
        <rect width="640" height="400" fill="#161513" />
        <g stroke="#ece9e1" stroke-opacity="0.14" stroke-width="1">
          <line x1="20" y1="320" x2="620" y2="320" /><line x1="70" y1="270" x2="570" y2="270" />
          <line x1="120" y1="225" x2="520" y2="225" /><line x1="170" y1="185" x2="470" y2="185" />
          <line x1="100" y1="360" x2="230" y2="165" /><line x1="210" y1="360" x2="285" y2="165" />
          <line x1="320" y1="360" x2="320" y2="165" /><line x1="430" y1="360" x2="355" y2="165" />
          <line x1="540" y1="360" x2="410" y2="165" />
        </g>
        <g transform="translate(108,140)">
          <rect width="92" height="92" fill="#1e1c19" stroke="#ece9e1" stroke-opacity="0.35" />
          <text x="12" y="42" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="28">D</text>
          <text x="12" y="76" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="8.5">120 BPM · 8A</text>
        </g>
        <g transform="translate(254,96)">
          <rect width="132" height="132" fill="#f2efe8" stroke="#e8554a" stroke-width="1.6" />
          <text x="16" y="48" fill="#161513" font-family="Instrument Serif, serif" font-size="32">North Wall</text>
          <text x="16" y="72" fill="#c9412f" font-family="IBM Plex Mono, monospace" font-size="9.5">CIAN Ó MURCHÚ</text>
          <text x="16" y="114" fill="#6e6a61" font-family="IBM Plex Mono, monospace" font-size="9">FLAC · 118 BPM · 8A</text>
        </g>
        <g transform="translate(432,148)">
          <rect width="94" height="94" fill="#1e1c19" stroke="#ece9e1" stroke-opacity="0.35" />
          <text x="12" y="42" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="28">W</text>
          <text x="12" y="76" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="8.5">96 BPM · 4A</text>
        </g>
        <text x="24" y="34" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.6">THE MUSIC ROOM · 3D CLOUD (UNLIT TOKENS)</text>
        <text x="616" y="34" text-anchor="end" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="11">MRTONES.READ()</text>
      </svg>`;
    case "room-deck":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Seinnteoir persistent deck mockup">
        <rect width="640" height="400" fill="#141312" />
        <rect x="28" y="32" width="584" height="236" fill="#191816" stroke="#ece9e1" stroke-opacity="0.22" />
        <text x="48" y="64" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="1.6">CUE · LOCAL LIBRARY (127.0.0.1:5177)</text>
        <line x1="48" y1="78" x2="592" y2="78" stroke="#ece9e1" stroke-opacity="0.18" />
        <text x="48" y="112" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="26">01  North Wall Dub — Cian Ó Murchú</text>
        <text x="592" y="112" text-anchor="end" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="11">118 BPM · 8A</text>
        <line x1="48" y1="128" x2="592" y2="128" stroke="#ece9e1" stroke-opacity="0.12" />
        <text x="48" y="162" fill="#b8b3a8" font-family="Instrument Serif, serif" font-size="24">02  Wet Cobble Rhodes — Tape Unit</text>
        <text x="592" y="162" text-anchor="end" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="11">96 BPM · 4A</text>
        <line x1="48" y1="178" x2="592" y2="178" stroke="#ece9e1" stroke-opacity="0.12" />
        <text x="48" y="212" fill="#b8b3a8" font-family="Instrument Serif, serif" font-size="24">03  West Coast Drone — Máire &amp; Colm</text>
        <text x="592" y="212" text-anchor="end" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="11">84 BPM · 11B</text>
        <rect x="28" y="290" width="584" height="78" fill="#0d0c0b" stroke="#ece9e1" stroke-opacity="0.45" />
        <text x="48" y="320" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="11.5" letter-spacing="1.4">SEINNTEOIR · PLAYING</text>
        <text x="592" y="320" text-anchor="end" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="11.5">02:14 / 05:42</text>
        <rect x="48" y="338" width="544" height="4" fill="#2c2a27" />
        <rect x="48" y="338" width="224" height="4" fill="#e8554a" />
      </svg>`;
    case "grupai-sheet":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grúpa mixed-object playlist sheet">
        <rect width="640" height="400" fill="#151412" />
        <text x="36" y="54" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="38">Dublin Rain &amp; Dub</text>
        <text x="604" y="48" text-anchor="end" fill="#d4a656" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.6">GRÚPA · 4 ITEMS</text>
        <line x1="36" y1="70" x2="604" y2="70" stroke="#ece9e1" stroke-opacity="0.3" />
        <g font-family="IBM Plex Mono, monospace">
          <text x="36" y="106" fill="#d4a656" font-size="10.5">01 · LOCAL FLAC</text>
          <text x="176" y="106" fill="#ece9e1" font-size="12.5">North Wall Dub — Cian Ó Murchú</text>
          <text x="176" y="126" fill="#b8b3a8" font-size="10.5">"Start here when the room is still quiet."</text>
          <line x1="36" y1="142" x2="604" y2="142" stroke="#ece9e1" stroke-opacity="0.16" />

          <text x="36" y="176" fill="#d4a656" font-size="10.5">02 · LABEL</text>
          <text x="176" y="176" fill="#ece9e1" font-size="12.5">Liffey Press (Dublin 1)</text>
          <text x="176" y="196" fill="#b8b3a8" font-size="10.5">"Every 12-inch cut at 45rpm with stamped kraft covers."</text>
          <line x1="36" y1="212" x2="604" y2="212" stroke="#ece9e1" stroke-opacity="0.16" />

          <text x="36" y="246" fill="#d4a656" font-size="10.5">03 · PUBLIC ROOM</text>
          <text x="176" y="246" fill="#ece9e1" font-size="12.5">@niamh / Late Tape Shelf</text>
          <text x="176" y="266" fill="#b8b3a8" font-size="10.5">"Found two Cork cassette rips in her public shelf."</text>
          <line x1="36" y1="282" x2="604" y2="282" stroke="#ece9e1" stroke-opacity="0.16" />

          <text x="36" y="316" fill="#d4a656" font-size="10.5">04 · RADIO SET</text>
          <text x="176" y="316" fill="#ece9e1" font-size="12.5">DDR Midnight Tape Archive (Link)</text>
          <text x="176" y="336" fill="#b8b3a8" font-size="10.5">"Bridges the dub records into ambient folk."</text>
        </g>
      </svg>`;
    case "grupai-links":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Local and public grúpa boundary diagram">
        <rect width="640" height="400" fill="#141312" />
        <rect x="34" y="48" width="250" height="304" fill="#191816" stroke="#ece9e1" stroke-opacity="0.3" />
        <text x="52" y="80" fill="#d4a656" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.6">YOUR LAPTOP (PRIVATE)</text>
        <text x="52" y="120" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="12">· FLAC &amp; MP3 FILES</text>
        <text x="52" y="150" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="12">· PRIVATE GRÚPAÍ</text>
        <text x="52" y="180" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="12">· ENCRYPTED BORROWS</text>
        <text x="52" y="210" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="12">· YOUR OWN CSS &amp; LOOK</text>
        <rect x="356" y="48" width="250" height="304" fill="#191816" stroke="#d4a656" stroke-opacity="0.55" />
        <text x="374" y="80" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.6">ROOMS SERVER (PUBLIC)</text>
        <text x="374" y="120" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="12">· PUBLISHED GRÚPAÍ</text>
        <text x="374" y="150" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="12">· PUBLIC ROOMS</text>
        <text x="374" y="180" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="12">· CATALOGUE &amp; CRATES</text>
        <text x="374" y="210" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="12">· COUNTER QUESTIONS</text>
        <line x1="284" y1="200" x2="356" y2="200" stroke="#e8554a" stroke-width="1.5" stroke-dasharray="4 4" />
        <text x="320" y="186" text-anchor="middle" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="9.5">ACCOUNT KEY</text>
      </svg>`;
    case "shop-crates":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three daily crates in the Record Shop">
        <rect width="640" height="400" fill="#141312" />
        <text x="32" y="46" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="34">Today's Crates</text>
        <text x="608" y="42" text-anchor="end" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="11">3 CRATES / DAY · 25 RECORDS EACH</text>
        <g transform="translate(32,74)">
          <rect width="180" height="284" fill="#1a1816" stroke="#e8554a" stroke-width="1.4" />
          <text x="16" y="34" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="11">CRATE 01 · OPEN</text>
          <text x="16" y="76" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="28">Late Dub</text>
          <text x="16" y="106" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10.5">25 RECORDS</text>
          <text x="16" y="256" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="10.5">BORROW OR BUY -></text>
        </g>
        <g transform="translate(230,74)">
          <rect width="180" height="284" fill="#1a1816" stroke="#ece9e1" stroke-opacity="0.28" />
          <text x="16" y="34" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11">CRATE 02 · SEALED</text>
          <text x="16" y="76" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="28">Tape Folk</text>
          <text x="16" y="106" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10.5">25 RECORDS</text>
          <text x="16" y="256" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="10.5">OPEN CRATE -></text>
        </g>
        <g transform="translate(428,74)">
          <rect width="180" height="284" fill="#1a1816" stroke="#ece9e1" stroke-opacity="0.28" />
          <text x="16" y="34" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11">CRATE 03 · SEALED</text>
          <text x="16" y="76" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="28">Exclusives</text>
          <text x="16" y="106" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10.5">ROOM-ONLY PRESSINGS</text>
          <text x="16" y="256" fill="#969084" font-family="IBM Plex Mono, monospace" font-size="10.5">OPEN CRATE -></text>
        </g>
      </svg>`;
    case "shop-blind":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Blind listening counter diagram">
        <rect width="640" height="400" fill="#141312" />
        <rect x="44" y="44" width="552" height="312" fill="#191816" stroke="#ece9e1" stroke-opacity="0.28" />
        <circle cx="196" cy="200" r="88" fill="#10100f" stroke="#ece9e1" stroke-opacity="0.35" />
        <circle cx="196" cy="200" r="30" fill="#e8554a" fill-opacity="0.26" stroke="#e8554a" />
        <text x="330" y="126" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="11.5" letter-spacing="1.6">BLIND LISTEN · 01 / 10</text>
        <text x="330" y="172" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="38">No cover first.</text>
        <text x="330" y="208" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11.5">TAG-STRIPPED 128K MP3 COPY</text>
        <text x="330" y="236" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11.5">LISTEN -> TURN SLEEVE OVER</text>
        <rect x="330" y="268" width="210" height="36" fill="#ece9e1" />
        <text x="435" y="290" text-anchor="middle" fill="#161513" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600">OPEN BLIND LISTEN DECK</text>
      </svg>`;
    case "globe-map":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ireland and Britain map skins and globe rooms">
        <rect width="640" height="400" fill="#11161f" />
        <g stroke="#5c84c4" stroke-opacity="0.28" fill="none">
          <line x1="0" y1="80" x2="640" y2="80" /><line x1="0" y1="160" x2="640" y2="160" />
          <line x1="0" y1="240" x2="640" y2="240" /><line x1="0" y1="320" x2="640" y2="320" />
          <line x1="128" y1="0" x2="128" y2="400" /><line x1="256" y1="0" x2="256" y2="400" />
          <line x1="384" y1="0" x2="384" y2="400" /><line x1="512" y1="0" x2="512" y2="400" />
        </g>
        <path d="M168,140 L238,118 L266,184 L244,274 L172,292 L138,224 Z" fill="#1b2638" stroke="#ece9e1" stroke-opacity="0.55" stroke-width="1.3" />
        <path d="M324,84 L416,102 L456,216 L432,312 L344,296 L310,204 Z" fill="#1b2638" stroke="#ece9e1" stroke-opacity="0.55" stroke-width="1.3" />
        <circle cx="242" cy="196" r="5" fill="#e8554a" />
        <text x="254" y="199" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="10.5">DUBLIN · 12 ROOMS</text>
        <circle cx="194" cy="264" r="4" fill="#ece9e1" />
        <text x="206" y="267" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10">CORK · 4 ROOMS</text>
        <circle cx="356" cy="144" r="4" fill="#ece9e1" />
        <text x="368" y="147" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="10">GLASGOW · 5 ROOMS</text>
        <text x="24" y="34" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.6">EXPLORE MAP · SKIN: BLUEPRINT</text>
      </svg>`;
    case "public-frame":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sealed public room frame architecture">
        <rect width="640" height="400" fill="#141312" />
        <rect x="32" y="36" width="576" height="328" fill="#181715" stroke="#5c84c4" stroke-width="1.4" />
        <rect x="32" y="36" width="576" height="36" fill="#1e232c" />
        <text x="48" y="59" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="11">SEALED FRAME · CSP: SELF + LICENSED STREAMING PLAYERS ONLY</text>
        <text x="64" y="138" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="44">@liffeypress</text>
        <text x="64" y="172" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="12">LABEL ROOM · DUBLIN · 18 RELEASES · 3 PUBLIC GRÚPAÍ</text>
        <rect x="64" y="206" width="236" height="122" fill="#111110" stroke="#ece9e1" stroke-opacity="0.22" />
        <text x="80" y="236" fill="#5c84c4" font-family="IBM Plex Mono, monospace" font-size="10.5">CUSTOM OWNER BLOCKS</text>
        <text x="80" y="264" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11">CSS, notes, sleeves &amp; works</text>
        <rect x="326" y="206" width="246" height="122" fill="#111110" stroke="#e8554a" stroke-opacity="0.45" />
        <text x="342" y="236" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="10.5">ISOLATION GUARANTEE</text>
        <text x="342" y="264" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11">Cannot touch your local library</text>
      </svg>`;
    case "plugin-box":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zero-network plug-in sandbox">
        <rect width="640" height="400" fill="#121614" />
        <rect x="40" y="42" width="560" height="316" fill="#161c18" stroke="#6ca684" stroke-width="1.4" />
        <text x="60" y="76" fill="#6ca684" font-family="IBM Plex Mono, monospace" font-size="11.5" letter-spacing="1.6">PLUGINS/SHELVES · SEALED SANDBOX</text>
        <line x1="60" y1="92" x2="580" y2="92" stroke="#6ca684" stroke-opacity="0.32" />
        <text x="60" y="132" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="12.5">NETWORK ACCESS ............ BLOCKED (CSP)</text>
        <text x="60" y="164" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="12.5">WANTS ..................... ["catalogue", "grupai"]</text>
        <text x="60" y="196" fill="#ece9e1" font-family="IBM Plex Mono, monospace" font-size="12.5">APPROVAL .................. EXPLICIT USER OPT-IN</text>
        <text x="60" y="228" fill="#6ca684" font-family="IBM Plex Mono, monospace" font-size="12.5">EXPLANATION RULE .......... EVERY PICK STATES WHY</text>
        <rect x="60" y="262" width="520" height="68" fill="#0e1210" stroke="#ece9e1" stroke-opacity="0.2" />
        <text x="78" y="292" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11.5">"Shown because both records share Liffey Press (2025-2026)"</text>
      </svg>`;
    case "plugin-weights":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Readable RSS keyword weights in Explore">
        <rect width="640" height="400" fill="#141312" />
        <text x="36" y="54" fill="#ece9e1" font-family="Instrument Serif, serif" font-size="34">Explore Weights</text>
        <text x="604" y="48" text-anchor="end" fill="#6ca684" font-family="IBM Plex Mono, monospace" font-size="11">READABLE RULES · +1 DAILY WANDER</text>
        <g font-family="IBM Plex Mono, monospace" font-size="12">
          <text x="36" y="114" fill="#ece9e1">DUB / TAPE</text><rect x="210" y="102" width="320" height="12" fill="#262522" /><rect x="210" y="102" width="268" height="12" fill="#6ca684" /><text x="552" y="114" fill="#ece9e1">+0.84</text>
          <text x="36" y="166" fill="#ece9e1">DUBLIN LABEL</text><rect x="210" y="154" width="320" height="12" fill="#262522" /><rect x="210" y="154" width="220" height="12" fill="#6ca684" /><text x="552" y="166" fill="#ece9e1">+0.69</text>
          <text x="36" y="218" fill="#ece9e1">CASSETTE RIP</text><rect x="210" y="206" width="320" height="12" fill="#262522" /><rect x="210" y="206" width="166" height="12" fill="#d4a656" /><text x="552" y="218" fill="#ece9e1">+0.52</text>
          <text x="36" y="270" fill="#ece9e1">DAILY WANDER</text><rect x="210" y="258" width="320" height="12" fill="#262522" /><rect x="210" y="258" width="96" height="12" fill="#e8554a" /><text x="552" y="270" fill="#e8554a">1 SLOT</text>
        </g>
      </svg>`;
    case "theme-tokens":
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paper and Ink theme token comparison">
        <rect x="0" y="0" width="320" height="400" fill="#f2efe8" />
        <rect x="320" y="0" width="320" height="400" fill="#161513" />
        <text x="30" y="54" fill="#6e6a61" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.6">PAPER (LIGHT)</text>
        <text x="30" y="118" fill="#161513" font-family="Instrument Serif, serif" font-size="48">The Music Room.</text>
        <line x1="30" y1="140" x2="290" y2="140" stroke="#c8c3b6" />
        <text x="30" y="176" fill="#161513" font-family="IBM Plex Mono, monospace" font-size="12">--bg: #f2efe8</text>
        <text x="30" y="202" fill="#161513" font-family="IBM Plex Mono, monospace" font-size="12">--text: #161513</text>
        <text x="30" y="228" fill="#6e6a61" font-family="IBM Plex Mono, monospace" font-size="12">--muted: #6e6a61</text>
        <text x="30" y="254" fill="#c9412f" font-family="IBM Plex Mono, monospace" font-size="12">--red: #c9412f</text>
        <rect x="30" y="294" width="144" height="36" fill="#161513" />
        <text x="102" y="317" text-anchor="middle" fill="#f2efe8" font-family="IBM Plex Mono, monospace" font-size="11">ONE PRIMARY FILL</text>

        <text x="350" y="54" fill="#9b968a" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.6">INK (DARK)</text>
        <text x="350" y="118" fill="#f2efe8" font-family="Instrument Serif, serif" font-size="48">The Music Room.</text>
        <line x1="350" y1="140" x2="610" y2="140" stroke="#f2efe8" stroke-opacity="0.2" />
        <text x="350" y="176" fill="#f2efe8" font-family="IBM Plex Mono, monospace" font-size="12">--bg: #161513</text>
        <text x="350" y="202" fill="#f2efe8" font-family="IBM Plex Mono, monospace" font-size="12">--text: #f2efe8</text>
        <text x="350" y="228" fill="#9b968a" font-family="IBM Plex Mono, monospace" font-size="12">--muted: #9b968a</text>
        <text x="350" y="254" fill="#e8554a" font-family="IBM Plex Mono, monospace" font-size="12">--red: #e8554a</text>
        <rect x="350" y="294" width="144" height="36" fill="#f2efe8" />
        <text x="422" y="317" text-anchor="middle" fill="#161513" font-family="IBM Plex Mono, monospace" font-size="11">ONE PRIMARY FILL</text>
      </svg>`;
    default:
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Unlit 3D Forest scene in Paper and Ink tones">
        <rect width="640" height="400" fill="#161513" />
        <line x1="0" y1="290" x2="640" y2="290" stroke="#ece9e1" stroke-opacity="0.22" />
        <g transform="translate(110,160)">
          <rect x="18" y="64" width="12" height="66" fill="#ece9e1" fill-opacity="0.7" />
          <polygon points="24,0 -10,72 58,72" fill="#9b968a" fill-opacity="0.45" />
        </g>
        <g transform="translate(248,144)">
          <rect width="144" height="146" fill="#23211d" stroke="#ece9e1" stroke-opacity="0.45" />
          <polygon points="-14,0 72,-48 158,0" fill="#1b1a17" stroke="#ece9e1" stroke-opacity="0.45" />
          <rect x="28" y="34" width="28" height="36" fill="#e8554a" />
          <rect x="88" y="34" width="28" height="36" fill="#e8554a" />
          <rect x="58" y="96" width="28" height="50" fill="#f2efe8" />
        </g>
        <g transform="translate(476,174)">
          <rect x="16" y="54" width="10" height="62" fill="#ece9e1" fill-opacity="0.7" />
          <polygon points="21,0 -8,62 50,62" fill="#9b968a" fill-opacity="0.45" />
        </g>
        <text x="24" y="34" fill="#b8b3a8" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.6">FOREST3D.HTML · THREE-TONE INKIFY + RED ROOM WINDOWS</text>
      </svg>`;
  }
}
