import { iconArrow } from "../chrome/icons";
import { CATALOG_RECORDS } from "../data/catalog";

export function renderHomeMarkup(): string {
  const srButtons = CATALOG_RECORDS.map(
    (rec, idx) =>
      `<button type="button" class="sr-only" data-sr-idx="${idx}" data-slug="${rec.slug}">Open ${rec.title}, ${rec.catalogNo}</button>`,
  ).join("");

  return `
    <section class="home-stage" aria-label="Music Room record crates">
      <p class="sr-only">Use the left and right arrow keys to move between records, and Enter to open the centered record.</p>
      <div class="arc-hit-layer" data-arc-viewport>
        ${srButtons}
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
