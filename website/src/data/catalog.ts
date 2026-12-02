import type { RecordSlug } from "../core/router";

export type PlateSpec = {
  readonly id: string;
  readonly label: string;
  readonly code: string;
  readonly caption: string;
};

export type CatalogRecord = {
  readonly slug: RecordSlug;
  readonly catalogNo: string;
  readonly year: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly summary: string;
  readonly discipline: string;
  readonly accent: string;
  readonly sleeveTone: string;
  readonly systems: readonly string[];
  readonly highlights: readonly string[];
  readonly briefHeading: string;
  readonly briefBody: readonly string[];
  readonly architectureNote: string;
  readonly plates: readonly PlateSpec[];
};

export const CATALOG_RECORDS: readonly CatalogRecord[] = [
  {
    slug: "your-room",
    catalogNo: "MR-001",
    year: "2026",
    title: "Your Room of Records",
    shortTitle: "YOUR ROOM",
    summary: "MP3 AND FLAC LIBRARIES ON YOUR OWN DISK, WITH LOCAL BPM, KEY, CAMELOT ANALYSIS AND ONE PERSISTENT DECK.",
    discipline: "LOCAL LIBRARY · SEINNTEOIR · 3D ROOM",
    accent: "#e8554a",
    sleeveTone: "#161513",
    systems: ["FLASK + SQLITE AT 127.0.0.1", "SEINNTEOIR PERSISTENT DECK", "LOCAL BPM + CAMELOT ANALYSIS"],
    highlights: ["TAGS WRITTEN BACK TO DISK", "REMOVED FILES PARKED, NEVER DELETED", "WORKS COMPLETELY OFFLINE"],
    briefHeading: "A room on your laptop that stays yours.",
    briefBody: [
      "Import MP3 and FLAC folders from your own machine. Edit metadata and write tags straight back into the audio files on disk instead of trapping edits inside a closed database.",
      "Run local BPM, musical key, and Camelot wheel detection without uploading a byte. Play every track through Seinnteoir, one persistent deck that keeps playing as you move across views.",
      "When you remove a record from The Music Room, its files move to a Removed folder so you can restore them later. Unplugged external drives stay marked as resting rather than dropped.",
    ],
    architectureNote: "Code runs locally from app.py; library.db and artwork stay in ~/Library/Application Support/Music Room GR/ on macOS or %APPDATA%\\Music Room GR on Windows.",
    plates: [
      {
        id: "room-cloud",
        label: "01 · 3D Cloud",
        code: "SCENE / ROOM3D.HTML",
        caption: "Records arranged across a ruled sheet in your room theme; sleeves without artwork render as paper slips with serif titles and mono labels.",
      },
      {
        id: "room-deck",
        label: "02 · Seinnteoir Deck",
        code: "AUDIO / SEINNTEOIR_PLAYER.PY",
        caption: "One continuous player bar anchored across every route, carrying cue order, Camelot harmonic notes, and keyboard transport.",
      },
    ],
  },
  {
    slug: "grupai",
    catalogNo: "MR-002",
    year: "2026",
    title: "Grúpaí",
    shortTitle: "GRÚPAÍ",
    summary: "PLAYLISTS THAT HOLD ALMOST ANYTHING TOGETHER — RECORDS, LABELS, PLACES, SETS, LINKS AND PUBLIC ROOMS.",
    discipline: "CURATION · NOTES · CUSTOM LOOKS",
    accent: "#d4a656",
    sleeveTone: "#171612",
    systems: ["MIXED-OBJECT PLAYLISTS", "PER-ENTRY CURATOR NOTES", "PUBLIC OR PRIVATE SHARING"],
    highlights: ["HOLD LOCAL FILES + WEB LINKS", "EACH GRÚPA HAS ITS OWN LOOK", "ZERO ALGORITHMIC SEQUENCING"],
    briefHeading: "Not just a list of files. A thread of why they belong together.",
    briefBody: [
      "A grúpa can hold local records from your room alongside labels, artists, venues, radio sets, Spotify or SoundCloud links, ordinary web pages, and someone else's public room.",
      "Every item carries space for your own plain-English note on why it sits beside the record before it — the liner note a stream leaves out.",
      "Brought-home records from the shop join your cue and grúpaí directly, and each grúpa can wear its own visual layout when you publish it.",
    ],
    architectureNote: "Irish terms such as grúpa, grúpaí, Mála, and Seinnteoir are kept intact as part of Music Room's data model and interface language.",
    plates: [
      {
        id: "grupai-sheet",
        label: "01 · Grúpa Sheet",
        code: "VIEW / GRUPA.CSS",
        caption: "Hairline-ruled entries mixing local FLAC records, a Dublin label page, a late-night radio link, and handwritten curator notes.",
      },
      {
        id: "grupai-links",
        label: "02 · Connected Objects",
        code: "GRAPH / LOCAL + PUBLIC",
        caption: "Local audio files stay private on your laptop while public grúpaí publish cleanly to the shared rooms server.",
      },
    ],
  },
  {
    slug: "record-shop",
    catalogNo: "MR-003",
    year: "2026",
    title: "The Record Shop",
    shortTitle: "RECORD SHOP",
    summary: "THREE CRATES A DAY, PLAIN-ENGLISH QUESTIONS AT THE COUNTER, AND TEN BLIND LISTENS BEFORE TURNING THE SLEEVE.",
    discipline: "CRATES · COUNTER · BLIND LISTEN · BORROW OR BUY",
    accent: "#e8554a",
    sleeveTone: "#181312",
    systems: ["3 CRATES / 25 RECORDS PER DAY", "10 BLIND LISTENS PER DAY", "ENCRYPTED BORROW + PLAIN BUY"],
    highlights: ["128K TAG-STRIPPED LISTENING COPIES", "RIGHTS DECLARED + REVIEWED", "EXCLUSIVE ROOM-ONLY PRESSINGS"],
    briefHeading: "Find music the way you do in a physical record shop.",
    briefBody: [
      "No infinite feed and no recommendation score. Open up to three crates of 25 records a day, ask or answer a question in plain words at the counter, or audition up to ten records blind before flipping the sleeve over.",
      "Unbought records play only as tag-stripped 128 kbps MP3 listening copies. Borrow a record as an encrypted local file to keep spinning inside Music Room, or buy plain audio files to own outright.",
      "Artists, labels, and shops declare they hold the rights before listing, and exclusive records remain playable inside the Music Room without handing over a raw file.",
    ],
    architectureNote: "Served by gr_server.py and gr_shop.py on the Green Room residency Mac with play-money wallets during the 20-fellow pilot.",
    plates: [
      {
        id: "shop-crates",
        label: "01 · Daily Crates",
        code: "SHOP / GR_SHOP.PY",
        caption: "Three numbered crates per day, counter requests in plain words, and clear borrow-versus-own pricing.",
      },
      {
        id: "shop-blind",
        label: "02 · Blind Counter",
        code: "PREVIEW / 128K MP3",
        caption: "Listen first without cover bias, then turn the sleeve over — try a live Web Audio version in the Blind Listen channel.",
      },
    ],
  },
  {
    slug: "public-rooms",
    catalogNo: "MR-004",
    year: "2026",
    title: "Public Rooms & Globe",
    shortTitle: "PUBLIC ROOMS",
    summary: "PUBLISH A ROOM WITH YOUR OWN BLOCKS OR CSS, PLACE IT ON THE MAP OR GLOBE, AND SHOW DIGITAL WORKS.",
    discipline: "PUBLIC ROOMS · MAP SKINS · DIGITAL ARTISTS",
    accent: "#5c84c4",
    sleeveTone: "#121519",
    systems: ["SEALED PUBLIC ROOM FRAMES", "IRELAND & BRITAIN MAP + GLOBE", "DIGITAL ARTIST WORKS"],
    highlights: ["LISTENER, ARTIST, LABEL, SHOP, VENUE", "CUSTOM BLOCKS OR FULL PAGE CSS", "SANDBOXED VIEWING FRAME"],
    briefHeading: "A front door to everyone else's shelves.",
    briefBody: [
      "Listeners, artists, labels, shops, venues, businesses, and digital artists can publish a public room shaped with blocks, pictures, custom CSS, or a whole handcrafted page.",
      "Place your room on the Explore map or 3D globe so people find music by neighbourhood, scene, and label instead of popularity charts.",
      "Others visit your public room inside a sealed frame that can play music only from The Music Room and licensed streaming embeds like Spotify and SoundCloud.",
    ],
    architectureNote: "Your laptop app answers only its own pages, so a public room or plug-in can never reach your private library or wallet.",
    plates: [
      {
        id: "globe-map",
        label: "01 · Map & Globe",
        code: "EXPLORE / EXPLORE_GLOBE.PY",
        caption: "Rooms plotted across coast lines and globe coordinates, with switchable Paper, Ink, Dotted, Ruled, Chart, and Blueprint map skins.",
      },
      {
        id: "public-frame",
        label: "02 · Sealed Room",
        code: "SANDBOX / CSP FRAME",
        caption: "Custom owner layouts rendered inside a strict Content-Security-Policy boundary with zero cross-library access.",
      },
    ],
  },
  {
    slug: "explore-plugins",
    catalogNo: "MR-005",
    year: "2026",
    title: "Explore & Plug-ins",
    shortTitle: "PLUG-INS",
    summary: "RSS FEEDS WITH READABLE KEYWORD WEIGHTS, A DAILY WANDER SLOT, AND ZERO-NETWORK COMMUNITY PLUG-INS.",
    discipline: "NO MACHINE TASTE · SANDBOXED PLUG-INS",
    accent: "#6ca684",
    sleeveTone: "#121714",
    systems: ["READABLE RSS WEIGHTS", "ZERO-NETWORK PLUG-IN SANDBOX", "EXPLICIT WANTS PERMISSIONS"],
    highlights: ["SHIPS WITH THREAD & SHELVES", "SEES ONLY WHAT YOU APPROVE", "EVERY PICK EXPLAINS WHY"],
    briefHeading: "Discovery rules you can read, edit, or switch off.",
    briefBody: [
      "Follow RSS feeds you choose with plain keyword weights and one daily wander slot. Nothing is ranked by an opaque taste model.",
      "Community plug-ins live in plugins/<name>/ and run in a sealed browser sandbox with zero network access. Each plug-in declares an explicit wants list (catalogue, rooms, grupai, or library) that only activates after you agree.",
      "The core rule stays binding for every plug-in: if it surfaces a record, it must say in plain English why that record showed up.",
    ],
    architectureNote: "Start a new plug-in by copying plugins/thread or plugins/shelves and reading docs/PLUGINS.md.",
    plates: [
      {
        id: "plugin-box",
        label: "01 · Sealed Sandbox",
        code: "RUNTIME / PLUGINS.PY",
        caption: "CSP-enforced iframe with no outbound network access and explicit opt-in capability gates.",
      },
      {
        id: "plugin-weights",
        label: "02 · Readable Explore",
        code: "FEEDS / HOW-EXPLORE-WORKS",
        caption: "Human-readable keyword weights and a daily wander slot replacing black-box taste algorithms.",
      },
    ],
  },
  {
    slug: "paper-and-ink",
    catalogNo: "MR-006",
    year: "2026",
    title: "Paper, Ink & Scenes",
    shortTitle: "PAPER & INK",
    summary: "THE WORKING-DOCUMENT LOOK — INSTRUMENT SERIF, IBM PLEX MONO, 1PX HAIRLINES, ONE RED, AND JSON THEME SKINS.",
    discipline: "DESIGN SYSTEM · JSON THEMES · 3D SCENES",
    accent: "#e8554a",
    sleeveTone: "#191714",
    systems: ["PAPER (#F2EFE8) & INK (#161513)", "EXPORTABLE JSON THEME SKINS", "UNLIT 3D CLOUD & FOREST"],
    highlights: ["INSTRUMENT SERIF + IBM PLEX MONO", "CUSTOM USER CSS OVERLAY", "ONE RED FOR EMPHASIS ONLY"],
    briefHeading: "Built like a working document, page by page.",
    briefBody: [
      "Light mode is paper (#f2efe8) and ink (#161513) with 1px hairlines and one red (#c9412f). Dark mode turns the same document over (#161513 and #f2efe8, red #e8554a).",
      "Export any theme as a small JSON token file, adjust the palette, and import it back — or write your own CSS directly in Settings under Your Own Look.",
      "Even the 3D Cloud and Forest scenes are drawn directly in the page's tokens through MRTones.read(), with zero literal hex colours and zero decorative lighting.",
    ],
    architectureNote: "All typography ships locally under SIL OFL in static/fonts/ with zero external font requests.",
    plates: [
      {
        id: "theme-tokens",
        label: "01 · Paper & Ink Tokens",
        code: "TOKENS / THEMES.PY",
        caption: "Side-by-side Paper and Ink palettes with red reserved strictly for emphasis, warnings, and active marks.",
      },
      {
        id: "theme-forest",
        label: "02 · Unlit 3D Forest",
        code: "SCENE / FOREST3D.HTML",
        caption: "Flat three-tone inkified buildings and canopies drawn directly against the page ground with red Music Room windows.",
      },
    ],
  },
] as const;

export function findRecordBySlug(slug: RecordSlug): CatalogRecord {
  const found = CATALOG_RECORDS.find((item) => item.slug === slug);
  if (found) {
    return found;
  }
  const fallback = CATALOG_RECORDS[0];
  if (!fallback) {
    throw new Error("Catalog is empty");
  }
  return fallback;
}
