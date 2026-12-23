// Canvas helpers for the "Auto vs. Inizio" comparison slider. Browser-only.

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

/** Resize a canvas to its CSS box and (re)build its layers when the size changes. */
export function sizeCanvas(canvas, cache, build) {
  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(40, Math.round(r.width));
  const h = Math.max(40, Math.round(r.height));
  if (!cache.st || cache.w !== w || cache.h !== h || cache.dpr !== dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    cache.w = w;
    cache.h = h;
    cache.dpr = dpr;
    cache.st = build(w, h, dpr);
    cache.drawn = -1;
  }
  return cache;
}
