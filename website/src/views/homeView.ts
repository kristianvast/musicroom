import type { CursorCaptionController } from "../chrome/cursorCaption";
import {
  activeIndexFromOffset,
  applyFling,
  createCarouselState,
  geometryForWidth,
  goToNearestIndex,
  nudgeCarousel,
  projectSleeve,
  stepCarousel,
  type CarouselState,
} from "../core/carouselMath";
import { isRecordSlug, routeToHash, type Route } from "../core/router";
import { CATALOG_RECORDS } from "../data/catalog";
import { renderHomeMarkup } from "./homeMarkup";

export type ViewHandle = {
  readonly dispose: () => void;
};

function setSwapText(el: HTMLElement | null, text: string, delayMs: number): void {
  if (!el) return;
  el.innerHTML = `<span class="swap"><span class="swap-i" style="animation-delay:${delayMs}ms">${text}</span></span>`;
}

export function mountHomeView(
  container: HTMLElement,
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
  let wheelLocked = false;
  let wheelTimer: number | null = null;
  let rafId = 0;
  let lastFrameT = performance.now();

  container.innerHTML = renderHomeMarkup();

  const viewport = container.querySelector<HTMLElement>("[data-arc-viewport]");
  const sleeveEls = [...container.querySelectorAll<HTMLButtonElement>("[data-sleeve-idx]")];
  const titleEl = container.querySelector<HTMLElement>("[data-cap-title]");
  const summaryEl = container.querySelector<HTMLElement>("[data-cap-summary]");
  const discEl = container.querySelector<HTMLElement>("[data-cap-discipline]");
  const indexEl = container.querySelector<HTMLElement>("[data-cap-index]");
  const prevBtn = container.querySelector<HTMLButtonElement>("[data-prev]");
  const nextBtn = container.querySelector<HTMLButtonElement>("[data-next]");
  const openLink = container.querySelector<HTMLAnchorElement>("[data-open-link]");

  const getGeometry = () => geometryForWidth(viewport?.clientWidth || window.innerWidth);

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

  const renderPositions = (): void => {
    const geo = getGeometry();
    const reduce = reducedMotionQuery.matches;
    for (let i = 0; i < sleeveEls.length; i += 1) {
      const el = sleeveEls[i];
      if (!el) continue;
      const p = projectSleeve(i, state.offset, geo, state.count);
      const tiltX = p.isActive && !reduce ? hoverTiltX * 6 : 0;
      const tiltY = p.isActive && !reduce ? hoverTiltY * -5.5 : 0;
      el.style.transform = `translate3d(${p.xPx.toFixed(1)}px, ${p.yPx.toFixed(1)}px, 0) rotateZ(${p.rotateDeg.toFixed(2)}deg) rotateY(${(p.rotateYDeg + tiltX).toFixed(2)}deg) rotateX(${tiltY.toFixed(2)}deg) scale(${p.scale.toFixed(3)})`;
      el.style.opacity = p.opacity.toFixed(3);
      el.style.zIndex = String(p.zIndex);
      el.style.setProperty("--peek", p.discPeek.toFixed(3));
      el.style.pointerEvents = p.visible ? "auto" : "none";
      el.classList.toggle("is-active", p.isActive);
      el.setAttribute("aria-pressed", p.isActive ? "true" : "false");
    }
  };

  const openCentered = (): void => {
    const rec = CATALOG_RECORDS[activeIndex];
    if (rec) onNavigate({ kind: "work", slug: rec.slug });
  };

  const onFrame = (now: number): void => {
    const dt = (now - lastFrameT) / 1000;
    lastFrameT = now;
    if (reducedMotionQuery.matches && !dragging) {
      state = { ...state, offset: state.target, velocity: 0 };
    } else {
      state = stepCarousel(state, dt, dragging);
    }
    const nextActive = activeIndexFromOffset(state.offset, state.count);
    if (nextActive !== activeIndex) {
      activeIndex = nextActive;
      onIndexChange(activeIndex);
      syncCaption(activeIndex, true);
    }
    renderPositions();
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
    if (!dragging || ev.pointerId !== pointerId) return;
    const now = performance.now();
    const dx = ev.clientX - dragLastX;
    const dt = Math.max(0.004, (now - dragLastT) / 1000);
    const deltaItems = -dx / getGeometry().spacingPx;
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

  const endDrag = (): void => {
    if (!dragging) return;
    dragging = false;
    pointerId = null;
    viewport?.classList.remove("is-dragging");
    cursor.clear();
    state = applyFling(state, dragVelocity);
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

  const onSleeveClick = (ev: MouseEvent): void => {
    if (dragMoved > 14) {
      dragMoved = 0;
      return;
    }
    const target = ev.currentTarget;
    if (!(target instanceof HTMLButtonElement)) return;
    const idx = Number(target.dataset["sleeveIdx"]);
    const rawSlug = target.dataset["slug"] ?? "";
    if (Number.isNaN(idx)) return;
    if (idx === activeIndex && isRecordSlug(rawSlug)) {
      onNavigate({ kind: "work", slug: rawSlug });
    } else {
      state = goToNearestIndex(state, idx);
    }
  };

  const onPrev = (): void => { state = nudgeCarousel(state, -1); };
  const onNext = (): void => { state = nudgeCarousel(state, 1); };
  const onOpenLinkClick = (ev: MouseEvent): void => { ev.preventDefault(); openCentered(); };
  const onSleeveLeave = (): void => { if (!dragging) cursor.clear(); };
  const onSleeveEnter = (ev: MouseEvent): void => {
    if (dragging || !(ev.currentTarget instanceof HTMLButtonElement)) return;
    cursor.set(Number(ev.currentTarget.dataset["sleeveIdx"]) === activeIndex ? "[PLAY RECORD]" : "[BRING TO CENTER]");
  };

  for (const el of sleeveEls) {
    el.addEventListener("click", onSleeveClick);
    el.addEventListener("mouseenter", onSleeveEnter);
    el.addEventListener("mouseleave", onSleeveLeave);
  }
  prevBtn?.addEventListener("click", onPrev);
  nextBtn?.addEventListener("click", onNext);
  openLink?.addEventListener("click", onOpenLinkClick);
  viewport?.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  viewport?.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKeyDown);

  syncCaption(activeIndex, false);
  renderPositions();
  rafId = window.requestAnimationFrame(onFrame);

  return {
    dispose: () => {
      cursor.clear();
      window.cancelAnimationFrame(rafId);
      if (wheelTimer !== null) window.clearTimeout(wheelTimer);
      for (const el of sleeveEls) {
        el.removeEventListener("click", onSleeveClick);
        el.removeEventListener("mouseenter", onSleeveEnter);
        el.removeEventListener("mouseleave", onSleeveLeave);
      }
      prevBtn?.removeEventListener("click", onPrev);
      nextBtn?.removeEventListener("click", onNext);
      openLink?.removeEventListener("click", onOpenLinkClick);
      viewport?.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      viewport?.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    },
  };
}
