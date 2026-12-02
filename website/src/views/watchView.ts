import { iconPause, iconPlay } from "../chrome/icons";
import type { Route } from "../core/router";
import { RELEASE_LOG, TICKER_HEADLINES } from "../data/releases";
import type { ViewHandle } from "./homeView";

export function mountWatchView(
  container: HTMLElement,
  onNavigate: (route: Route) => void,
): ViewHandle {
  let paused = false;

  const rowsMarkup = RELEASE_LOG.map(
    (entry) => `
      <div class="release-row">
        <span class="release-tag">${entry.version}</span>
        <div class="release-summary">
          <strong>${entry.headline}.</strong> ${entry.detail}
        </div>
        <span class="release-date">${entry.date}</span>
      </div>
    `,
  ).join("");

  const tickerContent = TICKER_HEADLINES.map((line) => `<span>${line} &bull;</span>`).join("");

  container.innerHTML = `
    <article class="channel-pad" aria-label="Release Watch broadcast">
      <div class="watch-grid">
        <section class="watch-banner">
          <div class="deck-head">
            <span class="watch-status">
              <span class="rec-dot" aria-hidden="true"></span>
              <span>RELEASE WATCH · GREEN ROOM PILOT</span>
            </span>
            <button type="button" class="crt-action" data-toggle-ticker aria-pressed="false">
              ${iconPause()}<span data-ticker-label>PAUSE TICKER</span>
            </button>
          </div>
          <h1 class="dossier-title">Tagged releases and residency dispatches.</h1>
          <p class="dossier-lead">
            Every approved build goes out as a tagged release with previous versions kept ready for
            rollback. The test suite runs in parallel offline subprocesses on every pull request.
          </p>
          <div class="release-rows">
            ${rowsMarkup}
          </div>
          <div class="dossier-actions">
            <button type="button" class="crt-action crt-action--primary" data-go-download>DOWNLOAD v2026.11.24-2</button>
            <button type="button" class="crt-action" data-go-blind>OPEN BLIND LISTEN DECK</button>
          </div>
        </section>
      </div>
    </article>

    <div class="nw-ticker-wrap" data-ticker-wrap aria-label="Release headlines ticker">
      <div class="nw-ticker-track">
        ${tickerContent}
        ${tickerContent}
      </div>
    </div>
  `;

  const toggleBtn = container.querySelector<HTMLButtonElement>("[data-toggle-ticker]");
  const tickerWrap = container.querySelector<HTMLElement>("[data-ticker-wrap]");
  const dlBtn = container.querySelector<HTMLButtonElement>("[data-go-download]");
  const blindBtn = container.querySelector<HTMLButtonElement>("[data-go-blind]");

  const onToggleTicker = (): void => {
    paused = !paused;
    tickerWrap?.classList.toggle("is-paused", paused);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
      toggleBtn.innerHTML = `${paused ? iconPlay() : iconPause()}<span data-ticker-label>${paused ? "RESUME TICKER" : "PAUSE TICKER"}</span>`;
    }
  };

  const onDl = (): void => onNavigate({ kind: "download" });
  const onBlind = (): void => onNavigate({ kind: "blind-listen" });

  toggleBtn?.addEventListener("click", onToggleTicker);
  dlBtn?.addEventListener("click", onDl);
  blindBtn?.addEventListener("click", onBlind);

  return {
    dispose: () => {
      toggleBtn?.removeEventListener("click", onToggleTicker);
      dlBtn?.removeEventListener("click", onDl);
      blindBtn?.removeEventListener("click", onBlind);
    },
  };
}
