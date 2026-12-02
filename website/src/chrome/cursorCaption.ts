export type CursorCaptionController = {
  readonly set: (label: string) => void;
  readonly clear: () => void;
  readonly dispose: () => void;
};

export function createCursorCaption(host: HTMLElement): CursorCaptionController {
  const el = document.createElement("div");
  el.className = "cursor-caption";
  el.setAttribute("aria-hidden", "true");
  const inner = document.createElement("span");
  inner.className = "cursor-caption-i";
  el.appendChild(inner);
  host.appendChild(el);

  let targetX = -200;
  let targetY = -200;
  let curX = -200;
  let curY = -200;
  let activeLabel = "";
  let rafId = 0;

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (ev: PointerEvent): void => {
    if (ev.pointerType !== "mouse") return;
    const rect = host.getBoundingClientRect();
    targetX = ev.clientX - rect.left;
    targetY = ev.clientY - rect.top;
    if (curX < -100) {
      curX = targetX;
      curY = targetY;
    }
  };

  const onLeave = (): void => {
    el.classList.remove("is-on");
  };

  const tick = (): void => {
    if (reducedMotion) {
      curX = targetX;
      curY = targetY;
    } else {
      curX += (targetX - curX) * 0.24;
      curY += (targetY - curY) * 0.24;
    }
    el.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
    rafId = window.requestAnimationFrame(tick);
  };

  if (finePointer) {
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    rafId = window.requestAnimationFrame(tick);
  }

  return {
    set: (label: string) => {
      if (!finePointer) return;
      if (label !== activeLabel) {
        activeLabel = label;
        inner.textContent = label;
      }
      el.classList.add("is-on");
    },
    clear: () => {
      activeLabel = "";
      el.classList.remove("is-on");
    },
    dispose: () => {
      window.cancelAnimationFrame(rafId);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      el.remove();
    },
  };
}
