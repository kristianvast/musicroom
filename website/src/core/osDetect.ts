export function detectSourceLabel(userAgent: string): string {
  const ua = userAgent.toLowerCase();
  if (ua.includes("iphone") || ua.includes("ipad") || ua.includes("ipod")) {
    return "IOS";
  }
  if (ua.includes("android")) {
    return "ANDROID";
  }
  if (ua.includes("mac os") || ua.includes("macintosh")) {
    return "MAC";
  }
  if (ua.includes("windows")) {
    return "WIN";
  }
  if (ua.includes("linux")) {
    return "LINUX";
  }
  return "DECK";
}

function padTwo(value: number): string {
  return String(Math.floor(Math.max(0, value))).padStart(2, "0");
}

export function formatTapeCounter(elapsedSeconds: number): string {
  const total = Math.max(0, Math.floor(elapsedSeconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return `${padTwo(hours)}:${padTwo(minutes)}:${padTwo(seconds)}`;
}

export function formatLocalClock(date: Date): string {
  const hh = padTwo(date.getHours());
  const mm = padTwo(date.getMinutes());
  const parts = new Intl.DateTimeFormat("en-US", { timeZoneName: "short" }).formatToParts(date);
  const tz = parts.find((p) => p.type === "timeZoneName")?.value ?? "LOC";
  return `${hh}:${mm} ${tz.toUpperCase()}`;
}
