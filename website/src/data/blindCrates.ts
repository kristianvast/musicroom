import type { GrooveRecipe } from "../core/audioEngine";

export type BlindRecord = {
  readonly slotLabel: string;
  readonly catalogCode: string;
  readonly title: string;
  readonly artist: string;
  readonly label: string;
  readonly city: string;
  readonly year: string;
  readonly bpm: number;
  readonly camelot: string;
  readonly musicalKey: string;
  readonly accent: string;
  readonly styleMotif: "rings" | "grid" | "steps" | "bars" | "horizon";
  readonly crateNote: string;
  readonly groove: GrooveRecipe;
};

export const BLIND_RECORDS: readonly BlindRecord[] = [
  {
    slotLabel: "01/10",
    catalogCode: "GR-BLIND-01",
    title: "North Wall Dub",
    artist: "Cian Ó Murchú",
    label: "Liffey Press",
    city: "Dublin",
    year: "2026",
    bpm: 118,
    camelot: "8A",
    musicalKey: "A Minor",
    accent: "#e8554a",
    styleMotif: "rings",
    crateNote: "Recorded live through a battered spring tank in Dublin 1. Deep sub pulse with dry vinyl dust on the tail.",
    groove: {
      id: "north-wall-dub",
      bpm: 118,
      rootHz: 55,
      chordRatios: [1, 1.189, 1.498],
      bassPattern: [1, 0, 0, 1, 0, 0, 1.335, 0, 1, 0, 0, 0, 1.189, 0, 0.891, 0],
      wave: "triangle",
      filterHz: 460,
      crackleLevel: 0.14,
    },
  },
  {
    slotLabel: "02/10",
    catalogCode: "GR-BLIND-02",
    title: "Wet Cobble Rhodes",
    artist: "Niamh & The Tape Unit",
    label: "Red Ink Tapes",
    city: "Cork",
    year: "2025",
    bpm: 96,
    camelot: "4A",
    musicalKey: "F Minor",
    accent: "#d4a656",
    styleMotif: "grid",
    crateNote: "Pulled from the late-night crate: slow minor seventh chords drifting over a steady four-on-the-floor brush kick.",
    groove: {
      id: "wet-cobble-rhodes",
      bpm: 96,
      rootHz: 43.65,
      chordRatios: [1, 1.189, 1.498, 1.782],
      bassPattern: [1, 0, 0, 0, 1.335, 0, 0, 1.189, 1, 0, 0, 0, 1.498, 0, 1.335, 0],
      wave: "sine",
      filterHz: 620,
      crackleLevel: 0.16,
    },
  },
  {
    slotLabel: "03/10",
    catalogCode: "GR-BLIND-03",
    title: "Basement 303 Study",
    artist: "Soraia V.",
    label: "Kiln Audio",
    city: "Glasgow",
    year: "2026",
    bpm: 126,
    camelot: "10A",
    musicalKey: "B Minor",
    accent: "#5c84c4",
    styleMotif: "steps",
    crateNote: "Single sawtooth line cut to a one-sided 12-inch. Works at 2am when the room shifts from warm-up to peak.",
    groove: {
      id: "basement-303",
      bpm: 126,
      rootHz: 61.74,
      chordRatios: [1, 1.5, 2],
      bassPattern: [1, 0, 1, 1.189, 0, 1, 1.498, 0, 1, 0, 1.335, 0, 1.189, 1, 0.891, 0],
      wave: "sawtooth",
      filterHz: 780,
      crackleLevel: 0.09,
    },
  },
  {
    slotLabel: "04/10",
    catalogCode: "GR-BLIND-04",
    title: "West Coast Drone",
    artist: "Máire & Colm",
    label: "Cliffs & Wires",
    city: "Galway",
    year: "2024",
    bpm: 84,
    camelot: "11B",
    musicalKey: "A Major",
    accent: "#6ca684",
    styleMotif: "horizon",
    crateNote: "Harmonium fifths doubled with a quiet tape loop from Connemara. No percussion rush — room tone does the work.",
    groove: {
      id: "west-coast-drone",
      bpm: 84,
      rootHz: 55,
      chordRatios: [1, 1.26, 1.498],
      bassPattern: [1, 0, 0, 0, 0, 0, 1.498, 0, 1, 0, 0, 0, 1.26, 0, 0, 0],
      wave: "triangle",
      filterHz: 390,
      crackleLevel: 0.18,
    },
  },
  {
    slotLabel: "05/10",
    catalogCode: "GR-BLIND-05",
    title: "Seinnteoir Test Pressing",
    artist: "Green Room Collective",
    label: "Music Room Exclusive",
    city: "Dublin",
    year: "2026",
    bpm: 112,
    camelot: "6A",
    musicalKey: "G Minor",
    accent: "#e8554a",
    styleMotif: "bars",
    crateNote: "Exclusive pressing from the builder residency. Tight low-mid swing built to test room acoustics and headphone decks.",
    groove: {
      id: "seinnteoir-pressing",
      bpm: 112,
      rootHz: 49,
      chordRatios: [1, 1.189, 1.498, 1.888],
      bassPattern: [1, 0, 1.498, 0, 1, 0, 0, 1.189, 1.335, 0, 0, 1, 0, 1.189, 0.891, 0],
      wave: "square",
      filterHz: 510,
      crackleLevel: 0.12,
    },
  },
] as const;
