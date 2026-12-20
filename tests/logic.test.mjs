import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PHYSICS, BOMB_RULES, VIEW_WIDTH, LEVEL_WIDTH } from '../game/config.js';
import { ITEM_CATALOG, ITEM_CATEGORIES, getItemById } from '../game/items.js';
import { ENEMY_SPECIES, ENEMY_TYPES } from '../game/enemies.js';
import { LEVELS } from '../game/levels.js';
import { getLevelLayoutKey } from '../game/level-schema.js';
import { createBomb, createPlayer } from '../game/entities.js';
import { PIXEL_GLYPHS } from '../engine/pixel-font.js';
import { createStorage } from '../engine/storage.js';

test('catalogo item: 50 totali e distribuzione 8+8+8+8+9+9', () => {
  assert.equal(ITEM_CATALOG.length, 50);
  assert.deepEqual(ITEM_CATEGORIES.map((category) => category.count), [8, 8, 8, 8, 9, 9]);
  for (const category of ITEM_CATEGORIES) {
    assert.equal(ITEM_CATALOG.filter((item) => item.category === category.id).length, category.count);
  }
  assert.equal(new Set(ITEM_CATALOG.map((item) => item.icon)).size, 50);
  for (const item of ITEM_CATALOG) {
    const rows = item.icon.split('/');
    assert.equal(rows.length, 7, item.id);
    assert.ok(rows.every((row) => row.length === 7), item.id);
  }
});

test('effetti item vincolanti e durate', () => {
  assert.equal(getItemById('saltoAlto').effect.amount, 0.25);
  assert.equal(getItemById('saltoAlto').effect.duration, 600);
  assert.equal(getItemById('velocita').effect.amount, 0.5);
  assert.equal(getItemById('velocita').effect.duration, 420);
  assert.equal(getItemById('immunita').effect.duration, 180);
  assert.equal(getItemById('rimbalzo').effect.amount, 2);
  assert.equal(getItemById('bombaPlus').effect.amount, 1);
  assert.equal(getItemById('diamante').points, 1000);
  assert.equal(getItemById('cipolla').points, 10);
});

test('21 nemici: 7 specie per 3 tier', () => {
  assert.equal(ENEMY_SPECIES.length, 7);
  assert.equal(ENEMY_TYPES.length, 21);
  for (const species of ENEMY_SPECIES) {
    const types = ENEMY_TYPES.filter((enemy) => enemy.species === species.id);
    assert.deepEqual(types.map((enemy) => enemy.tier), [1, 2, 3]);
  }
});

test('100 stage, 10 per area, layout tutti distinti', () => {
  assert.equal(LEVELS.length, 100);
  assert.equal(new Set(LEVELS.map(getLevelLayoutKey)).size, 100);
  for (let area = 1; area <= 10; area += 1) {
    assert.equal(LEVELS.filter((level) => level.area === area).length, 10);
  }
  const usedEnemies = new Set(LEVELS.flatMap((level) => level.enemies.map((enemy) => enemy.type)));
  assert.equal(usedEnemies.size, 21);
  for (const level of LEVELS) {
    const types = new Set(level.enemies.map((enemy) => enemy.type));
    assert.ok(types.size >= 2 && types.size <= 3, `stage ${level.id}`);
    assert.ok(level.hidden && getItemById(level.hidden.item), `item.stage ${level.id}`);
    assert.ok(['eliminazione', 'raccolta', 'sopravvivenza'].includes(level.winCondition));
    assert.equal(level.width, LEVEL_WIDTH);
  }
  assert.ok(Math.abs(VIEW_WIDTH / LEVEL_WIDTH - 0.7) < 0.002);
});

test('tardigrado: hitbox 60%, 3 vite, buffer e coyote a 7 frame', () => {
  const player = createPlayer(0, 0);
  assert.equal(player.w, 32 * 0.6);
  assert.equal(player.h, 32 * 0.6);
  assert.equal(player.lives, 3);
  assert.equal(PHYSICS.inputBufferFrames, 7);
  assert.equal(PHYSICS.coyoteFrames, 7);
});

test('bomba: 2 rimbalzi, slime, miccia 2.5s + 0.8s', () => {
  const bomb = createBomb(0, 0, 1, -1);
  assert.equal(bomb.maxBounces, BOMB_RULES.maxBounces);
  assert.equal(bomb.fuseDelay, 2.5);
  assert.equal(bomb.fuseDuration, 0.8);
  assert.equal(bomb.slime, false);
});

test('font pixel completo per alfabeto, numeri e punteggiatura', () => {
  for (const character of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,:-!?)') {
    assert.ok(PIXEL_GLYPHS[character], character);
  }
});

test('localStorage persiste impostazioni e record', () => {
  const values = new Map();
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
  const first = createStorage('test-tardigrado');
  first.update((data) => {
    data.highScore = 1234;
    data.settings.crt = true;
  });
  const second = createStorage('test-tardigrado');
  assert.equal(second.data.highScore, 1234);
  assert.equal(second.data.settings.crt, true);
  delete globalThis.localStorage;
});

test('index.html e autosufficiente e non carica script esterni', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<canvas id="game"/);
  assert.match(html, /<script type="module">/);
  assert.doesNotMatch(html, /<script[^>]+src=/);
  assert.ok(html.length > 100000);
});
