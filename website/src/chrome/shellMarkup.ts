import { formatLocalClock } from "../core/osDetect";
import { routeToHash, type Route } from "../core/router";
import { iconHomeBars, iconSpectrum } from "./icons";

type NavTarget = {
  readonly route: Route;
  readonly label: string;
};

const NAV_ITEMS: readonly NavTarget[] = [
  { route: { kind: "about" }, label: "ABOUT" },
  { route: { kind: "watch" }, label: "WATCH" },
  { route: { kind: "blind-listen" }, label: "BLIND LISTEN" },
  { route: { kind: "download" }, label: "GET IT" },
];

export function renderCrtShellMarkup(sourceLabel: string): string {
  const navMarkup = NAV_ITEMS.map(
    (item, idx) =>
      `<span class="rv"><span class="rv-i" style="transition-delay:${220 + idx * 55}ms"><a class="hud-link" data-route="${item.route.kind}" href="${routeToHash(item.route)}">${item.label}</a></span></span>`,
  ).join("");

  const mobileNavMarkup = [
    `<a class="hud-link" data-route="home" href="#/">Home</a>`,
    `<a class="hud-link" data-route="about" href="#/about">About</a>`,
    `<a class="hud-link" data-route="watch" href="#/watch">Release Watch</a>`,
    `<a class="hud-link" data-route="blind-listen" href="#/blind-listen">Blind Listen</a>`,
    `<a class="hud-link" data-route="download" href="#/download">Get It</a>`,
  ].join("");

  return `
    <div class="crt-shell">
      <div class="crt-tube" data-crt-tube>
        <header class="crt-head" aria-label="Broadcast navigation">
          <div class="hud-left">
            <span class="rv"><span class="rv-i" style="transition-delay:120ms"><a class="hud-link" data-route="home" href="#/">
              ${iconHomeBars()}<span>HOME</span>
            </a></span></span>
            <span class="rv"><span class="rv-i" style="transition-delay:170ms"><span class="hud-counter tabular" data-counter aria-label="Session tape counter">00:00:00</span></span></span>
          </div>

          <a class="hud-brand" data-route="home" href="#/" aria-label="The Music Room home">
            <span class="hud-brand-top">
              ${iconSpectrum()}
              <span class="hud-wordmark">The Music Room.</span>
            </span>
            <span class="hud-brand-rule" aria-hidden="true"></span>
            <span class="hud-brand-meta">
              <span class="rv"><span class="rv-i" style="transition-delay:70ms">RELEASE</span></span>
              <span class="rv"><span class="rv-i tabular" style="transition-delay:70ms">2026</span></span>
            </span>
          </a>

          <nav class="hud-nav" aria-label="Primary channels">
            ${navMarkup}
          </nav>

          <button type="button" class="hud-menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="mobile-drawer">
            MENU
          </button>
        </header>

        <main class="crt-stage" id="crt-stage" tabindex="-1"></main>

        <footer class="crt-foot" aria-label="Broadcast status bar">
          <div class="foot-left">
            <span class="rv"><span class="rv-i" style="transition-delay:120ms"><span class="foot-clock tabular" data-clock>${formatLocalClock(new Date())}</span></span></span>
            <span class="rv"><span class="rv-i" style="transition-delay:160ms"><button
              type="button"
              class="bw-switch hud-btn"
              role="switch"
              aria-checked="false"
              data-bw-toggle
            >
              <span>B&amp;W</span>
              <span class="bw-state" data-bw-label>[OFF]</span>
            </button></span></span>
          </div>
          <span class="rv"><span class="rv-i" style="transition-delay:200ms"><span class="foot-center">AGPL-3.0 · LOCAL-FIRST RECORDS</span></span></span>
          <div class="foot-right">
            <span class="rv"><span class="rv-i" style="transition-delay:220ms"><span class="foot-source">SOURCE: <strong>${sourceLabel}</strong></span></span></span>
            <span class="rv"><span class="rv-i" style="transition-delay:250ms"><a
              class="hud-link"
              href="https://github.com/Dbreen101/musicroom"
              target="_blank"
              rel="noopener noreferrer"
            >GITHUB</a></span></span>
          </div>
        </footer>

        <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
          ${mobileNavMarkup}
        </div>

        <div class="crt-scanlines" aria-hidden="true"></div>
        <div class="crt-roll" aria-hidden="true"></div>
        <div class="crt-grain" aria-hidden="true"></div>
        <div class="crt-glass" aria-hidden="true"></div>
        <div class="crt-channel-fx" data-channel-fx aria-hidden="true"></div>

        <div class="crt-loader" data-loader aria-hidden="true">
          <div class="crt-loader-meta">
            <span>LOADING TAPE</span>
            <span class="tabular" data-loader-pct>00</span>
          </div>
          <div class="crt-loader-bar">
            <span class="crt-loader-ticks" data-loader-ticks></span>
            <span class="crt-loader-dashes" data-loader-dashes></span>
          </div>
        </div>
      </div>
    </div>
  `;
}
