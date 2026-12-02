import { renderAboutSleeveBackSvg, renderAboutSleeveFrontSvg } from "../art/sleeveArt";
import { iconDisc, iconFlip } from "../chrome/icons";
import type { Route } from "../core/router";
import type { ViewHandle } from "./homeView";

export function mountAboutView(
  container: HTMLElement,
  onNavigate: (route: Route) => void,
): ViewHandle {
  let pulled = true;
  let flipped = false;

  container.innerHTML = `
    <article class="channel-pad" aria-label="About The Music Room">
      <div class="about-top">
        <div class="flip-stage">
          <div class="flip-scene is-pulled" data-flip-scene>
            <div class="flip-disc" aria-hidden="true"></div>
            <div class="flip-card">
              <div class="flip-face">${renderAboutSleeveFrontSvg()}</div>
              <div class="flip-face flip-face--back">${renderAboutSleeveBackSvg()}</div>
            </div>
          </div>
          <div class="flip-controls">
            <button type="button" class="crt-action" data-pull aria-pressed="true">
              ${iconDisc()}<span data-pull-label>PUSH DISC IN</span>
            </button>
            <button type="button" class="crt-action crt-action--primary" data-flip aria-pressed="false">
              ${iconFlip()}<span data-flip-label>TURN SLEEVE OVER</span>
            </button>
          </div>
        </div>

        <div>
          <p class="bracket-label">[THE MUSIC ROOM · ABOUT]</p>
          <h1 class="dossier-title">A place for your records, and a way into everyone else's.</h1>
          <p class="dossier-lead">
            The Music Room is an open-source desktop app for people who own music. Your files stay on
            your own laptop as a room of records you can arrange, tag, and play without an algorithm
            deciding what sounds like what. Beside your room sits a shared rooms server where artists,
            labels, shops, venues, and listeners put up public rooms, lend and sell records, and find
            music like a physical record shop.
          </p>
          <p class="dossier-lead">
            Twenty fellows are trying it first at the Green Room builder residency, with the server
            running on one Mac on the residency Wi-Fi and all money set to play money.
          </p>
          <div class="dossier-actions">
            <button type="button" class="crt-action crt-action--primary" data-go-download>GET THE MUSIC ROOM</button>
            <button type="button" class="crt-action" data-go-blind>OPEN BLIND LISTEN DECK</button>
          </div>
        </div>
      </div>

      <div class="about-columns">
        <section>
          <p class="bracket-label">[PRINCIPLES]</p>
          <ul class="editorial-list">
            <li><span class="ed-key">Plain English</span><span class="ed-val">Short sentences, ordinary words</span></li>
            <li><span class="ed-key">No machine taste</span><span class="ed-val">Readable rules and weights only</span></li>
            <li><span class="ed-key">Nothing deleted for real</span><span class="ed-val">Files park in Removed folder</span></li>
            <li><span class="ed-key">Unplugged drives rest</span><span class="ed-val">Records stay resting, never dropped</span></li>
            <li><span class="ed-key">Licence</span><span class="ed-val">AGPL-3.0 open source</span></li>
          </ul>
        </section>

        <section>
          <p class="bracket-label">[HOW IT FITS TOGETHER]</p>
          <ul class="editorial-list">
            <li><span class="ed-key">Desktop app</span><span class="ed-val">Flask + SQLite at 127.0.0.1</span></li>
            <li><span class="ed-key">Rooms server</span><span class="ed-val">Shared Mac (gr_server.py)</span></li>
            <li><span class="ed-key">Listening copies</span><span class="ed-val">Tag-stripped 128 kbps MP3</span></li>
            <li><span class="ed-key">Borrowed files</span><span class="ed-val">Encrypted inside Music Room</span></li>
            <li><span class="ed-key">Plug-in sandbox</span><span class="ed-val">Zero network, explicit wants</span></li>
          </ul>
        </section>

        <section>
          <p class="bracket-label">[HOUSE RULES]</p>
          <ul class="editorial-list">
            <li><span class="ed-key">One account each</span><span class="ed-val">Everyone starts as a listener</span></li>
            <li><span class="ed-key">Declared rights</span><span class="ed-val">Upload only music you own rights to</span></li>
            <li><span class="ed-key">Manual review</span><span class="ed-val">Every listing and report is checked</span></li>
            <li><span class="ed-key">Sealed rooms</span><span class="ed-val">Music Room or licensed players only</span></li>
          </ul>
        </section>

        <section>
          <p class="bracket-label">[JOIN IN]</p>
          <ul class="editorial-list">
            <li><span class="ed-key">Build a plug-in</span><span class="ed-val">Copy plugins/thread or plugins/shelves</span></li>
            <li><span class="ed-key">Design a theme</span><span class="ed-val">Export JSON tokens, edit, re-import</span></li>
            <li><span class="ed-key">Send a fix</span><span class="ed-val">venv/bin/python tools/run_tests.py</span></li>
            <li><span class="ed-key">Repository</span><span class="ed-val"><a href="https://github.com/Dbreen101/musicroom" target="_blank" rel="noopener noreferrer">Dbreen101/musicroom</a></span></li>
          </ul>
        </section>
      </div>
    </article>
  `;

  const scene = container.querySelector<HTMLElement>("[data-flip-scene]");
  const pullBtn = container.querySelector<HTMLButtonElement>("[data-pull]");
  const pullLabel = container.querySelector<HTMLElement>("[data-pull-label]");
  const flipBtn = container.querySelector<HTMLButtonElement>("[data-flip]");
  const flipLabel = container.querySelector<HTMLElement>("[data-flip-label]");
  const dlBtn = container.querySelector<HTMLButtonElement>("[data-go-download]");
  const blindBtn = container.querySelector<HTMLButtonElement>("[data-go-blind]");

  const onPull = (): void => {
    pulled = !pulled;
    scene?.classList.toggle("is-pulled", pulled);
    pullBtn?.setAttribute("aria-pressed", pulled ? "true" : "false");
    if (pullLabel) {
      pullLabel.textContent = pulled ? "PUSH DISC IN" : "PULL DISC OUT";
    }
  };

  const onFlip = (): void => {
    flipped = !flipped;
    scene?.classList.toggle("is-flipped", flipped);
    flipBtn?.setAttribute("aria-pressed", flipped ? "true" : "false");
    if (flipLabel) {
      flipLabel.textContent = flipped ? "SHOW FRONT COVER" : "TURN SLEEVE OVER";
    }
  };

  const onDl = (): void => onNavigate({ kind: "download" });
  const onBlind = (): void => onNavigate({ kind: "blind-listen" });

  pullBtn?.addEventListener("click", onPull);
  flipBtn?.addEventListener("click", onFlip);
  dlBtn?.addEventListener("click", onDl);
  blindBtn?.addEventListener("click", onBlind);

  return {
    dispose: () => {
      pullBtn?.removeEventListener("click", onPull);
      flipBtn?.removeEventListener("click", onFlip);
      dlBtn?.removeEventListener("click", onDl);
      blindBtn?.removeEventListener("click", onBlind);
    },
  };
}
