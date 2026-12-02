import { detectSourceLabel, formatLocalClock, formatTapeCounter } from "../core/osDetect";
import type { Route } from "../core/router";
import { attachCrtDomBend, mountCurvedScanlines } from "./crtOptics";
import { createCursorCaption, type CursorCaptionController } from "./cursorCaption";
import { renderCrtShellMarkup } from "./shellMarkup";
import { mountTvGlassBezel } from "./tvGlassBezel";

export type CrtShellController = {
  readonly stage: HTMLElement;
  readonly webglHost: HTMLElement;
  readonly cursor: CursorCaptionController;
  readonly setActiveRoute: (route: Route) => void;
  readonly triggerChannelSwitch: (onSwap: () => void) => void;
  readonly closeMobileMenu: () => void;
  readonly dispose: () => void;
};

export function mountCrtShell(
  root: HTMLElement,
  onNavigate: (route: Route) => void,
): CrtShellController {
  const sourceLabel = detectSourceLabel(navigator.userAgent);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.innerHTML = renderCrtShellMarkup(sourceLabel);

  const tube = root.querySelector<HTMLElement>("[data-crt-tube]");
  const bent = root.querySelector<HTMLElement>("[data-crt-bent]");
  const webglHost = root.querySelector<HTMLElement>("[data-webgl-host]");
  const stage = root.querySelector<HTMLElement>("#crt-stage");
  const scanCanvas = root.querySelector<HTMLCanvasElement>("[data-scanlines]");
  const glassCanvas = root.querySelector<HTMLCanvasElement>("[data-tv-glass]");
  const counterEl = root.querySelector<HTMLElement>("[data-counter]");
  const clockEl = root.querySelector<HTMLElement>("[data-clock]");
  const bwBtn = root.querySelector<HTMLButtonElement>("[data-bw-toggle]");
  const bwLabel = root.querySelector<HTMLElement>("[data-bw-label]");
  const channelFx = root.querySelector<HTMLElement>("[data-channel-fx]");
  const loaderEl = root.querySelector<HTMLElement>("[data-loader]");
  const loaderPct = root.querySelector<HTMLElement>("[data-loader-pct]");
  const loaderTicks = root.querySelector<HTMLElement>("[data-loader-ticks]");
  const loaderDashes = root.querySelector<HTMLElement>("[data-loader-dashes]");
  const menuBtn = root.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const drawer = root.querySelector<HTMLElement>("#mobile-drawer");

  if (!stage || !tube || !bent || !webglHost) {
    throw new Error("CRT stage mount failed");
  }

  const disposeBend = attachCrtDomBend(bent);
  const disposeScanlines = scanCanvas ? mountCurvedScanlines(scanCanvas) : () => undefined;
  const disposeGlass = glassCanvas ? mountTvGlassBezel(glassCanvas) : () => undefined;
  const cursor = createCursorCaption(tube);

  const revealHud = (): void => {
    for (const el of root.querySelectorAll<HTMLElement>(".rv-i")) {
      el.classList.add("rv-in");
    }
  };

  const startedAt = Date.now();
  const clockInterval = window.setInterval(() => {
    if (counterEl) counterEl.textContent = formatTapeCounter(Math.floor((Date.now() - startedAt) / 1000));
    if (clockEl) clockEl.textContent = formatLocalClock(new Date());
  }, 1000);

  let bwOn = false;
  const onBwClick = (): void => {
    bwOn = !bwOn;
    document.documentElement.dataset["bw"] = bwOn ? "on" : "off";
    bwBtn?.setAttribute("aria-checked", bwOn ? "true" : "false");
    if (bwLabel) bwLabel.textContent = bwOn ? "[ON]" : "[OFF]";
  };
  bwBtn?.addEventListener("click", onBwClick);

  let menuOpen = false;
  const setMenuOpen = (open: boolean): void => {
    menuOpen = open;
    drawer?.classList.toggle("is-open", open);
    drawer?.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn?.setAttribute("aria-expanded", open ? "true" : "false");
    if (menuBtn) menuBtn.textContent = open ? "CLOSE" : "MENU";
  };

  const onMenuClick = (): void => setMenuOpen(!menuOpen);
  menuBtn?.addEventListener("click", onMenuClick);

  const onShellKeydown = (ev: KeyboardEvent): void => {
    if (ev.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuBtn?.focus();
    }
  };
  window.addEventListener("keydown", onShellKeydown);

  const onLinkClick = (ev: MouseEvent): void => {
    const target = ev.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest<HTMLAnchorElement>("a[data-route]");
    const kind = anchor?.dataset["route"];
    if (!anchor || !kind) return;
    ev.preventDefault();
    setMenuOpen(false);
    if (kind === "home" || kind === "about" || kind === "watch" || kind === "blind-listen" || kind === "download") {
      onNavigate({ kind });
    }
  };
  root.addEventListener("click", onLinkClick);

  let bootFrame = 0;
  let bootFallbackTimer: number | null = null;
  let bootDone = false;
  const finishBoot = (): void => {
    if (bootDone) return;
    bootDone = true;
    window.cancelAnimationFrame(bootFrame);
    if (bootFallbackTimer !== null) {
      window.clearTimeout(bootFallbackTimer);
      bootFallbackTimer = null;
    }
    loaderEl?.classList.add("is-done");
    revealHud();
  };

  if (reducedMotion) {
    finishBoot();
  } else {
    const bootStart = performance.now();
    const totalTicks = 72;
    bootFallbackTimer = window.setTimeout(finishBoot, 700);
    const stepBoot = (now: number): void => {
      const progress = Math.max(0, Math.min(1, (now - bootStart) / 480));
      const filled = Math.round(progress * totalTicks);
      if (loaderPct) loaderPct.textContent = String(Math.round(progress * 100)).padStart(2, "0");
      if (loaderTicks) loaderTicks.textContent = "|".repeat(filled);
      if (loaderDashes) loaderDashes.textContent = "-".repeat(Math.max(0, totalTicks - filled));
      if (progress < 1) {
        bootFrame = window.requestAnimationFrame(stepBoot);
      } else {
        window.setTimeout(finishBoot, 70);
      }
    };
    bootFrame = window.requestAnimationFrame(stepBoot);
  }

  let switchTimer: number | null = null;
  let clearFxTimer: number | null = null;

  const setActiveRoute = (route: Route): void => {
    const activeKey = route.kind === "work" ? "home" : route.kind;
    const lockStage = route.kind === "home" || route.kind === "watch";
    stage.classList.toggle("is-locked", lockStage);
    stage.classList.toggle("is-filmstrip", route.kind === "work");
    webglHost.classList.toggle("is-active", route.kind === "home");
    cursor.clear();
    for (const link of root.querySelectorAll<HTMLAnchorElement>("a[data-route]")) {
      if (link.classList.contains("hud-brand")) continue;
      if (link.dataset["route"] === activeKey) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  };

  const triggerChannelSwitch = (onSwap: () => void): void => {
    if (switchTimer !== null) window.clearTimeout(switchTimer);
    if (clearFxTimer !== null) window.clearTimeout(clearFxTimer);
    cursor.clear();
    if (reducedMotion || !channelFx) {
      stage.classList.add("is-fading");
      switchTimer = window.setTimeout(() => {
        onSwap();
        stage.scrollTop = 0;
        stage.classList.remove("is-fading");
      }, 120);
      return;
    }
    channelFx.classList.remove("is-switching");
    void channelFx.offsetWidth;
    channelFx.classList.add("is-switching");
    switchTimer = window.setTimeout(() => {
      onSwap();
      stage.scrollTop = 0;
    }, 110);
    clearFxTimer = window.setTimeout(() => {
      channelFx.classList.remove("is-switching");
    }, 430);
  };

  return {
    stage,
    webglHost,
    cursor,
    setActiveRoute,
    triggerChannelSwitch,
    closeMobileMenu: () => setMenuOpen(false),
    dispose: () => {
      disposeBend();
      disposeScanlines();
      disposeGlass();
      cursor.dispose();
      window.clearInterval(clockInterval);
      window.cancelAnimationFrame(bootFrame);
      if (bootFallbackTimer !== null) window.clearTimeout(bootFallbackTimer);
      if (switchTimer !== null) window.clearTimeout(switchTimer);
      if (clearFxTimer !== null) window.clearTimeout(clearFxTimer);
      bwBtn?.removeEventListener("click", onBwClick);
      menuBtn?.removeEventListener("click", onMenuClick);
      window.removeEventListener("keydown", onShellKeydown);
      root.removeEventListener("click", onLinkClick);
    },
  };
}
