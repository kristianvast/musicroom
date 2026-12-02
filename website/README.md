# The Music Room — Standalone Website

Standalone Vite + TypeScript showcase site for **The Music Room**, built with a dark CRT broadcast frame inspired by the reverse-engineered architecture of `arcmarumo.com`.

## Commands

```bash
cd website
bun install
bun run dev        # local dev server on http://127.0.0.1:5173
bun run typecheck  # strict TypeScript check (tsc --noEmit)
bun test           # pure unit tests (carousel math, router, OS/timecode)
bun run build      # production static build in website/dist/
bun run preview    # serve website/dist/ on http://127.0.0.1:4173
```

## Channels

- **Home (`#/`)**: 3D curved arc carousel of 6 Music Room record sleeves (drag, wheel, `ArrowLeft`/`ArrowRight`, `Enter`, click-to-center, active vinyl peeking out).
- **Record Dossiers (`#/work/<slug>`)**: Split-screen editorial dossier with bespoke UI plates.
- **About (`#/about`)**: Interactive 3D-flippable Music Room sleeve plus Principles, Architecture, House Rules, and Join In.
- **Release Watch (`#/watch`)**: Tagged release ledger and pausable broadcast headline ticker.
- **Blind Listen (`#/blind-listen`)**: Interactive Web Audio procedural crate deck with live phosphor oscilloscope, `01/10` counter, and turn-sleeve-over reveal.
- **Get It (`#/download`)**: Ready-made installers (Apple Silicon, Intel Mac, Windows) and copyable from-source setup commands.
