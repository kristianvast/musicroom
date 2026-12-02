import { renderArtifactCardSvg, type ArtifactId } from "../art/aboutArtifacts";
import { renderAboutSleeveBackSvg, renderAboutSleeveFrontSvg } from "../art/sleeveArt";
import type { CursorCaptionController } from "../chrome/cursorCaption";
import { iconDisc, iconFlip } from "../chrome/icons";
import type { Route } from "../core/router";
import type { ViewHandle } from "./homeView";

const ARTIFACT_IDS: ReadonlySet<string> = new Set<ArtifactId>([
  "paper-ink",
  "green-room",
  "sandbox",
  "blind-copy",
  "agpl",
  "removed-safe",
]);

function isArtifactId(value: string): value is ArtifactId {
  return ARTIFACT_IDS.has(value);
}

export function mountAboutView(
  container: HTMLElement,
  onNavigate: (route: Route) => void,
  cursor: CursorCaptionController,
): ViewHandle {
  let pulled = true;
  let spinDeg = 0;
  let spinTarget = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragStartDeg = 0;
  let dragMoved = 0;
  let rafId = 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  container.innerHTML = `
    <article class="channel-pad about-arc-wrap" aria-label="About The Music Room">
      <div class="about-center-sleeve">
        <div class="flip-scene is-pulled" data-flip-scene>
          <div class="flip-disc" aria-hidden="true"></div>
          <div class="flip-card flip-card--3d" data-spin-card>
            <div class="flip-face">${renderAboutSleeveFrontSvg()}</div>
            <div class="flip-face flip-face--back">${renderAboutSleeveBackSvg()}</div>
            <div class="flip-spine flip-spine--left" aria-hidden="true">MR-000 · THE MUSIC ROOM</div>
            <div class="flip-spine flip-spine--right" aria-hidden="true">GREEN ROOM EDITION · 2026</div>
          </div>
        </div>
        <div class="flip-controls flip-controls--row">
          <button type="button" class="crt-action" data-pull aria-pressed="true">
            ${iconDisc()}<span data-pull-label>PUSH DISC IN</span>
          </button>
          <button type="button" class="crt-action crt-action--primary" data-flip aria-pressed="false">
            ${iconFlip()}<span data-flip-label>TURN SLEEVE OVER</span>
          </button>
        </div>
      </div>

      <header class="about-manifesto">
        <h1 class="about-manifesto-title">
          A place for your records, and a way into everyone else's.
        </h1>
        <p class="about-manifesto-sub">
          Open-source local-first desktop app for people who own music — files stay on your own
          laptop while twenty fellows pilot the shared rooms server at the Green Room residency.
        </p>
      </header>

      <div class="about-pair-grid">
        <section>
          <p class="bracket-label">[PRINCIPLES]</p>
          <ul class="editorial-list editorial-list--hover">
            <li><button type="button" class="artifact-row" data-artifact="paper-ink"><span class="ed-key">Paper &amp; Ink look [←]</span><span class="ed-val">Working document tokens</span></button></li>
            <li><button type="button" class="artifact-row" data-artifact="removed-safe"><span class="ed-key">Nothing deleted [←]</span><span class="ed-val">Parks in Removed folder</span></button></li>
            <li><span class="ed-key">Plain English</span><span class="ed-val">Short sentences, ordinary words</span></li>
            <li><span class="ed-key">No machine taste</span><span class="ed-val">Readable rules and weights only</span></li>
            <li><button type="button" class="artifact-row" data-artifact="agpl"><span class="ed-key">AGPL-3.0 licence [←]</span><span class="ed-val">Open source on GitHub</span></button></li>
          </ul>
        </section>

        <section>
          <p class="bracket-label">[HOW IT FITS TOGETHER]</p>
          <ul class="editorial-list editorial-list--hover">
            <li><button type="button" class="artifact-row" data-artifact="green-room"><span class="ed-key">Green Room pilot [←]</span><span class="ed-val">20 fellows · shared Mac</span></button></li>
            <li><button type="button" class="artifact-row" data-artifact="blind-copy"><span class="ed-key">Listening copies [←]</span><span class="ed-val">Tag-stripped 128k MP3</span></button></li>
            <li><button type="button" class="artifact-row" data-artifact="sandbox"><span class="ed-key">Plug-in sandbox [←]</span><span class="ed-val">Zero network, explicit wants</span></button></li>
            <li><span class="ed-key">Desktop app</span><span class="ed-val">Flask + SQLite at 127.0.0.1</span></li>
            <li><span class="ed-key">Borrowed files</span><span class="ed-val">Encrypted inside Music Room</span></li>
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

      <div class="about-cta-row">
        <button type="button" class="crt-action crt-action--primary" data-go-download>GET THE MUSIC ROOM</button>
        <button type="button" class="crt-action" data-go-blind>OPEN BLIND LISTEN DECK</button>
      </div>

      <div class="vhs-cert" data-artifact-popup aria-hidden="true"></div>
    </article>
  `;

  const scene = container.querySelector<HTMLElement>("[data-flip-scene]");
  const spinCard = container.querySelector<HTMLElement>("[data-spin-card]");
  const pullBtn = container.querySelector<HTMLButtonElement>("[data-pull]");
  const pullLabel = container.querySelector<HTMLElement>("[data-pull-label]");
  const flipBtn = container.querySelector<HTMLButtonElement>("[data-flip]");
  const flipLabel = container.querySelector<HTMLElement>("[data-flip-label]");
  const dlBtn = container.querySelector<HTMLButtonElement>("[data-go-download]");
  const blindBtn = container.querySelector<HTMLButtonElement>("[data-go-blind]");
  const popup = container.querySelector<HTMLElement>("[data-artifact-popup]");
  const artifactBtns = [...container.querySelectorAll<HTMLButtonElement>("[data-artifact]")];

  const syncFlipState = (): void => {
    const normalized = ((Math.round(spinTarget / 180) % 2) + 2) % 2;
    const showingBack = normalized === 1;
    flipBtn?.setAttribute("aria-pressed", showingBack ? "true" : "false");
    scene?.classList.toggle("is-flipped", showingBack);
    if (flipLabel) flipLabel.textContent = showingBack ? "SHOW FRONT COVER" : "TURN SLEEVE OVER";
  };

  const animateSpin = (): void => {
    if (reducedMotion || dragging) {
      spinDeg = spinTarget;
    } else {
      spinDeg += (spinTarget - spinDeg) * 0.14;
      if (Math.abs(spinTarget - spinDeg) < 0.15) spinDeg = spinTarget;
    }
    if (spinCard) {
      spinCard.style.transform = `rotateY(${spinDeg.toFixed(2)}deg)`;
    }
    rafId = window.requestAnimationFrame(animateSpin);
  };

  const onPull = (): void => {
    pulled = !pulled;
    scene?.classList.toggle("is-pulled", pulled);
    pullBtn?.setAttribute("aria-pressed", pulled ? "true" : "false");
    if (pullLabel) pullLabel.textContent = pulled ? "PUSH DISC IN" : "PULL DISC OUT";
  };

  const onFlip = (): void => {
    spinTarget = Math.round(spinTarget / 180) * 180 + 180;
    syncFlipState();
  };

  const onSceneDown = (ev: PointerEvent): void => {
    if (ev.button !== 0) return;
    dragging = true;
    dragStartX = ev.clientX;
    dragStartDeg = spinDeg;
    dragMoved = 0;
    cursor.set("[SPINNING 3D]");
  };

  const onWindowMove = (ev: PointerEvent): void => {
    if (!dragging) return;
    const dx = ev.clientX - dragStartX;
    dragMoved = Math.max(dragMoved, Math.abs(dx));
    spinTarget = dragStartDeg + dx * 0.72;
  };

  const onWindowUp = (): void => {
    if (!dragging) return;
    dragging = false;
    cursor.clear();
    if (dragMoved < 8) {
      onPull();
    } else {
      spinTarget = Math.round(spinTarget / 180) * 180;
      syncFlipState();
    }
  };

  const onSceneEnter = (): void => {
    if (!dragging) cursor.set("[DRAG SPIN · CLICK DISC]");
  };
  const onSceneLeave = (): void => {
    if (!dragging) cursor.clear();
  };

  const showArtifact = (btn: HTMLButtonElement): void => {
    const raw = btn.dataset["artifact"] ?? "";
    if (!popup || !isArtifactId(raw)) return;
    popup.innerHTML = renderArtifactCardSvg(raw);
    popup.classList.remove("is-in");
    void popup.offsetWidth;
    popup.classList.add("is-in");
    popup.setAttribute("aria-hidden", "false");
  };

  const hideArtifact = (): void => {
    popup?.classList.remove("is-in");
    popup?.setAttribute("aria-hidden", "true");
  };

  const onArtifactEnter = (ev: Event): void => {
    const btn = ev.currentTarget;
    if (btn instanceof HTMLButtonElement) showArtifact(btn);
  };

  for (const btn of artifactBtns) {
    btn.addEventListener("mouseenter", onArtifactEnter);
    btn.addEventListener("focus", onArtifactEnter);
    btn.addEventListener("mouseleave", hideArtifact);
    btn.addEventListener("blur", hideArtifact);
  }

  const onDl = (): void => onNavigate({ kind: "download" });
  const onBlind = (): void => onNavigate({ kind: "blind-listen" });

  pullBtn?.addEventListener("click", onPull);
  flipBtn?.addEventListener("click", onFlip);
  dlBtn?.addEventListener("click", onDl);
  blindBtn?.addEventListener("click", onBlind);
  scene?.addEventListener("pointerdown", onSceneDown);
  scene?.addEventListener("mouseenter", onSceneEnter);
  scene?.addEventListener("mouseleave", onSceneLeave);
  window.addEventListener("pointermove", onWindowMove);
  window.addEventListener("pointerup", onWindowUp);
  window.addEventListener("pointercancel", onWindowUp);

  rafId = window.requestAnimationFrame(animateSpin);

  return {
    dispose: () => {
      cursor.clear();
      window.cancelAnimationFrame(rafId);
      for (const btn of artifactBtns) {
        btn.removeEventListener("mouseenter", onArtifactEnter);
        btn.removeEventListener("focus", onArtifactEnter);
        btn.removeEventListener("mouseleave", hideArtifact);
        btn.removeEventListener("blur", hideArtifact);
      }
      pullBtn?.removeEventListener("click", onPull);
      flipBtn?.removeEventListener("click", onFlip);
      dlBtn?.removeEventListener("click", onDl);
      blindBtn?.removeEventListener("click", onBlind);
      scene?.removeEventListener("pointerdown", onSceneDown);
      scene?.removeEventListener("mouseenter", onSceneEnter);
      scene?.removeEventListener("mouseleave", onSceneLeave);
      window.removeEventListener("pointermove", onWindowMove);
      window.removeEventListener("pointerup", onWindowUp);
      window.removeEventListener("pointercancel", onWindowUp);
    },
  };
}
