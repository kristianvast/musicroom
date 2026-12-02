import { renderDossierPlateSvg } from "../art/dossierPlates";
import { iconArrow } from "../chrome/icons";
import type { RecordSlug, Route } from "../core/router";
import { CATALOG_RECORDS, findRecordBySlug } from "../data/catalog";
import type { ViewHandle } from "./homeView";

export function mountDossierView(
  container: HTMLElement,
  slug: RecordSlug,
  onNavigate: (route: Route) => void,
): ViewHandle {
  const record = findRecordBySlug(slug);
  const currentIdx = CATALOG_RECORDS.findIndex((item) => item.slug === record.slug);
  const nextRecord = CATALOG_RECORDS[(currentIdx + 1) % CATALOG_RECORDS.length] ?? record;
  let plateIndex = 0;

  const systemsMarkup = record.systems.map((s) => `<li>${s}</li>`).join("");
  const highlightsMarkup = record.highlights.map((h) => `<li>${h}</li>`).join("");
  const briefParagraphs = record.briefBody.map((p) => `<p>${p}</p>`).join("");
  const tabsMarkup = record.plates
    .map(
      (plate, idx) =>
        `<button type="button" class="crt-action" data-plate-idx="${idx}" aria-pressed="${idx === 0 ? "true" : "false"}">${plate.label}</button>`,
    )
    .join("");

  container.innerHTML = `
    <article class="channel-pad" aria-label="${record.title} dossier">
      <div class="dossier-shell">
        <div>
          <div class="dossier-meta-grid">
            <div>
              <p class="bracket-label">[RECORD]</p>
              <ul class="dossier-meta-list">
                <li>${record.shortTitle}</li>
                <li class="tabular">${record.catalogNo}</li>
              </ul>
            </div>
            <div>
              <p class="bracket-label">[RELEASE]</p>
              <ul class="dossier-meta-list">
                <li class="tabular">v2026.11.24-2</li>
                <li>${record.year}</li>
              </ul>
            </div>
            <div>
              <p class="bracket-label">[SYSTEMS]</p>
              <ul class="dossier-meta-list">${systemsMarkup}</ul>
            </div>
            <div>
              <p class="bracket-label">[IN THE ROOM]</p>
              <ul class="dossier-meta-list">${highlightsMarkup}</ul>
            </div>
          </div>

          <h1 class="dossier-title">${record.title}</h1>
          <p class="dossier-lead">${record.briefHeading}</p>

          <div class="dossier-section">
            <p class="bracket-label">[HOW IT WORKS]</p>
            <h2>Plain rules, local control.</h2>
            ${briefParagraphs}
          </div>

          <div class="dossier-section">
            <p class="bracket-label">[ARCHITECTURE]</p>
            <p>${record.architectureNote}</p>
          </div>

          <div class="dossier-actions">
            <button type="button" class="crt-action" data-go-home>
              ${iconArrow("left")}<span>BACK TO CRATES</span>
            </button>
            ${
              record.slug === "record-shop"
                ? `<button type="button" class="crt-action crt-action--primary" data-go-blind>TRY BLIND LISTEN</button>`
                : `<button type="button" class="crt-action crt-action--primary" data-go-download>GET THE APP</button>`
            }
            <button type="button" class="crt-action" data-go-next>
              <span>NEXT: ${nextRecord.shortTitle}</span>${iconArrow("right")}
            </button>
          </div>
        </div>

        <aside class="dossier-stage" aria-label="Interface plates">
          <div class="plate-monitor">
            <div class="plate-monitor-head">
              <span data-plate-code></span>
              <span class="tabular" data-plate-count></span>
            </div>
            <div class="plate-canvas" data-plate-canvas></div>
            <p class="plate-caption" data-plate-caption></p>
          </div>
          <div class="plate-tabs" role="group" aria-label="Select interface plate">
            ${tabsMarkup}
          </div>
          <div class="dossier-progress">
            <span>DOSSIER ${String(currentIdx + 1).padStart(2, "0")} OF ${String(CATALOG_RECORDS.length).padStart(2, "0")}</span>
            <span>THE MUSIC ROOM · ${record.shortTitle}</span>
          </div>
        </aside>
      </div>
    </article>
  `;

  const codeEl = container.querySelector<HTMLElement>("[data-plate-code]");
  const countEl = container.querySelector<HTMLElement>("[data-plate-count]");
  const canvasEl = container.querySelector<HTMLElement>("[data-plate-canvas]");
  const captionEl = container.querySelector<HTMLElement>("[data-plate-caption]");
  const tabBtns = [...container.querySelectorAll<HTMLButtonElement>("[data-plate-idx]")];

  const renderPlate = (idx: number): void => {
    const plate = record.plates[idx];
    if (!plate) {
      return;
    }
    plateIndex = idx;
    if (codeEl) {
      codeEl.textContent = plate.code;
    }
    if (countEl) {
      countEl.textContent = `PLATE ${String(idx + 1).padStart(2, "0")} / ${String(record.plates.length).padStart(2, "0")}`;
    }
    if (canvasEl) {
      canvasEl.innerHTML = renderDossierPlateSvg(plate.id);
    }
    if (captionEl) {
      captionEl.textContent = plate.caption;
    }
    for (let i = 0; i < tabBtns.length; i += 1) {
      tabBtns[i]?.setAttribute("aria-pressed", i === idx ? "true" : "false");
    }
  };

  const onTabClick = (ev: MouseEvent): void => {
    const btn = ev.currentTarget;
    if (!(btn instanceof HTMLButtonElement)) {
      return;
    }
    const idx = Number(btn.dataset["plateIdx"]);
    if (!Number.isNaN(idx) && idx !== plateIndex) {
      renderPlate(idx);
    }
  };

  for (const btn of tabBtns) {
    btn.addEventListener("click", onTabClick);
  }

  const homeBtn = container.querySelector<HTMLButtonElement>("[data-go-home]");
  const nextBtn = container.querySelector<HTMLButtonElement>("[data-go-next]");
  const blindBtn = container.querySelector<HTMLButtonElement>("[data-go-blind]");
  const dlBtn = container.querySelector<HTMLButtonElement>("[data-go-download]");

  const onHome = (): void => onNavigate({ kind: "home" });
  const onNext = (): void => onNavigate({ kind: "work", slug: nextRecord.slug });
  const onBlind = (): void => onNavigate({ kind: "blind-listen" });
  const onDownload = (): void => onNavigate({ kind: "download" });

  homeBtn?.addEventListener("click", onHome);
  nextBtn?.addEventListener("click", onNext);
  blindBtn?.addEventListener("click", onBlind);
  dlBtn?.addEventListener("click", onDownload);

  renderPlate(0);

  return {
    dispose: () => {
      for (const btn of tabBtns) {
        btn.removeEventListener("click", onTabClick);
      }
      homeBtn?.removeEventListener("click", onHome);
      nextBtn?.removeEventListener("click", onNext);
      blindBtn?.removeEventListener("click", onBlind);
      dlBtn?.removeEventListener("click", onDownload);
    },
  };
}
