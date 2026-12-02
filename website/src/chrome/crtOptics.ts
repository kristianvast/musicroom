export const CRT_CURVE_K = 0.16;

export type ScreenPoint = {
  readonly x: number;
  readonly y: number;
};

export function unbendPoint(clientX: number, clientY: number, rect: DOMRect): ScreenPoint {
  const rx = rect.width / 2;
  const ry = rect.height / 2;
  if (rx <= 0 || ry <= 0) return { x: clientX, y: clientY };
  const nx = (clientX - rect.left - rx) / rx;
  const ny = (clientY - rect.top - ry) / ry;
  return {
    x: rect.left + rx + nx * (1 + CRT_CURVE_K * ny * ny) * rx,
    y: rect.top + ry + ny * (1 + CRT_CURVE_K * nx * nx) * ry,
  };
}

let bendFilterSeq = 0;

function ensureSvgDefs(): SVGDefsElement {
  const existing = document.querySelector<SVGDefsElement>("#crt-svg-defs");
  if (existing) return existing;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.position = "absolute";
  svg.style.pointerEvents = "none";
  const defs = document.createElementNS(ns, "defs");
  defs.id = "crt-svg-defs";
  svg.appendChild(defs);
  document.body.appendChild(svg);
  return defs;
}

function buildDisplacementMapDataUrl(width: number, height: number, scale: number): string {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(size, size);
  const halfW = width / 2;
  const halfH = height / 2;
  for (let y = 0; y < size; y += 1) {
    const sy = ((y + 0.5) / size) * 2 - 1;
    for (let x = 0; x < size; x += 1) {
      const sx = ((x + 0.5) / size) * 2 - 1;
      const dx = CRT_CURVE_K * sx * sy * sy * halfW;
      const dy = CRT_CURVE_K * sy * sx * sx * halfH;
      const idx = (y * size + x) * 4;
      img.data[idx] = Math.max(0, Math.min(255, Math.round((0.5 + dx / scale) * 255)));
      img.data[idx + 1] = Math.max(0, Math.min(255, Math.round((0.5 + dy / scale) * 255)));
      img.data[idx + 2] = 128;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

export function attachCrtDomBend(target: HTMLElement): () => void {
  const ns = "http://www.w3.org/2000/svg";
  const defs = ensureSvgDefs();
  const filterId = `crt-bend-${++bendFilterSeq}`;
  const filter = document.createElementNS(ns, "filter");
  filter.id = filterId;
  filter.setAttribute("x", "0");
  filter.setAttribute("y", "0");
  filter.setAttribute("width", "1");
  filter.setAttribute("height", "1");
  filter.setAttribute("primitiveUnits", "userSpaceOnUse");
  filter.setAttribute("color-interpolation-filters", "sRGB");

  const feImage = document.createElementNS(ns, "feImage");
  feImage.setAttribute("preserveAspectRatio", "none");
  feImage.setAttribute("result", "map");

  const feDisp = document.createElementNS(ns, "feDisplacementMap");
  feDisp.setAttribute("in", "SourceGraphic");
  feDisp.setAttribute("in2", "map");
  feDisp.setAttribute("xChannelSelector", "R");
  feDisp.setAttribute("yChannelSelector", "G");

  filter.append(feImage, feDisp);
  defs.appendChild(filter);

  let lastKey = "";
  const update = (): void => {
    const w = target.offsetWidth;
    const h = target.offsetHeight;
    if (w < 32 || h < 32) return;
    const key = `${w}x${h}`;
    if (key === lastKey) return;
    lastKey = key;
    const scale = CRT_CURVE_K * Math.max(w, h);
    feImage.setAttribute("x", "0");
    feImage.setAttribute("y", "0");
    feImage.setAttribute("width", String(w));
    feImage.setAttribute("height", String(h));
    feImage.setAttribute("href", buildDisplacementMapDataUrl(w, h, scale));
    feDisp.setAttribute("scale", String(scale));
    target.style.filter = `url(#${filterId})`;
  };

  let forwarding = false;
  const onBentClick = (ev: MouseEvent): void => {
    if (forwarding || !ev.isTrusted || !target.style.filter) return;
    const rawTarget = ev.target instanceof Element ? ev.target.closest("button, a") : null;
    if (rawTarget) return;
    const rect = target.getBoundingClientRect();
    const unbent = unbendPoint(ev.clientX, ev.clientY, rect);
    const hit = document.elementFromPoint(unbent.x, unbent.y);
    const interactive = hit?.closest<HTMLElement>("button, a");
    if (interactive && target.contains(interactive)) {
      ev.preventDefault();
      ev.stopPropagation();
      forwarding = true;
      interactive.click();
      forwarding = false;
    }
  };

  target.addEventListener("click", onBentClick, true);
  update();
  const ro = new ResizeObserver(update);
  ro.observe(target);

  return () => {
    target.removeEventListener("click", onBentClick, true);
    ro.disconnect();
    target.style.filter = "";
    filter.remove();
  };
}

export function mountCurvedScanlines(canvas: HTMLCanvasElement): () => void {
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

    const cx = w / 2;
    const cy = h / 2;
    ctx.fillStyle = "rgba(0, 0, 0, 0.30)";
    const pad = 3 * Math.ceil((h * CRT_CURVE_K) / 3);
    const stepX = 14;
    const maxX = stepX * Math.ceil((w + stepX) / stepX);

    for (let y0 = -pad; y0 < h + pad; y0 += 3) {
      ctx.beginPath();
      for (let x = 0; x <= maxX; x += stepX) {
        const nx = (x - cx) / cx;
        const y = cy + (y0 - cy) / (1 + CRT_CURVE_K * nx * nx);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let x = maxX; x >= 0; x -= stepX) {
        const nx = (x - cx) / cx;
        const y = cy + (y0 - cy) / (1 + CRT_CURVE_K * nx * nx) + 1;
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }
  };

  draw();
  const ro = new ResizeObserver(draw);
  ro.observe(canvas);
  return () => ro.disconnect();
}
