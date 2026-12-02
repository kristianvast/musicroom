export type RecordSlug =
  | "your-room"
  | "grupai"
  | "record-shop"
  | "public-rooms"
  | "explore-plugins"
  | "paper-and-ink";

export type Route =
  | { readonly kind: "home" }
  | { readonly kind: "work"; readonly slug: RecordSlug }
  | { readonly kind: "about" }
  | { readonly kind: "watch" }
  | { readonly kind: "blind-listen" }
  | { readonly kind: "download" };

const VALID_SLUGS: ReadonlySet<string> = new Set<RecordSlug>([
  "your-room",
  "grupai",
  "record-shop",
  "public-rooms",
  "explore-plugins",
  "paper-and-ink",
]);

export function isRecordSlug(value: string): value is RecordSlug {
  return VALID_SLUGS.has(value);
}

export function assertNever(value: never): never {
  throw new Error(`Unhandled route variant: ${JSON.stringify(value)}`);
}

export function parseRoute(rawInput: string): Route {
  const cleaned = rawInput
    .replace(/^#/, "")
    .replace(/^\/+/, "")
    .replace(/\/+$/, "")
    .split("?")[0] ?? "";

  if (cleaned === "" || cleaned === "home") {
    return { kind: "home" };
  }
  if (cleaned === "about" || cleaned === "profile") {
    return { kind: "about" };
  }
  if (cleaned === "watch" || cleaned === "news-watch" || cleaned === "releases") {
    return { kind: "watch" };
  }
  if (cleaned === "blind-listen" || cleaned === "blind" || cleaned === "listen") {
    return { kind: "blind-listen" };
  }
  if (cleaned === "download" || cleaned === "get-it" || cleaned === "contact") {
    return { kind: "download" };
  }
  if (cleaned.startsWith("work/")) {
    const slug = cleaned.slice("work/".length);
    if (isRecordSlug(slug)) {
      return { kind: "work", slug };
    }
  }
  return { kind: "home" };
}

export function routeToHash(route: Route): string {
  switch (route.kind) {
    case "home":
      return "#/";
    case "work":
      return `#/work/${route.slug}`;
    case "about":
      return "#/about";
    case "watch":
      return "#/watch";
    case "blind-listen":
      return "#/blind-listen";
    case "download":
      return "#/download";
    default:
      return assertNever(route);
  }
}

export function routeLabel(route: Route): string {
  switch (route.kind) {
    case "home":
      return "HOME";
    case "work":
      return `DOSSIER · ${route.slug.toUpperCase().replace(/-/g, " ")}`;
    case "about":
      return "ABOUT";
    case "watch":
      return "RELEASE WATCH";
    case "blind-listen":
      return "BLIND LISTEN";
    case "download":
      return "GET IT";
    default:
      return assertNever(route);
  }
}

export function sameRoute(a: Route, b: Route): boolean {
  if (a.kind !== b.kind) {
    return false;
  }
  if (a.kind === "work" && b.kind === "work") {
    return a.slug === b.slug;
  }
  return true;
}
