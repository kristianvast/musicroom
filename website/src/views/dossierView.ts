import { renderDossierPlateSvg } from "../art/dossierPlates";
import type { CursorCaptionController } from "../chrome/cursorCaption";
import type { RecordSlug, Route } from "../core/router";
import { CATALOG_RECORDS, findRecordBySlug } from "../data/catalog";
import { renderDossierFilmstripMarkup } from "./dossierMarkup";
import type { ViewHandle } from "./homeView";

export function mountDossierView(
  container: HTMLElement,
  slug: RecordSlug,
  onNavigate: (route: Route) => void,
  cursor: CursorCaptionController,
): ViewHandle {
  const record = findRecordBySlug(slug);
  const currentIdx = CATALOG_RECORDS.findIndex((item) => item.slug === record.slug);
  const nextRecord = CATALOG_RECORDS[(currentIdx + 1) % CATALOG_RECORDS.length] ?? record;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  container.innerHTML = renderDossierFilmstripMarkup(record, nextRecord);

  const viewEl = container.querySelector<HTMLElement>("[data-pj-view]");
  const trackEl = container.querySelector<HTMLElement>("[data-pj-track]");
  const progressEl = container.querySelector<HTMLElement>("[data-pj-progress]");
  const ticksEl = container.querySelector<HTMLElement>("[data-pj-ticks]");
  const dashesEl = container.querySelector<HTMLElement>("[data-pj-dashes]");
  const zoomModal = container.querySelector<HTMLElement>("[data-pj-zoom]");
  const zoomStage = container.querySelector<HTMLElement>("[data-zoom-stage]");
  const zoomTitle = container.querySelector<HTMLElement>("[data-zoom-title]");
  const zoomCap = container.querySelector<HTMLElement>("[data-zoom-cap]");
  const zoomClose = container.querySelector<HTMLButtonElement>("[data-zoom-close]");
  const zoomPrev = container.querySelector<HTMLButtonElement>("[data-zoom-prev]");
  const zoomNext = container.querySelector<HTMLButtonElement>("[data-zoom-next]");

  let scrollCurrent = 0;
  let scrollTarget = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let dragMoved = 0;
  let rafId = 0;
  let zoomIndex: number | null = null;
  const totalTicks = 128;

  const isHorizontalMode = (): boolean => window.innerWidth > 900;

  const maxScroll = (): number => {
    if (!viewEl || !trackEl) return 0;
    return Math.max(0, trackEl.scrollWidth - viewEl.clientWidth);
  };

  const renderProgress = (ratio: number): void => {
    const clamped = Math.max(0, Math.min(1, ratio));
    const filled = Math.max(2, Math.round(clamped * totalTicks));
    if (ticksEl) ticksEl.textContent = "|".repeat(filled);
    if (dashesEl) dashesEl.textContent = "-".repeat(Math.max(0, totalTicks - filled));
  };

  const renderTrack = (): void => {
    if (!trackEl) return;
    if (!isHorizontalMode()) {
      trackEl.style.transform = "";
      return;
    }
    const max = maxScroll();
    scrollTarget = Math.max(0, Math.min(max, scrollTarget));
    if (reducedMotion || dragging) {
      scrollCurrent = scrollTarget;
    } else {
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.14;
      if (Math.abs(scrollTarget - scrollCurrent) < 0.4) scrollCurrent = scrollTarget;
    }
    trackEl.style.transform = `translate3d(${(-scrollCurrent).toFixed(1)}px, 0, 0)`;
    renderProgress(max > 0 ? scrollCurrent / max : 0);
  };

  const tick = (): void => {
    renderTrack();
    rafId = window.requestAnimationFrame(tick);
  };

  const openZoom = (idx: number): void => {
    const plate = record.plates[idx];
    if (!plate || !zoomModal) return;
    zoomIndex = idx;
    if (zoomTitle) zoomTitle.textContent = `${plate.code} · ${plate.label}`;
    if (zoomStage) zoomStage.innerHTML = renderDossierPlateSvg(plate.id);
    if (zoomCap) zoomCap.textContent = plate.caption;
    zoomModal.hidden = false;
    cursor.clear();
    zoomClose?.focus();
  };

  const closeZoom = (): void => {
    if (!zoomModal) return;
    zoomIndex = null;
    zoomModal.hidden = true;
  };

  const onWheel = (ev: WheelEvent): void => {
    if (!isHorizontalMode() || zoomIndex !== null) return;
    const delta = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.deltaY;
    if (Math.abs(delta) < 1) return;
    ev.preventDefault();
    scrollTarget += delta * 1.15;
  };

  const onPointerDown = (ev: PointerEvent): void => {
    if (!isHorizontalMode() || ev.button !== 0 || zoomIndex !== null) return;
    const target = ev.target;
    if (target instanceof Element && target.closest("button, a")) return;
    dragging = true;
    dragStartX = ev.clientX;
    dragStartScroll = scrollTarget;
    dragMoved = 0;
    viewEl?.classList.add("is-dragging");
    cursor.set("[SCRUB REEL]");
  };

  const onPointerMove = (ev: PointerEvent): void => {
    if (!dragging) return;
    const dx = ev.clientX - dragStartX;
    dragMoved = Math.max(dragMoved, Math.abs(dx));
    scrollTarget = dragStartScroll - dx * 1.2;
  };

  const endDrag = (): void => {
    if (!dragging) return;
    dragging = false;
    viewEl?.classList.remove("is-dragging");
    cursor.clear();
  };

  const onProgressClick = (ev: MouseEvent): void => {
    if (!progressEl || !isHorizontalMode()) return;
    const rect = progressEl.getBoundingClientRect();
    const ratio = (ev.clientX - rect.left) / Math.max(1, rect.width);
    scrollTarget = maxScroll() * Math.max(0, Math.min(1, ratio));
  };

  const onKeyDown = (ev: KeyboardEvent): void => {
    if (zoomIndex !== null) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        closeZoom();
      } else if (ev.key === "ArrowRight") {
        openZoom((zoomIndex + 1) % record.plates.length);
      } else if (ev.key === "ArrowLeft") {
        openZoom((zoomIndex - 1 + record.plates.length) % record.plates.length);
      }
      return;
    }
    if (!isHorizontalMode()) return;
    if (ev.key === "ArrowRight") {
      scrollTarget += 460;
    } else if (ev.key === "ArrowLeft") {
      scrollTarget -= 460;
    }
  };

  const zoomBtns = [...container.querySelectorAll<HTMLButtonElement>("[data-zoom-idx]")];
  const onZoomClick = (ev: MouseEvent): void => {
    if (dragMoved > 12) return;
    const btn = ev.currentTarget;
    if (!(btn instanceof HTMLButtonElement)) return;
    const idx = Number(btn.dataset["zoomIdx"]);
    if (!Number.isNaN(idx)) openZoom(idx);
  };
  const onShotEnter = (): void => cursor.set("[FOCUS]");
  const onShotLeave = (): void => cursor.clear();
  const onNextEnter = (): void => cursor.set("[PLAY NEXT]");

  for (const btn of zoomBtns) {
    btn.addEventListener("click", onZoomClick);
    btn.addEventListener("mouseenter", onShotEnter);
    btn.addEventListener("mouseleave", onShotLeave);
  }

  const nextBtns = [...container.querySelectorAll<HTMLButtonElement>("[data-go-next]")];
  const onNext = (): void => onNavigate({ kind: "work", slug: nextRecord.slug });
  for (const btn of nextBtns) {
    btn.addEventListener("click", onNext);
    btn.addEventListener("mouseenter", onNextEnter);
    btn.addEventListener("mouseleave", onShotLeave);
  }

  const homeBtn = container.querySelector<HTMLButtonElement>("[data-go-home]");
  const primaryBtn = container.querySelector<HTMLButtonElement>("[data-go-primary]");
  const onHome = (): void => onNavigate({ kind: "home" });
  const onPrimary = (): void =>
    onNavigate(record.slug === "record-shop" ? { kind: "blind-listen" } : { kind: "download" });
  const onZoomPrev = (): void => {
    if (zoomIndex !== null) openZoom((zoomIndex - 1 + record.plates.length) % record.plates.length);
  };
  const onZoomNext = (): void => {
    if (zoomIndex !== null) openZoom((zoomIndex + 1) % record.plates.length);
  };

  homeBtn?.addEventListener("click", onHome);
  primaryBtn?.addEventListener("click", onPrimary);
  zoomClose?.addEventListener("click", closeZoom);
  zoomPrev?.addEventListener("click", onZoomPrev);
  zoomNext?.addEventListener("click", onZoomNext);
  progressEl?.addEventListener("click", onProgressClick);
  viewEl?.addEventListener("wheel", onWheel, { passive: false });
  viewEl?.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  window.addEventListener("keydown", onKeyDown);

  renderProgress(0);
  rafId = window.requestAnimationFrame(tick);

  return {
    dispose: () => {
      cursor.clear();
      window.cancelAnimationFrame(rafId);
      for (const btn of zoomBtns) {
        btn.removeEventListener("click", onZoomClick);
        btn.removeEventListener("mouseenter", onShotEnter);
        btn.removeEventListener("mouseleave", onShotLeave);
      }
      for (const btn of nextBtns) {
        btn.removeEventListener("click", onNext);
        btn.removeEventListener("mouseenter", onNextEnter);
        btn.removeEventListener("mouseleave", onShotLeave);
      }
      homeBtn?.removeEventListener("click", onHome);
      primaryBtn?.removeEventListener("click", onPrimary);
      zoomClose?.removeEventListener("click", closeZoom);
      zoomPrev?.removeEventListener("click", onZoomPrev);
      zoomNext?.removeEventListener("click", onZoomNext);
      progressEl?.removeEventListener("click", onProgressClick);
      viewEl?.removeEventListener("wheel", onWheel);
      viewEl?.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      window.removeEventListener("keydown", onKeyDown);
    },
  };
}
