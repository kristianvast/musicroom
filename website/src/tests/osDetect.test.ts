import { describe, expect, test } from "bun:test";
import { detectSourceLabel, formatLocalClock, formatTapeCounter } from "../core/osDetect";

describe("osDetect", () => {
  test("identifies common desktop and mobile platforms", () => {
    expect(detectSourceLabel("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)")).toBe("MAC");
    expect(detectSourceLabel("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe("WIN");
    expect(detectSourceLabel("Mozilla/5.0 (X11; Linux x86_64)")).toBe("LINUX");
    expect(detectSourceLabel("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)")).toBe("IOS");
    expect(detectSourceLabel("Mozilla/5.0 (Linux; Android 15)")).toBe("ANDROID");
    expect(detectSourceLabel("CustomUserAgent")).toBe("DECK");
  });

  test("formats tape counter as zero-padded HH:MM:SS", () => {
    expect(formatTapeCounter(0)).toBe("00:00:00");
    expect(formatTapeCounter(65)).toBe("00:01:05");
    expect(formatTapeCounter(3661)).toBe("01:01:01");
    expect(formatTapeCounter(-10)).toBe("00:00:00");
  });

  test("formats local clock with HH:MM and timezone label", () => {
    const out = formatLocalClock(new Date(2026, 10, 24, 9, 7, 0));
    expect(out).toMatch(/^09:07 [A-Z0-9+-]+$/);
  });
});
