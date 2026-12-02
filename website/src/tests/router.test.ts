import { describe, expect, test } from "bun:test";
import { parseRoute, routeToHash, sameRoute } from "../core/router";

describe("router", () => {
  test("parses all channels and aliases cleanly", () => {
    expect(parseRoute("")).toEqual({ kind: "home" });
    expect(parseRoute("#/")).toEqual({ kind: "home" });
    expect(parseRoute("#/about")).toEqual({ kind: "about" });
    expect(parseRoute("/profile")).toEqual({ kind: "about" });
    expect(parseRoute("#/watch")).toEqual({ kind: "watch" });
    expect(parseRoute("/news-watch")).toEqual({ kind: "watch" });
    expect(parseRoute("#/blind-listen")).toEqual({ kind: "blind-listen" });
    expect(parseRoute("#/download")).toEqual({ kind: "download" });
    expect(parseRoute("#/work/grupai")).toEqual({ kind: "work", slug: "grupai" });
  });

  test("falls back to home on unknown slugs or paths", () => {
    expect(parseRoute("#/work/not-a-record")).toEqual({ kind: "home" });
    expect(parseRoute("/missing/route")).toEqual({ kind: "home" });
  });

  test("round-trips every route through routeToHash", () => {
    const routes = [
      { kind: "home" },
      { kind: "work", slug: "record-shop" },
      { kind: "about" },
      { kind: "watch" },
      { kind: "blind-listen" },
      { kind: "download" },
    ] as const;

    for (const r of routes) {
      expect(sameRoute(parseRoute(routeToHash(r)), r)).toBe(true);
    }
  });
});
