export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export const lerp = (from, to, amount) => from + (to - from) * amount;

export const approach = (value, target, amount) => {
  if (value < target) return Math.min(value + amount, target);
  if (value > target) return Math.max(value - amount, target);
  return target;
};

export const sign = (value) => Math.sign(value) || 0;

export const rectsOverlap = (a, b) => (
  a.x < b.x + b.w &&
  a.x + a.w > b.x &&
  a.y < b.y + b.h &&
  a.y + a.h > b.y
);

export const pointInRect = (x, y, rect) => (
  x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h
);

export const distanceBetween = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

export const formatTime = (frames) => {
  const totalSeconds = Math.max(0, frames / 60);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const hundredths = Math.floor((totalSeconds % 1) * 100);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(hundredths).padStart(2, '0')}`;
};

export const createRng = (seed = 1) => {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
};

export const chooseRng = (rng, values) => values[Math.floor(rng() * values.length) % values.length];
