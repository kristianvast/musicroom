import { renderDossierPlateSvg } from "../art/dossierPlates";
import { renderCatalogSleeveSvg } from "../art/sleeveArt";
import { iconArrow } from "../chrome/icons";
import type { CatalogRecord } from "../data/catalog";

export function renderDossierFilmstripMarkup(
  record: CatalogRecord,
  nextRecord: CatalogRecord,
): string {
  const systemsMarkup = record.systems.map((s) => `<li>${s}</li>`).join("");
  const highlightsMarkup = record.highlights.map((h) => `<li>${h}</li>`).join("");
  const plate0 = record.plates[0];
  const plate1 = record.plates[1];

  const shotCard = (plateIdx: number, plate: typeof plate0): string => {
    if (!plate) return "";
    return `
      <figure class="pj-shot" data-shot-idx="${plateIdx}">
        <div class="pj-shot-head">
          <span>${plate.code}</span>
          <span class="tabular">PLATE ${String(plateIdx + 1).padStart(2, "0")} / ${String(record.plates.length).padStart(2, "0")}</span>
        </div>
        <button type="button" class="pj-shot-btn" data-zoom-idx="${plateIdx}" aria-label="Zoom ${plate.label}">
          ${renderDossierPlateSvg(plate.id)}
        </button>
        <figcaption class="pj-shot-cap">${plate.caption}</figcaption>
      </figure>
    `;
  };

  return `
    <article class="pj-view" data-pj-view aria-label="${record.title} dossier filmstrip">
      <div class="pj-track" data-pj-track>
        <section class="pj-intro">
          <div class="pj-meta">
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

          <div class="pj-story">
            <h1 class="pj-headline">${record.title}</h1>
            <p class="pj-summary">${record.briefHeading}</p>
            <div class="pj-links">
              <button type="button" class="pj-inline-link" data-go-primary>
                ${record.slug === "record-shop" ? "OPEN BLIND LISTEN [←]" : "GET THE MUSIC ROOM [←]"}
              </button>
              <button type="button" class="pj-inline-link pj-inline-link--dim" data-go-home>
                ${iconArrow("left")}<span>ALL RECORDS</span>
              </button>
            </div>
          </div>
        </section>

        ${shotCard(0, plate0)}

        <section class="pj-copy">
          <p class="bracket-label">[THE BRIEF]</p>
          <h2>Plain rules, local control.</h2>
          <p>${record.briefBody[0] ?? ""}</p>
          <p>${record.briefBody[1] ?? ""}</p>
        </section>

        ${shotCard(1, plate1)}

        <section class="pj-copy is-low">
          <p class="bracket-label">[ARCHITECTURE]</p>
          <h2>Built to stay yours.</h2>
          <p>${record.briefBody[2] ?? ""}</p>
          <p>${record.architectureNote}</p>
        </section>

        <section class="pj-next">
          <div class="pj-next-info">
            <p class="bracket-label">[NEXT RECORD]</p>
            <h2>${nextRecord.title}</h2>
            <p>${nextRecord.summary}</p>
            <button type="button" class="crt-action crt-action--primary" data-go-next>
              <span>PLAY ${nextRecord.shortTitle}</span>${iconArrow("right")}
            </button>
          </div>
          <button type="button" class="pj-next-sleeve" data-go-next aria-label="Open next record ${nextRecord.title}">
            ${renderCatalogSleeveSvg(nextRecord)}
          </button>
        </section>
      </div>

      <div class="pj-progress" data-pj-progress aria-label="Filmstrip scroll progress">
        <span class="pj-progress-ticks" data-pj-ticks></span>
        <span class="pj-progress-dashes" data-pj-dashes></span>
      </div>

      <div class="pj-zoom" data-pj-zoom hidden role="dialog" aria-modal="true" aria-label="Focused plate monitor">
        <div class="pj-zoom-bar">
          <span data-zoom-title></span>
          <div class="pj-zoom-actions">
            <button type="button" class="crt-action crt-action--icon" data-zoom-prev aria-label="Previous plate">${iconArrow("left")}</button>
            <button type="button" class="crt-action crt-action--icon" data-zoom-next aria-label="Next plate">${iconArrow("right")}</button>
            <button type="button" class="crt-action" data-zoom-close>CLOSE [ESC]</button>
          </div>
        </div>
        <div class="pj-zoom-stage" data-zoom-stage></div>
        <p class="pj-zoom-cap" data-zoom-cap></p>
      </div>
    </article>
  `;
}
