import type { CursorCaptionController } from "../chrome/cursorCaption";
import {
  activeIndexFromOffset,
  applyFling,
  createCarouselState,
  geometryForWidth,
  goToNearestIndex,
  nudgeCarousel,
  stepCarousel,
  type CarouselState,
} from "../core/carouselMath";
import { isRecordSlug, routeToHash, type Route } from "../core/router";
import { CATALOG_RECORDS } from "../data/catalog";
import { renderHomeMarkup } from "./homeMarkup";
import { createHomeThreeStage } from "./homeThreeStage";

export type ViewHandle = {
  readonly dispose: () => void;
};

function setSwapText(el: HTMLElement | null, text: string, delayMs: number): void {
  if (!el) return;
  el.innerHTML = `<span class="swap"><span class="swap-i" style="animation-delay:${delayMs}ms">${text}</span></span>`;
}

export function mountHomeView(
  container: HTMLElement,
  webglHost: HTMLElement,
  initialIndex: number,
  onIndexChange: (index: number) => void,
  onNavigate: (route: Route) => void,
  cursor: CursorCaptionController,
): ViewHandle {
  let state: CarouselState = createCarouselState(CATALOG_RECORDS.length, initialIndex);
  let activeIndex = activeIndexFromOffset(state.offset, state.count);
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let dragging = false;
  let pointerId: number | null = null;
  let dragStartX = 0;
  let dragLastX = 0;
  let dragLastT = 0;
  let dragMoved = 0;
  let dragVelocity = 0;
  let hoverTiltX = 0;
  let hoverTiltY = 0;
  let hoveredRecord = -1;
  let wheelLocked = false;
  let wheelTimer: number | null = null;
  let rafId = 0;
  let lastFrameT = performance.now();

  container.innerHTML = renderHomeMarkup();
  const threeStage = createHomeThreeStage(webglHost, CATALOG_RECORDS);

  const viewport = container.querySelector<HTMLElement>("[data-arc-viewport]");
  const titleEl = container.querySelector<HTMLElement>("[data-cap-title]");
  const summaryEl = container.querySelector<HTMLElement>("[data-cap-summary]");
  const discEl = container.querySelector<HTMLElement>("[data-cap-discipline]");
  const indexEl = container.querySelector<HTMLElement>("[data-cap-index]");
  const prevBtn = container.querySelector<HTMLButtonElement>("[data-prev]");
  const nextBtn = container.querySelector<HTMLButtonElement>("[data-next]");
  const openLink = container.querySelector<HTMLAnchorElement>("[data-open-link]");
  const srBtns = [...container.querySelectorAll<HTMLButtonElement>("[data-sr-idx]")];

  const syncCaption = (idx: number, animateSwap: boolean): void => {
    const rec = CATALOG_RECORDS[idx];
    if (!rec) return;
    if (openLink) openLink.href = routeToHash({ kind: "work", slug: rec.slug });
    if (animateSwap && !reducedMotionQuery.matches) {
      setSwapText(titleEl, rec.title, 0);
      setSwapText(summaryEl, rec.summary, 65);
      setSwapText(discEl, rec.discipline, 130);
    } else {
      if (titleEl) titleEl.textContent = rec.title;
      if (summaryEl) summaryEl.textContent = rec.summary;
      if (discEl) discEl.textContent = rec.discipline;
    }
    if (indexEl) {
      indexEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(CATALOG_RECORDS.length).padStart(2, "0")}`;
    }
  };

  const openCentered = (): void => {
    const rec = CATALOG_RECORDS[activeIndex];
    if (rec) onNavigate({ kind: "work", slug: rec.slug });
  };

  const onFrame = (now: number): void => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameT) / 1000));
    lastFrameT = now;
    const reduce = reducedMotionQuery.matches;
    state = reduce && !dragging ? { ...state, offset: state.target, velocity: 0 } : stepCarousel(state, dt, dragging);
    const nextActive = activeIndexFromOffset(state.offset, state.count);
    if (nextActive !== activeIndex) {
      activeIndex = nextActive;
      onIndexChange(activeIndex);
      syncCaption(activeIndex, true);
    }
    threeStage?.render(state.offset, hoverTiltX, hoverTiltY, dt, reduce);
    rafId = window.requestAnimationFrame(onFrame);
  };

  const onPointerDown = (ev: PointerEvent): void => {
    if (ev.button !== 0 || !viewport) return;
    dragging = true;
    pointerId = ev.pointerId;
    dragStartX = ev.clientX;
    dragLastX = ev.clientX;
    dragLastT = performance.now();
    dragMoved = 0;
    dragVelocity = 0;
    viewport.classList.add("is-dragging");
    cursor.set("[DRAG CRATE]");
  };

  const onPointerMove = (ev: PointerEvent): void => {
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    hoverTiltX = ((ev.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    hoverTiltY = ((ev.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;

    if (!dragging) {
      const hit = threeStage ? threeStage.hitTest(ev.clientX, ev.clientY) : -1;
      hoveredRecord = hit;
      viewport.classList.toggle("is-over-record", hit >= 0);
      if (hit === activeIndex) cursor.set("[PLAY RECORD]");
      else if (hit >= 0) cursor.set("[CENTER RECORD]");
      else cursor.set("[SCROLL / DRAG]");
      return;
    }

    if (ev.pointerId !== pointerId) return;
    const now = performance.now();
    const dx = ev.clientX - dragLastX;
    const dt = Math.max(0.004, (now - dragLastT) / 1000);
    const spacing = geometryForWidth(rect.width).spacingPx;
    const deltaItems = -dx / spacing;
    state = {
      ...state,
      offset: state.offset + deltaItems,
      target: state.offset + deltaItems,
      velocity: 0,
    };
    dragVelocity = dragVelocity * 0.65 + (deltaItems / dt) * 0.35;
    dragMoved += Math.abs(ev.clientX - dragStartX);
    dragStartX = ev.clientX;
    dragLastX = ev.clientX;
    dragLastT = now;
  };

  const endDrag = (ev?: PointerEvent): void => {
    if (!dragging) return;
    dragging = false;
    pointerId = null;
    viewport?.classList.remove("is-dragging");
    if (dragMoved < 10 && ev && threeStage) {
      const hit = threeStage.hitTest(ev.clientX, ev.clientY);
      if (hit === activeIndex) {
        openCentered();
        return;
      }
      if (hit >= 0) {
        state = goToNearestIndex(state, hit);
        return;
      }
    }
    state = applyFling(state, dragVelocity);
    cursor.set(hoveredRecord === activeIndex ? "[PLAY RECORD]" : "[SCROLL / DRAG]");
  };

  const onWheel = (ev: WheelEvent): void => {
    const delta = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.deltaY;
    if (Math.abs(delta) < 8) return;
    ev.preventDefault();
    if (wheelLocked) return;
    wheelLocked = true;
    state = nudgeCarousel(state, delta > 0 ? 1 : -1);
    if (wheelTimer !== null) window.clearTimeout(wheelTimer);
    wheelTimer = window.setTimeout(() => {
      wheelLocked = false;
    }, 170);
  };

  const onKeyDown = (ev: KeyboardEvent): void => {
    const target = ev.target;
    if (target instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
    if (ev.key === "ArrowRight") {
      ev.preventDefault();
      state = nudgeCarousel(state, 1);
    } else if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      state = nudgeCarousel(state, -1);
    } else if (ev.key === "Enter" && !(target instanceof HTMLAnchorElement || target instanceof HTMLButtonElement)) {
      ev.preventDefault();
      openCentered();
    }
  };

  const onSrClick = (ev: MouseEvent): void => {
    const btn = ev.currentTarget;
    if (!(btn instanceof HTMLButtonElement)) return;
    const raw = btn.dataset["slug"] ?? "";
    if (isRecordSlug(raw)) onNavigate({ kind: "work", slug: raw });
  };
  const onPrev = (): void => { state = nudgeCarousel(state, -1); };
  const onNext = (): void => { state = nudgeCarousel(state, 1); };
  const onOpenLinkClick = (ev: MouseEvent): void => { ev.preventDefault(); openCentered(); };
  const onViewportLeave = (): void => { if (!dragging) cursor.clear(); };

  for (const b of srBtns) b.addEventListener("click", onSrClick);
  prevBtn?.addEventListener("click", onPrev);
  nextBtn?.addEventListener("click", onNext);
  openLink?.addEventListener("click", onOpenLinkClick);
  viewport?.addEventListener("pointerdown", onPointerDown);
  viewport?.addEventListener("pointerleave", onViewportLeave);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  viewport?.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKeyDown);

  syncCaption(activeIndex, false);
  threeStage?.render(state.offset, 0, 0, 0.016, reducedMotionQuery.matches);
  rafId = window.requestAnimationFrame(onFrame);

  return {
    dispose: () => {
      cursor.clear();
      window.cancelAnimationFrame(rafId);
      if (wheelTimer !== null) window.clearTimeout(wheelTimer);
      threeStage?.dispose();
      for (const b of srBtns) b.removeEventListener("click", onSrClick);
      prevBtn?.removeEventListener("click", onPrev);
      nextBtn?.removeEventListener("click", onNext);
      openLink?.removeEventListener("click", onOpenLinkClick);
      viewport?.removeEventListener("pointerdown", onPointerDown);
      viewport?.removeEventListener("pointerleave", onViewportLeave);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      viewport?.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    },
  };
}
