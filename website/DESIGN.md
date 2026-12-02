# The Music Room — Standalone CRT Broadcast Website (`DESIGN.md`)

Design contract for `website/`, reverse-engineered from `https://www.arcmarumo.com/` (REA Evidence IDs `ev_625c1ab3...`, `ev_9763f6d9...`, `ev_52ae5f61...`) and adapted faithfully to **The Music Room** (`VERSION 2026.11.24-2`).

## 1. Visual Direction & Atmosphere

- **Faithful Dark CRT Broadcast Tube**: Full-viewport `#111111` phosphor canvas framed inside a subtle curved CRT bezel (`border-radius: 26px / 22px`, dark inner bevel vignette, upper-right soft glass reflection, hairline scanlines, slow rolling horizontal sync bar, subtle SVG fractalNoise grain).
- **Physical Media First**: Music Room's records live as tactile 12" vinyl sleeves arranged along a curved 3D arc; the active center sleeve slides a grooved vinyl record halfway out the top.
- **Monochrome Broadcast Discipline + One Red**: Warm cream ink (`#ece9e1`) and dimmed phosphor ink (`#ece9e1` at high readable alpha) on dark charcoal (`#111111`), with one red emphasis accent (`#e8554a` / `#ff3131`) reserved for active recording markers, emphasis words, and vinyl labels.
- **Live Phosphor B&W Switch**: `B&W [OFF]` / `B&W [ON]` toggles crisp monochrome CRT phosphor rendering (`data-bw="on"`).

## 2. Color Tokens (`src/styles/tokens.css`)

| Token | Value | Role |
|---|---|---|
| `--bg` | `#111111` | Primary CRT tube canvas |
| `--bg-deep` | `#080808` | Outer bezel surround |
| `--surface` | `#191816` | Elevated dossier / plate panel |
| `--surface-2` | `#22201d` | Interactive button / hover wash |
| `--ink` | `#ece9e1` | Primary warm paper ink (contrast > 15:1 on `--bg`) |
| `--ink-muted` | `#b8b3a8` | Secondary readable metadata (contrast > 8.5:1 on `--bg`) |
| `--ink-soft` | `#8f8a80` | Subtle timestamps / catalogue captions (contrast > 5.4:1 on `--bg`) |
| `--rule` | `rgba(236, 233, 225, 0.22)` | 1px hairlines, borders, dashed progress |
| `--rule-strong` | `rgba(236, 233, 225, 0.42)` | Active hairlines and control edges |
| `--red` | `#e8554a` | Single emphasis accent (REC dot, red ink highlight) |
| `--red-bright` | `#ff3131` | CRT broadcast peak accent |
| `--focus` | `#ece9e1` | High-contrast 2px `:focus-visible` ring |
| `--selection-bg` | `rgba(232, 85, 74, 0.32)` | Custom text selection wash |

## 3. Typography (`public/fonts/`, SIL OFL bundled offline)

- `--font-display`: `"Instrument Serif", Georgia, serif` — editorial display titles, sleeve titles, dossier headings, About headline.
- `--font-mono`: `"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace` — broadcast HUD, navigation, bracketed metadata (`[RECORD]`, `[SYSTEMS]`), timecode (`tabular-nums`), body reading copy.
- **Scale & Craft Floor**:
  - Display / Dossier Heading: `clamp(2.25rem, 4.2vw, 3.75rem)` (line-height `1.06`, tracking `-0.02em`)
  - Section H2: `clamp(1.5rem, 2.2vw, 2.15rem)` (line-height `1.18`)
  - H3: `1.125rem` (`18px`)
  - Body: `0.9375rem` (`15px`, desktop measure 62-72ch, line-height `1.6`)
  - HUD / Nav / Labels: `0.8125rem` (`13px` desktop, `12px` mobile, uppercase mono, `tabular-nums` for counters/clocks)
- **Intentional Reference Route Note**: Monospace UI chrome, bracketed metadata headers (`[RECORD]`, `[PRINCIPLES]`), and uppercase broadcast HUD labels are direct structural traits of the reverse-engineered `arcmarumo.com` reference and Music Room's own `docs/DESIGN.md`.

## 4. Layout Contracts (`Layout:` lines)

- **Shell (`crtShell.ts`)**: `Layout: full-viewport-crt-frame; header top fixed HUD (HOME + counter | Wordmark + Year | nav); main scrollable or locked stage inside inset CRT glass; footer bottom fixed HUD (clock + B&W switch | SOURCE + GITHUB); scroller = .crt-stage (per-view); zero horizontal page overflow at 390px and 1440px. Responsive HUD: tape counter and center tagline hide at <=960px and local clock hides at <=760px to keep mobile header/footer single-row without wrapping.`
- **Home (`/`)**: `Layout: locked-viewport-carousel; center 3D curved arc stage (.arc-stage) + bottom caption block (.arc-caption); scroller = none (wheel/drag/keys advance carousel).`
- **Dossier (`/work/:slug`)**: `Layout: split-editorial-showcase; left sticky/scrollable mono metadata & brief (42%) + right interactive UI plate showcase with plate switcher & dashed progress (58%); collapses to single vertical column at <=900px; scroller = .crt-stage.`
- **About (`/about`)**: `Layout: centered-3d-sleeve-with-editorial-columns; top interactive 3D-flippable sleeve with pull-disc & flip controls + two-column bracketed metadata grid below; collapses to 1 column at <=900px; scroller = .crt-stage.`
- **Release Watch (`/watch`)**: `Layout: broadcast-monitor-plus-ticker; central release ledger monitor + bottom continuous marquee ticker (.nw-ticker) with pause control; scroller = .crt-stage.`
- **Blind Listen (`/blind-listen`)**: `Layout: two-pane-listening-deck; left 3D face-down/flip-to-reveal record sleeve + right Web Audio deck with live phosphor oscilloscope canvas, transport controls, 01/10 daily counter, and revealed metadata; collapses to 1 column at <=900px; scroller = .crt-stage.`
- **Get It (`/download`)**: `Layout: editorial-download-grid; installer rows for Mac Apple Silicon, Mac Intel, Windows 10/11 + From Source command block with copy button; scroller = .crt-stage.`

## 5. Screen Brief & Required Content

- **Primary action**: Browse and open the Music Room record sleeves (Home: `Enter` / click centered sleeve; Blind Listen: `Play Record` / `Turn Sleeve Over`; Get It: `Download Latest Release`).
- **Information priorities 1-3**: (1) Immediate visual presence of The Music Room's physical record sleeves inside the CRT frame; (2) Real product capabilities (Your Room, Grúpaí, Record Shop, Public Rooms, Explore & Plug-ins, Paper & Ink); (3) Interactive proof via Blind Listen audio deck & direct download/source paths.
- **Left out on purpose**: Fake testimonials, invented user counts, promotional hype ("seamlessly", "effortlessly", "supercharge"), emoji icons, rounded SaaS gradients, nested cards-in-cards.

## 6. State Table

| View / Flow | State | Trigger | Visible UI | Next Action | Must Not Show |
|---|---|---|---|---|---|
| Boot | Loading | Initial mount (normal motion) | Tick-bar `LOADING ... 00..100` inside CRT | Auto-completes to active route (~650ms; instant on reduced motion) | Stuck loader after mount |
| Navigation | Channel Switch | Route click / `Enter` | Brief VHS static snow + tracking bands (~420ms; cross-fade on reduced motion) | Settles on target view, focus moves to view heading | Broken route or blank screen |
| Home Carousel | Idle / Dragging / Advancing | Drag, wheel, `ArrowLeft`/`ArrowRight`, side click | 6 sleeves on curved arc, active vinyl peeking out top, caption updates live | `Enter` or click center opens `/work/:slug` | Unreachable sleeves or text overlap |
| CRT HUD | B&W Off / On | Click `B&W [OFF]` | `data-bw="on"`, `aria-checked="true"`, monochrome phosphor filter | Click again restores color | Lost state on route switch |
| Blind Listen | Idle (Blind) | Initial mount | Masked kraft sleeve, `01/10`, silent audio (no autoplay), flat phosphor line | Click `Play Record` | Auto-playing sound |
| Blind Listen | Playing (Blind) | Click `Play Record` | Web Audio groove active, live animated oscilloscope, running timer | `Pause`, `Turn Sleeve Over`, `Next Record` | Frozen visualizer while playing |
| Blind Listen | Revealed | Click `Turn Sleeve Over` | 3D flip reveals bespoke sleeve art, artist, title, BPM, Camelot key, note | `Next Record` resets next record to blind state | Truncated or overlapping sleeve text |
| About Sleeve | Closed / Pulled / Flipped | Click sleeve or action buttons | Vinyl disc slides out; 3D Y-rotation reveals back cover tracklist & barcode | Toggle again | Clipped 3D backface |

## 7. Motion & Reduced-Motion Contract

- All transitions use compositor properties (`transform`, `opacity`, `clip-path`).
- `prefers-reduced-motion: reduce`: disables boot animation delay, channel static flicker, scanline roll, chromatic hover jitter, and marquee auto-scroll; replaces 3D moves with clean cross-fades while preserving all interactive states and audio playback.
