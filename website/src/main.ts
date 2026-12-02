import "./styles/tokens.css";
import "./styles/crt.css";
import "./styles/layout.css";
import "./styles/views.css";

import { mountCrtShell } from "./chrome/crtShell";
import {
  assertNever,
  parseRoute,
  routeLabel,
  routeToHash,
  sameRoute,
  type Route,
} from "./core/router";
import { mountAboutView } from "./views/aboutView";
import { mountBlindListenView } from "./views/blindListenView";
import { mountDownloadView } from "./views/downloadView";
import { mountDossierView } from "./views/dossierView";
import { mountHomeView, type ViewHandle } from "./views/homeView";
import { mountWatchView } from "./views/watchView";

function readInitialRoute(): Route {
  if (window.location.hash && window.location.hash !== "#") {
    return parseRoute(window.location.hash);
  }
  return parseRoute(window.location.pathname);
}

function bootstrap(): void {
  const root = document.getElementById("app");
  if (!root) {
    throw new Error("Root #app element not found");
  }

  let currentRoute: Route = readInitialRoute();
  let lastCarouselIndex = 0;
  let activeView: ViewHandle | null = null;

  const navigate = (nextRoute: Route, animate = true): void => {
    if (sameRoute(currentRoute, nextRoute) && activeView !== null) {
      return;
    }
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
    currentRoute = nextRoute;
    const renderView = (): void => {
      activeView?.dispose();
      shell.setActiveRoute(currentRoute);
      document.title = `The Music Room. — ${routeLabel(currentRoute)}`;
      switch (currentRoute.kind) {
        case "home":
          activeView = mountHomeView(
            shell.stage,
            shell.webglHost,
            lastCarouselIndex,
            (idx) => {
              lastCarouselIndex = idx;
            },
            (r) => navigate(r, true),
            shell.cursor,
          );
          break;
        case "work":
          activeView = mountDossierView(
            shell.stage,
            currentRoute.slug,
            (r) => navigate(r, true),
            shell.cursor,
          );
          break;
        case "about":
          activeView = mountAboutView(shell.stage, (r) => navigate(r, true), shell.cursor);
          break;
        case "watch":
          activeView = mountWatchView(shell.stage, (r) => navigate(r, true), shell.cursor);
          break;
        case "blind-listen":
          activeView = mountBlindListenView(shell.stage, shell.cursor);
          break;
        case "download":
          activeView = mountDownloadView(shell.stage);
          break;
        default:
          assertNever(currentRoute);
      }
      const heading = shell.stage.querySelector<HTMLElement>("h1");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      } else {
        shell.stage.focus({ preventScroll: true });
      }
    };

    if (animate && activeView !== null) {
      shell.triggerChannelSwitch(renderView);
    } else {
      renderView();
    }
  };

  const shell = mountCrtShell(root, (r) => navigate(r, true));

  window.addEventListener("hashchange", () => {
    navigate(parseRoute(window.location.hash), true);
  });

  window.addEventListener("popstate", () => {
    navigate(readInitialRoute(), true);
  });

  navigate(currentRoute, false);
}

bootstrap();
