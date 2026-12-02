import type { CursorCaptionController } from "../chrome/cursorCaption";
import { iconPause, iconPlay } from "../chrome/icons";
import type { Route } from "../core/router";
import { RELEASE_LOG, TICKER_HEADLINES } from "../data/releases";
import type { ViewHandle } from "./homeView";

const ECHO_COLORS: readonly string[] = [
  "#7b61b8",
  "#4c7cc4",
  "#58a4b0",
  "#6ca684",
  "#c6b858",
  "#e28c44",
  "#e8554a",
];

export function mountWatchView(
  container: HTMLElement,
  onNavigate: (route: Route) => void,
  cursor: CursorCaptionController,
): ViewHandle {
  let paused = false;
  let activeIdx = 0;
  let offsetX = 0;
  let offsetY = 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const echoLayers = ECHO_COLORS.map(
    (color, i) =>
      `<span class="nw-echo-layer" data-echo-idx="${i}" style="--echo-color:${color}; --echo-step:${ECHO_COLORS.length - i}" aria-hidden="true">RELEASE WATCH</span>`,
  ).join("");

  const channelBtns = RELEASE_LOG.map(
    (entry, idx) =>
      `<button type="button" class="nw-ch-btn" data-ch-idx="${idx}" aria-pressed="${idx === 0 ? "true" : "false"}">CH 0${idx + 1} · ${entry.version}</button>`,
  ).join("");

  const tickerContent = TICKER_HEADLINES.map((line) => `<span>${line} &bull;</span>`).join("");

  container.innerHTML = `
    <section class="nw-stage" data-nw-screen aria-label="Release Watch broadcast studio">
      <div class="nw-center">
        <div class="nw-echo-stack" data-echo-stack>
          ${echoLayers}
          <h1 class="nw-echo-top">RELEASE WATCH</h1>
        </div>

        <div class="nw-chyron" aria-live="polite">
          <div class="nw-chyron-head">
            <span class="watch-status">
              <span class="rec-dot" aria-hidden="true"></span>
              <span data-nw-ver></span>
            </span>
            <span class="tabular" data-nw-date></span>
          </div>
          <p class="nw-chyron-headline" data-nw-headline></p>
          <p class="nw-chyron-detail" data-nw-detail></p>
          <div class="nw-chyron-bar">
            <div class="nw-ch-strip" role="group" aria-label="Select release dispatch">${channelBtns}</div>
            <div class="nw-chyron-actions">
              <button type="button" class="crt-action" data-toggle-ticker aria-pressed="false">
                ${iconPause()}<span>PAUSE TICKER</span>
              </button>
              <button type="button" class="crt-action crt-action--primary" data-go-download>GET v2026.11.24-2</button>
            </div>
          </div>
        </div>
      </div>

      <div class="nw-edge-ticker" data-ticker-wrap aria-label="Breaking release headlines">
        <div class="nw-ticker-track">
          ${tickerContent}
          ${tickerContent}
        </div>
      </div>
    </section>
  `;

  const screen = container.querySelector<HTMLElement>("[data-nw-screen]");
  const echoStack = container.querySelector<HTMLElement>("[data-echo-stack]");
  const verEl = container.querySelector<HTMLElement>("[data-nw-ver]");
  const dateEl = container.querySelector<HTMLElement>("[data-nw-date]");
  const headlineEl = container.querySelector<HTMLElement>("[data-nw-headline]");
  const detailEl = container.querySelector<HTMLElement>("[data-nw-detail]");
  const chBtns = [...container.querySelectorAll<HTMLButtonElement>("[data-ch-idx]")];
  const toggleBtn = container.querySelector<HTMLButtonElement>("[data-toggle-ticker]");
  const tickerWrap = container.querySelector<HTMLElement>("[data-ticker-wrap]");
  const dlBtn = container.querySelector<HTMLButtonElement>("[data-go-download]");

  const renderDispatch = (idx: number): void => {
    const entry = RELEASE_LOG[idx];
    if (!entry) return;
    activeIdx = idx;
    if (verEl) verEl.textContent = `CH 0${idx + 1} · ${entry.version}`;
    if (dateEl) dateEl.textContent = entry.date;
    if (headlineEl) headlineEl.textContent = entry.headline;
    if (detailEl) detailEl.textContent = entry.detail;
    for (let i = 0; i < chBtns.length; i += 1) {
      chBtns[i]?.setAttribute("aria-pressed", i === idx ? "true" : "false");
    }
  };

  const onMove = (ev: PointerEvent): void => {
    if (reducedMotion || !screen || !echoStack) return;
    const rect = screen.getBoundingClientRect();
    offsetX = ((ev.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    offsetY = ((ev.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    echoStack.style.setProperty("--ex", `${(offsetX * 5.2).toFixed(2)}px`);
    echoStack.style.setProperty("--ey", `${(2.8 + offsetY * 3.4).toFixed(2)}px`);
  };

  const onChClick = (ev: MouseEvent): void => {
    const btn = ev.currentTarget;
    if (!(btn instanceof HTMLButtonElement)) return;
    const idx = Number(btn.dataset["chIdx"]);
    if (!Number.isNaN(idx) && idx !== activeIdx) renderDispatch(idx);
  };

  const onToggleTicker = (): void => {
    paused = !paused;
    tickerWrap?.classList.toggle("is-paused", paused);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      toggleBtn.innerHTML = `${paused ? iconPlay() : iconPause()}<span>${paused ? "RESUME TICKER" : "PAUSE TICKER"}</span>`;
    }
  };

  const onDl = (): void => onNavigate({ kind: "download" });
  const onEchoEnter = (): void => cursor.set("[TUNE SIGNAL]");
  const onEchoLeave = (): void => cursor.clear();

  for (const btn of chBtns) btn.addEventListener("click", onChClick);
  toggleBtn?.addEventListener("click", onToggleTicker);
  dlBtn?.addEventListener("click", onDl);
  screen?.addEventListener("pointermove", onMove);
  echoStack?.addEventListener("mouseenter", onEchoEnter);
  echoStack?.addEventListener("mouseleave", onEchoLeave);

  renderDispatch(0);

  return {
    dispose: () => {
      cursor.clear();
      for (const btn of chBtns) btn.removeEventListener("click", onChClick);
      toggleBtn?.removeEventListener("click", onToggleTicker);
      dlBtn?.removeEventListener("click", onDl);
      screen?.removeEventListener("pointermove", onMove);
      echoStack?.removeEventListener("mouseenter", onEchoEnter);
      echoStack?.removeEventListener("mouseleave", onEchoLeave);
    },
  };
}
