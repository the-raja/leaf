export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export const lerp = (a, b, t) => a + (b - a) * t;

/** Exact CSS cubic-bezier(0, 0, 0.58, 1) ease-out curve. */
export function easeOut(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const bx = 3 * 0.58;
  const ax = 1 - bx;
  const by = 3;
  const ay = 1 - by;
  let lo = 0;
  let hi = 1;
  let u = t;
  for (let i = 0; i < 16; i++) {
    u = (lo + hi) * 0.5;
    const x = ((ax * u + bx) * u) * u;
    if (x < t) lo = u;
    else hi = u;
  }
  return ((ay * u + by) * u) * u;
}
