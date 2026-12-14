export function initPinchZoom({
  containerEl,
  minusBtn = null,
  plusBtn = null,
  cssVar = "--excerpt-size",
  storageKey = "pwa_reader_zoom_v1",
  min = 0.85,
  max = 1.6,
  step = 0.1,
  initial = 1.05
} = {}) {
  if (!containerEl) return null;

  const clamp = (v) => Math.min(max, Math.max(min, Math.round(v * 100) / 100));
  let size = initial;
  try {
    const saved = parseFloat(localStorage.getItem(storageKey) || "");
    if (!Number.isNaN(saved)) size = clamp(saved);
  } catch {}

  const apply = (next) => {
    size = clamp(next);
    containerEl.style.setProperty(cssVar, `${size}rem`);
    try { localStorage.setItem(storageKey, String(size)); } catch {}
    return size;
  };

  apply(size);
  if (minusBtn) minusBtn.addEventListener("click", () => apply(size - step));
  if (plusBtn) plusBtn.addEventListener("click", () => apply(size + step));

  let startDist = 0;
  let startSize = size;
  const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

  containerEl.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches.length === 2) {
      startDist = dist(e.touches);
      startSize = size;
    }
  }, { passive: true });

  containerEl.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches.length === 2 && startDist > 0) {
      apply(startSize * (dist(e.touches) / startDist));
    }
  }, { passive: true });

  return { setSize: apply, getSize: () => size };
}
