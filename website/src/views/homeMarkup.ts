import { renderCatalogSleeveSvg } from "../art/sleeveArt";
import { iconArrow } from "../chrome/icons";
import { CATALOG_RECORDS } from "../data/catalog";

export function renderHomeMarkup(): string {
  const sleevesMarkup = CATALOG_RECORDS.map(
    (rec, idx) => `
      <button
        type="button"
        class="arc-sleeve"
        data-sleeve-idx="${idx}"
        data-slug="${rec.slug}"
        style="--disc-accent: ${rec.accent}"
        aria-label="Open ${rec.title}, ${rec.catalogNo}, ${rec.year}"
      >
        <span class="arc-vinyl" aria-hidden="true"></span>
        <span class="arc-spine arc-spine--left" aria-hidden="true">
          <span>${rec.catalogNo} · ${rec.shortTitle}</span>
        </span>
        <span class="arc-spine arc-spine--right" aria-hidden="true">
          <span>33 RPM · ${rec.year}</span>
        </span>
        <span class="arc-sleeve-card">
          ${renderCatalogSleeveSvg(rec)}
          <span class="arc-sleeve-sheen" aria-hidden="true"></span>
        </span>
      </button>
    `,
  ).join("");

  return `
    <section class="home-stage" aria-label="Music Room record crates">
      <p class="sr-only">Use the left and right arrow keys to move between records, and Enter to open the centered record.</p>
      <div class="arc-viewport" data-arc-viewport>
        ${sleevesMarkup}
      </div>
      <button type="button" class="arc-edge-nav arc-edge-nav--prev" data-prev aria-label="Previous record">
        ${iconArrow("left")}
      </button>
      <button type="button" class="arc-edge-nav arc-edge-nav--next" data-next aria-label="Next record">
        ${iconArrow("right")}
      </button>
      <div class="arc-caption" aria-live="polite">
        <a href="#/work/your-room" class="arc-title-link" data-open-link>
          <h1 class="arc-caption-title" data-cap-title></h1>
        </a>
        <p class="arc-caption-summary" data-cap-summary></p>
        <div class="arc-caption-meta">
          <span data-cap-discipline></span>
          <span class="tabular" data-cap-index></span>
        </div>
      </div>
    </section>
  `;
}
