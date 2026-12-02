import * as THREE from "three";
import { renderCatalogSleeveSvg } from "../art/sleeveArt";
import type { CatalogRecord } from "../data/catalog";

function svgToImage(svgText: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (ev) => {
      URL.revokeObjectURL(url);
      reject(new Error(`SVG texture load failed: ${String(ev)}`));
    };
    img.src = url;
  });
}

function addCardboardWear(ctx: CanvasRenderingContext2D, size: number, seed: number): void {
  let s = seed * 16807 % 2147483647;
  const rand = (): number => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
  ctx.save();
  for (let i = 0; i < 36; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const a = rand() * Math.PI * 2;
    const len = 18 + rand() * 90;
    ctx.strokeStyle = `rgba(255, 250, 240, ${(0.03 + rand() * 0.06).toFixed(3)})`;
    ctx.lineWidth = 0.6 + rand() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  const edge = ctx.createRadialGradient(size / 2, size / 2, size * 0.36, size / 2, size / 2, size * 0.72);
  edge.addColorStop(0, "rgba(0,0,0,0)");
  edge.addColorStop(1, "rgba(0,0,0,0.28)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();
}

export function createSleeveFrontTexture(record: CatalogRecord, seed: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = record.sleeveTone;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#ece9e1";
    ctx.font = "400 72px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(record.title, size / 2, size / 2);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const svg = renderCatalogSleeveSvg(record);
  void svgToImage(svg).then(
    (img) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      addCardboardWear(ctx, size, seed + 11);
      texture.needsUpdate = true;
    },
    () => undefined,
  );

  return texture;
}

export function createSpineTexture(record: CatalogRecord): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#191816";
    ctx.fillRect(0, 0, 128, 1024);
    ctx.strokeStyle = "rgba(236, 233, 225, 0.25)";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 120, 1016);
    ctx.save();
    ctx.translate(64, 512);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "#b8b3a8";
    ctx.font = "500 28px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${record.catalogNo}  ·  ${record.shortTitle}  ·  ${record.year}`, 0, 0);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createVinylDiscTexture(record: CatalogRecord): THREE.CanvasTexture {
  const size = 1024;
  const half = size / 2;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#0d0c0b";
    ctx.fillRect(0, 0, size, size);

    for (let r = half - 8; r > half * 0.32; r -= 3.2) {
      const band = Math.sin(r * 0.14) * 0.5 + 0.5;
      ctx.beginPath();
      ctx.arc(half, half, r, 0, Math.PI * 2);
      ctx.strokeStyle = band > 0.5 ? "rgba(255,252,245,0.085)" : "rgba(0,0,0,0.55)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    const sheen = ctx.createConicGradient(0.4, half, half);
    sheen.addColorStop(0, "rgba(255,255,255,0.16)");
    sheen.addColorStop(0.14, "rgba(255,255,255,0)");
    sheen.addColorStop(0.5, "rgba(255,255,255,0.14)");
    sheen.addColorStop(0.65, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(255,255,255,0.16)");
    ctx.fillStyle = sheen;
    ctx.beginPath();
    ctx.arc(half, half, half - 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(half, half, half * 0.31, 0, Math.PI * 2);
    ctx.fillStyle = record.accent;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(half, half, half * 0.28, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(17,17,17,0.55)";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#161513";
    ctx.font = "600 26px monospace";
    ctx.textAlign = "center";
    ctx.fillText("THE MUSIC ROOM.", half, half - 76);
    ctx.font = "500 22px monospace";
    ctx.fillText(record.catalogNo, half, half + 92);

    ctx.beginPath();
    ctx.arc(half, half, 22, 0, Math.PI * 2);
    ctx.fillStyle = "#0a0a0a";
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
