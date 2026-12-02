import { renderBlindSleeveMaskedSvg, renderBlindSleeveRevealedSvg } from "../art/sleeveArt";
import type { CursorCaptionController } from "../chrome/cursorCaption";
import { iconArrow, iconFlip, iconPause, iconPlay } from "../chrome/icons";
import { BlindListenAudioEngine } from "../core/audioEngine";
import { BLIND_RECORDS } from "../data/blindCrates";
import type { ViewHandle } from "./homeView";

export function mountBlindListenView(
  container: HTMLElement,
  cursor: CursorCaptionController,
): ViewHandle {
  const engine = new BlindListenAudioEngine();
  let trackIdx = 0;
  let revealed = false;
  let playing = false;
  let elapsedSec = 0;
  let elapsedTimer: number | null = null;
  let scopeRaf = 0;
  const waveBuffer = new Uint8Array(new ArrayBuffer(128));

  const currentRecord = () => {
    const rec = BLIND_RECORDS[trackIdx];
    if (!rec) {
      throw new Error("Blind record missing");
    }
    return rec;
  };

  container.innerHTML = `
    <article class="channel-pad" aria-label="Blind Listen 128k Crate Deck">
      <div class="blind-grid">
        <div class="blind-sleeve-wrap">
          <div class="flip-scene" data-blind-scene>
            <div class="flip-disc" aria-hidden="true"></div>
            <div class="flip-card">
              <div class="flip-face" data-blind-front></div>
              <div class="flip-face flip-face--back" data-blind-back></div>
            </div>
          </div>
          <p class="bracket-label" data-blind-status>FACE-DOWN · LISTEN BEFORE LOOKING</p>
        </div>

        <section class="blind-deck" aria-label="Listening deck controls">
          <div class="deck-head">
            <span class="watch-status">
              <span class="rec-dot" aria-hidden="true"></span>
              <span data-slot-label>BLIND LISTEN · 01/10</span>
            </span>
            <span class="tabular" data-deck-timer>00:00 · 128K COPY</span>
          </div>

          <div>
            <h1 class="dossier-title">Blind Listen Deck</h1>
            <p class="dossier-lead">
              Hear up to ten records a day with tags stripped before turning the sleeve over. Audio
              stays silent until you press Play; each crate groove synthesizes live in your browser.
            </p>
          </div>

          <div class="scope-frame">
            <canvas class="scope-canvas" width="560" height="112" data-scope aria-label="Audio phosphor oscilloscope"></canvas>
          </div>

          <div class="deck-controls">
            <button type="button" class="crt-action crt-action--primary" data-play-btn aria-pressed="false">
              ${iconPlay()}<span>PLAY RECORD</span>
            </button>
            <button type="button" class="crt-action" data-turn-btn aria-pressed="false">
              ${iconFlip()}<span>TURN SLEEVE OVER</span>
            </button>
            <button type="button" class="crt-action" data-next-btn>
              <span>NEXT RECORD</span>${iconArrow("right")}
            </button>
          </div>

          <div class="blind-reveal" data-reveal-box aria-live="polite"></div>
        </section>
      </div>
    </article>
  `;

  const scene = container.querySelector<HTMLElement>("[data-blind-scene]");
  const frontEl = container.querySelector<HTMLElement>("[data-blind-front]");
  const backEl = container.querySelector<HTMLElement>("[data-blind-back]");
  const statusEl = container.querySelector<HTMLElement>("[data-blind-status]");
  const slotEl = container.querySelector<HTMLElement>("[data-slot-label]");
  const timerEl = container.querySelector<HTMLElement>("[data-deck-timer]");
  const playBtn = container.querySelector<HTMLButtonElement>("[data-play-btn]");
  const turnBtn = container.querySelector<HTMLButtonElement>("[data-turn-btn]");
  const nextBtn = container.querySelector<HTMLButtonElement>("[data-next-btn]");
  const revealBox = container.querySelector<HTMLElement>("[data-reveal-box]");
  const scopeCanvas = container.querySelector<HTMLCanvasElement>("[data-scope]");
  const scopeCtx = scopeCanvas?.getContext("2d") ?? null;

  const updateTimer = (): void => {
    const mm = String(Math.floor(elapsedSec / 60)).padStart(2, "0");
    const ss = String(elapsedSec % 60).padStart(2, "0");
    if (timerEl) {
      timerEl.textContent = `${mm}:${ss} · 128K COPY`;
    }
  };

  const renderReveal = (): void => {
    const rec = currentRecord();
    if (!revealBox) {
      return;
    }
    if (!revealed) {
      revealBox.innerHTML = `
        <p class="bracket-label">[SLEEVE MASKED]</p>
        <h2>Unidentified Crate Pressing (${rec.slotLabel})</h2>
        <p class="blind-note">Press Play Record to audition the groove first, then press Turn Sleeve Over to inspect artist, BPM, Camelot key, and crate note.</p>
      `;
      return;
    }
    revealBox.innerHTML = `
      <p class="bracket-label">[SLEEVE REVEALED · ${rec.catalogCode}]</p>
      <h2>${rec.title} — ${rec.artist}</h2>
      <div class="blind-specs">
        <span>${rec.bpm} BPM</span>
        <span>CAMELOT ${rec.camelot} (${rec.musicalKey})</span>
        <span>${rec.label} · ${rec.city} (${rec.year})</span>
      </div>
      <p class="blind-note">${rec.crateNote}</p>
    `;
  };

  const syncPlayButton = (): void => {
    if (!playBtn) {
      return;
    }
    playBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    playBtn.innerHTML = `${playing ? iconPause() : iconPlay()}<span>${playing ? "PAUSE DECK" : "PLAY RECORD"}</span>`;
    scene?.classList.toggle("is-pulled", playing);
  };

  const syncRecordUi = (): void => {
    const rec = currentRecord();
    if (frontEl) {
      frontEl.innerHTML = renderBlindSleeveMaskedSvg(rec);
    }
    if (backEl) {
      backEl.innerHTML = renderBlindSleeveRevealedSvg(rec);
    }
    if (slotEl) {
      slotEl.textContent = `BLIND LISTEN · ${rec.slotLabel}`;
    }
    if (statusEl) {
      statusEl.textContent = revealed
        ? `REVEALED · ${rec.artist.toUpperCase()} — ${rec.title.toUpperCase()}`
        : "FACE-DOWN · LISTEN BEFORE LOOKING";
    }
    scene?.classList.toggle("is-flipped", revealed);
    turnBtn?.setAttribute("aria-pressed", revealed ? "true" : "false");
    if (turnBtn) {
      turnBtn.innerHTML = `${iconFlip()}<span>${revealed ? "HIDE SLEEVE" : "TURN SLEEVE OVER"}</span>`;
    }
    renderReveal();
    updateTimer();
  };

  const drawScope = (): void => {
    if (scopeCtx && scopeCanvas) {
      const w = scopeCanvas.width;
      const h = scopeCanvas.height;
      scopeCtx.fillStyle = "#0c0c0b";
      scopeCtx.fillRect(0, 0, w, h);

      scopeCtx.strokeStyle = "rgba(236, 233, 225, 0.12)";
      scopeCtx.lineWidth = 1;
      scopeCtx.beginPath();
      scopeCtx.moveTo(0, h / 2);
      scopeCtx.lineTo(w, h / 2);
      scopeCtx.stroke();

      const live = engine.readWaveform(waveBuffer);
      scopeCtx.strokeStyle = live ? "#ece9e1" : "rgba(236, 233, 225, 0.38)";
      scopeCtx.lineWidth = 1.6;
      scopeCtx.beginPath();
      const slice = w / waveBuffer.length;
      for (let i = 0; i < waveBuffer.length; i += 1) {
        const sample = (waveBuffer[i] ?? 128) / 128 - 1;
        const x = i * slice;
        const y = h / 2 + sample * (h * 0.42);
        if (i === 0) {
          scopeCtx.moveTo(x, y);
        } else {
          scopeCtx.lineTo(x, y);
        }
      }
      scopeCtx.stroke();

      if (live) {
        scopeCtx.fillStyle = "#e8554a";
        scopeCtx.fillRect(w - 14, 10, 6, 6);
      }
    }
    scopeRaf = window.requestAnimationFrame(drawScope);
  };

  const stopPlayback = (): void => {
    engine.stop();
    playing = false;
    if (elapsedTimer !== null) {
      window.clearInterval(elapsedTimer);
      elapsedTimer = null;
    }
    syncPlayButton();
  };

  const onPlayClick = async (): Promise<void> => {
    if (playing) {
      stopPlayback();
      return;
    }
    const ok = await engine.start(currentRecord().groove);
    playing = ok;
    if (ok && elapsedTimer === null) {
      elapsedTimer = window.setInterval(() => {
        elapsedSec += 1;
        updateTimer();
      }, 1000);
    } else if (!ok && statusEl) {
      statusEl.textContent = "AUDIO BLOCKED BY BROWSER — CLICK PLAY AGAIN";
    }
    syncPlayButton();
  };

  const onPlayEvent = (): void => { void onPlayClick(); };
  const onTurnClick = (): void => { revealed = !revealed; syncRecordUi(); };
  const onSceneClick = (): void => onTurnClick();
  const onSceneEnter = (): void => cursor.set(revealed ? "[HIDE SLEEVE]" : "[TURN OVER]");
  const onSceneLeave = (): void => cursor.clear();

  const onNextClick = (): void => {
    const wasPlaying = playing;
    stopPlayback();
    trackIdx = (trackIdx + 1) % BLIND_RECORDS.length;
    revealed = false;
    elapsedSec = 0;
    syncRecordUi();
    if (wasPlaying) void onPlayClick();
  };

  scene?.addEventListener("click", onSceneClick);
  scene?.addEventListener("mouseenter", onSceneEnter);
  scene?.addEventListener("mouseleave", onSceneLeave);
  playBtn?.addEventListener("click", onPlayEvent);
  turnBtn?.addEventListener("click", onTurnClick);
  nextBtn?.addEventListener("click", onNextClick);

  syncRecordUi();
  syncPlayButton();
  scopeRaf = window.requestAnimationFrame(drawScope);

  return {
    dispose: () => {
      cursor.clear();
      window.cancelAnimationFrame(scopeRaf);
      if (elapsedTimer !== null) {
        window.clearInterval(elapsedTimer);
      }
      engine.dispose();
      scene?.removeEventListener("click", onSceneClick);
      scene?.removeEventListener("mouseenter", onSceneEnter);
      scene?.removeEventListener("mouseleave", onSceneLeave);
      playBtn?.removeEventListener("click", onPlayEvent);
      turnBtn?.removeEventListener("click", onTurnClick);
      nextBtn?.removeEventListener("click", onNextClick);
    },
  };
}
