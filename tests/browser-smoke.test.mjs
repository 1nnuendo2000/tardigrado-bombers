import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('index.html inline avvia titolo, menu e primo stage senza errori', async () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const match = html.match(/<script type="module">([\s\S]*?)<\/script>/);
  assert.ok(match, 'modulo inline presente');

  const listeners = new Map();
  const context2d = new Proxy({
    createRadialGradient: () => ({ addColorStop() {} }),
  }, {
    get(target, property) {
      if (property in target) return target[property];
      return () => {};
    },
    set(target, property, value) {
      target[property] = value;
      return true;
    },
  });
  const canvas = { width: 384, height: 224, style: {}, getContext: () => context2d };
  globalThis.document = { getElementById: () => canvas };
  globalThis.window = {
    innerWidth: 384,
    innerHeight: 224,
    addEventListener(type, callback) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(callback);
    },
  };
  Object.defineProperty(globalThis, 'navigator', { value: { getGamepads: () => [] }, configurable: true });
  const values = new Map();
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
  let nextFrame = null;
  globalThis.requestAnimationFrame = (callback) => {
    nextFrame = callback;
    return 1;
  };
  globalThis.cancelAnimationFrame = () => {};
  const step = (time) => {
    const callback = nextFrame;
    nextFrame = null;
    if (callback) callback(time);
  };
  const key = (type, code) => {
    for (const callback of listeners.get(type) || []) callback({ code, preventDefault() {} });
  };
  const press = (code) => {
    key('keydown', code);
    key('keyup', code);
  };

  const source = Buffer.from(match[1]).toString('base64');
  await import(`data:text/javascript;base64,${source}`);
  step(0);
  step(16.67);
  press('Enter');
  step(33.34);
  press('Enter');
  step(50.01);
  press('Enter');
  step(66.68);
  press('Enter');
  step(83.35);
  for (let frame = 1; frame <= 30; frame += 1) step(83.35 + frame * 16.67);
  assert.ok(nextFrame, 'loop animation frame attivo');
});
