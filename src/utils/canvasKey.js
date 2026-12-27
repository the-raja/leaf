import { clamp } from './math.js';

export function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function whiteKeyImageData(ctx, w, h) {
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const m = Math.max(255 - r, 255 - g, 255 - b);
    const a = clamp((m - 14) / 46, 0, 1);
    if (a <= 0) {
      d[i + 3] = 0;
    } else if (a < 1) {
      d[i]     = clamp(Math.round(255 - (255 - r) / a), 0, 255);
      d[i + 1] = clamp(Math.round(255 - (255 - g) / a), 0, 255);
      d[i + 2] = clamp(Math.round(255 - (255 - b) / a), 0, 255);
      d[i + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

export function processDunes(img, canvas) {
  if (!img) return;
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  whiteKeyImageData(ctx, canvas.width, canvas.height);
}

export function processFlowers(img, leftCanvas, rightCanvas) {
  if (!img) return;
  const scale = img.naturalWidth / 2048;
  const off = document.createElement('canvas');
  off.width = img.naturalWidth;
  off.height = img.naturalHeight;
  const octx = off.getContext('2d', { willReadFrequently: true });
  octx.drawImage(img, 0, 0);
  whiteKeyImageData(octx, off.width, off.height);

  const cropTo = (canvas, bx, by, bw, bh) => {
    const sx = Math.round(bx * scale);
    const sy = Math.round(by * scale);
    const sw = Math.round(bw * scale);
    const sh = Math.round(bh * scale);
    canvas.width = sw;
    canvas.height = sh;
    canvas.getContext('2d').drawImage(off, sx, sy, sw, sh, 0, 0, sw, sh);
  };

  cropTo(leftCanvas, 0, 314, 579, 838);
  cropTo(rightCanvas, 1431, 363, 617, 789);
}

export function processFunnel(img, canvas) {
  if (!img) return;
  const scale = img.naturalWidth / 2880;
  const off = document.createElement('canvas');
  off.width = img.naturalWidth;
  off.height = img.naturalHeight;
  const octx = off.getContext('2d', { willReadFrequently: true });
  octx.drawImage(img, 0, 0);

  // Sample 24x24 patch at (4, 4) for flat backdrop colour B
  const px = Math.round(4 * scale);
  const ps = Math.max(4, Math.round(24 * scale));
  const patch = octx.getImageData(px, px, ps, ps).data;
  let br = 0;
  let bg = 0;
  let bb = 0;
  const count = patch.length / 4;
  for (let i = 0; i < patch.length; i += 4) {
    br += patch[i];
    bg += patch[i + 1];
    bb += patch[i + 2];
  }
  br /= count;
  bg /= count;
  bb /= count;

  const sx = Math.round(622 * scale);
  const sy = Math.round(184 * scale);
  const sw = Math.round(1636 * scale);
  const sh = Math.round(2578 * scale);

  canvas.width = sw;
  canvas.height = sh;
  const ctx = canvas.getContext('2d');
  const imgData = octx.getImageData(sx, sy, sw, sh);
  const d = imgData.data;

  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const dist = Math.hypot(r - br, g - bg, b - bb);
    let a = clamp((dist - 5) / 70, 0, 1);
    if (a === 0) {
      d[i + 3] = 0;
    } else {
      a = Math.min(1, a * 1.05 + 0.04);
      d[i]     = clamp(Math.round(br + (r - br) / a), 0, 255);
      d[i + 1] = clamp(Math.round(bg + (g - bg) / a), 0, 255);
      d[i + 2] = clamp(Math.round(bb + (b - bb) / a), 0, 255);
      d[i + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(imgData, 0, 0);
}
