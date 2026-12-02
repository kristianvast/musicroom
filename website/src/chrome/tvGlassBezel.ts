import { CRT_CURVE_K } from "./crtOptics";

function barrelProject(u: number, v: number, cx: number, cy: number, rx: number, ry: number): [number, number] {
  const bx = u / (1 + CRT_CURVE_K * 0.55 * v * v);
  const by = v / (1 + CRT_CURVE_K * 0.55 * u * u);
  return [cx + bx * rx, cy + by * ry];
}

function traceSmoothBulgedTube(ctx: CanvasRenderingContext2D, w: number, h: number, inset: number): void {
  const cx = w / 2;
  const cy = h / 2;
  const rx = w / 2 - inset;
  const ry = h / 2 - inset;
  const r = 0.085;
  const pts: Array<[number, number]> = [];
  const edgeSteps = 28;
  const arcSteps = 14;

  const pushUv = (u: number, v: number): void => {
    pts.push(barrelProject(u, v, cx, cy, rx, ry));
  };

  for (let i = 0; i <= edgeSteps; i += 1) pushUv(-1 + r + ((2 - 2 * r) * i) / edgeSteps, -1);
  for (let i = 1; i <= arcSteps; i += 1) {
    const a = -Math.PI / 2 + (Math.PI / 2) * (i / arcSteps);
    pushUv(1 - r + Math.cos(a) * r, -1 + r + Math.sin(a) * r);
  }
  for (let i = 1; i <= edgeSteps; i += 1) pushUv(1, -1 + r + ((2 - 2 * r) * i) / edgeSteps);
  for (let i = 1; i <= arcSteps; i += 1) {
    const a = (Math.PI / 2) * (i / arcSteps);
    pushUv(1 - r + Math.cos(a) * r, 1 - r + Math.sin(a) * r);
  }
  for (let i = 1; i <= edgeSteps; i += 1) pushUv(1 - r - ((2 - 2 * r) * i) / edgeSteps, 1);
  for (let i = 1; i <= arcSteps; i += 1) {
    const a = Math.PI / 2 + (Math.PI / 2) * (i / arcSteps);
    pushUv(-1 + r + Math.cos(a) * r, 1 - r + Math.sin(a) * r);
  }
  for (let i = 1; i <= edgeSteps; i += 1) pushUv(-1, 1 - r - ((2 - 2 * r) * i) / edgeSteps);
  for (let i = 1; i < arcSteps; i += 1) {
    const a = Math.PI + (Math.PI / 2) * (i / arcSteps);
    pushUv(-1 + r + Math.cos(a) * r, -1 + r + Math.sin(a) * r);
  }

  for (let i = 0; i < pts.length; i += 1) {
    const p = pts[i];
    if (!p) continue;
    if (i === 0) ctx.moveTo(p[0], p[1]);
    else ctx.lineTo(p[0], p[1]);
  }
  ctx.closePath();
}

export function mountTvGlassBezel(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => undefined;

  const draw = (): void => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const inset = Math.max(5, Math.min(w, h) * 0.012);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    traceSmoothBulgedTube(ctx, w, h, inset);
    ctx.fillStyle = "#040404";
    ctx.fill("evenodd");
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    traceSmoothBulgedTube(ctx, w, h, inset);
    ctx.clip();

    const vig = ctx.createRadialGradient(
      w * 0.5,
      h * 0.48,
      Math.min(w, h) * 0.34,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * 0.66,
    );
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(0.7, "rgba(0,0,0,0.22)");
    vig.addColorStop(1, "rgba(0,0,0,0.78)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    const glare = ctx.createLinearGradient(w * 0.54, 0, w * 0.94, h * 0.62);
    glare.addColorStop(0, "rgba(255,252,245,0)");
    glare.addColorStop(0.36, "rgba(255,252,245,0.055)");
    glare.addColorStop(0.54, "rgba(255,252,245,0.015)");
    glare.addColorStop(0.72, "rgba(255,252,245,0.04)");
    glare.addColorStop(1, "rgba(255,252,245,0)");
    ctx.fillStyle = glare;
    ctx.fillRect(0, 0, w, h);

    const topRim = ctx.createLinearGradient(0, inset, 0, inset + h * 0.085);
    topRim.addColorStop(0, "rgba(236,233,225,0.16)");
    topRim.addColorStop(0.35, "rgba(236,233,225,0.04)");
    topRim.addColorStop(1, "rgba(236,233,225,0)");
    ctx.fillStyle = topRim;
    ctx.fillRect(0, 0, w, h * 0.14);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    traceSmoothBulgedTube(ctx, w, h, inset);
    ctx.lineWidth = Math.max(2, Math.min(w, h) * 0.0045);
    ctx.strokeStyle = "rgba(236, 233, 225, 0.14)";
    ctx.stroke();

    ctx.beginPath();
    traceSmoothBulgedTube(ctx, w, h, inset + 3);
    ctx.lineWidth = 8;
    ctx.strokeStyle = "rgba(0, 0, 0, 0.58)";
    ctx.stroke();
    ctx.restore();
  };

  draw();
  const ro = new ResizeObserver(draw);
  ro.observe(canvas);
  return () => ro.disconnect();
}
