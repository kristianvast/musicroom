export type ReleaseEntry = {
  readonly version: string;
  readonly date: string;
  readonly headline: string;
  readonly detail: string;
};

export const RELEASE_LOG: readonly ReleaseEntry[] = [
  {
    version: "v2026.11.24-2",
    date: "NOV 2026",
    headline: "Exclusive records",
    detail: "Records marked exclusive to The Music Room stay playable inside your deck without ever being handed over as a loose file.",
  },
  {
    version: "v2026.11.24",
    date: "NOV 2026",
    headline: "Digital artists",
    detail: "A new account kind alongside listeners, artists, labels, shops, and venues — with works to display and sell inside public rooms.",
  },
  {
    version: "v2026.11.23-3",
    date: "NOV 2026",
    headline: "Brought-home records & per-grúpa looks",
    detail: "Borrowed and bought records drop straight into your cue and grúpaí, and each grúpa can carry its own visual layout.",
  },
  {
    version: "v2026.11.23-2",
    date: "NOV 2026",
    headline: "Self-updating desktop app",
    detail: "One press on Update now pulls a tagged release while keeping previous builds ready for instant rollback.",
  },
  {
    version: "v2026.11.21-2",
    date: "NOV 2026",
    headline: "The fellows' release",
    detail: "Twenty fellows at the Green Room builder residency start running the rooms server on local Wi-Fi with fada-safe names and a streamlined start.",
  },
] as const;

export const TICKER_HEADLINES: readonly string[] = [
  "RELEASE v2026.11.24-2 · EXCLUSIVE RECORDS LIVE IN THE MUSIC ROOM",
  "GREEN ROOM BUILDER RESIDENCY · 20 FELLOWS ON LOCAL WI-FI WITH PLAY MONEY",
  "DIGITAL ARTISTS ACCOUNTS · WORKS TO SHOW AND SELL IN PUBLIC ROOMS",
  "GRÚPAÍ · EACH PLAYLIST NOW CARRIES ITS OWN VISUAL LOOK",
  "BLIND LISTEN · UP TO TEN 128K LISTENING COPIES A DAY BEFORE TURNING THE SLEEVE",
  "ZERO MACHINE TASTE · READABLE RSS KEYWORD WEIGHTS + ZERO-NETWORK PLUG-INS",
  "OPEN SOURCE UNDER AGPL-3.0 · LOCAL MP3 & FLAC FILES NEVER LEAVE YOUR LAPTOP",
] as const;
