import test from 'node:test';
import assert from 'node:assert/strict';
import { createWorld, updateWorld } from '../game/world.js';
import { getLevelById, LEVELS } from '../game/levels.js';
import { createBomb, createEnemy } from '../game/entities.js';

const audio = { play() {} };
const noInput = { wasPressed: () => false, isDown: () => false };

test('salto con buffer funziona e produce velocità verticale negativa', () => {
  const world = createWorld(getLevelById(1));
  const player = world.player;
  player.onGround = true;
  player.groundPlatform = world.platforms[0];
  player.coyote = 7;
  const jumpInput = { wasPressed: (action) => action === 'jump', isDown: () => false };
  updateWorld(world, jumpInput, audio);
  assert.ok(player.vy < 0 || player.y < 176);
});

test('contatto nemico produce solo knockback e stordimento, nessun danno', () => {
  const world = createWorld(getLevelById(1));
  const player = world.player;
  player.x = 100;
  player.y = 180;
  player.onGround = true;
  player.groundPlatform = world.platforms[0];
  world.enemies = [createEnemy('nematode_t1', player.x + player.w / 2, 200)];
  updateWorld(world, noInput, audio);
  assert.equal(player.lives, 3);
  assert.ok(player.stun > 0 || Math.abs(player.vx) > 0);
});

test('esplosione uccide il nemico senza ferire il giocatore lontano', () => {
  const world = createWorld(getLevelById(1));
  world.player.x = 24;
  world.player.y = 176;
  const enemy = createEnemy('nematode_t1', 300, 200);
  world.enemies = [enemy];
  const bomb = createBomb(300, 180, 0, 0);
  bomb.fuseStarted = true;
  bomb.fuseTimer = 1;
  bomb.ownerGrace = 0;
  world.bombs = [bomb];
  updateWorld(world, noInput, audio);
  assert.equal(enemy.dead, true);
  assert.equal(world.player.lives, 3);
});

test('bomba propria puo ferire il giocatore dopo la grazia iniziale', () => {
  const world = createWorld(getLevelById(1));
  const player = world.player;
  player.x = 100;
  player.y = 180;
  const bomb = createBomb(player.x + player.w / 2, player.y, 0, 0);
  bomb.fuseStarted = true;
  bomb.fuseTimer = 1;
  bomb.ownerGrace = 0;
  world.bombs = [bomb];
  world.enemies = [];
  updateWorld(world, noInput, audio);
  assert.equal(player.lives, 2);
  assert.equal(player.dead, true);
});

test('modalità sopravvivenza usa arena fissa e genera ondate', () => {
  const world = createWorld(getLevelById(1), 'survival');
  assert.equal(world.level.id, 0);
  for (let frame = 0; frame < 100; frame += 1) updateWorld(world, noInput, audio);
  assert.ok(world.survival.spawned > 0);
  assert.ok(world.enemies.length > 0);
});

test('tutti i 100 stage possono soddisfare la propria condizione di vittoria', () => {
  for (const level of LEVELS) {
    const world = createWorld(level);
    for (const enemy of world.enemies) enemy.dead = true;
    world.hiddenCollected = true;
    if (level.winCondition === 'sopravvivenza') world.time = level.targetTime;
    world.player.x = world.level.exit.x;
    world.player.y = world.level.exit.y;
    world.player.powerups.immunity = 999;
    updateWorld(world, noInput, audio);
    assert.equal(world.status, 'won', `stage ${level.id}`);
  }
});

test('i nastri trasportatori muovono le bombe al contatto', () => {
  const world = createWorld(getLevelById(81));
  world.enemies = [];
  const platform = world.platforms.find((candidate) => candidate.conveyor);
  const bomb = createBomb(platform.x + 12, platform.y - 10, 0, 0);
  bomb.maxBounces = 99;
  const initialX = bomb.x;
  world.bombs = [bomb];
  updateWorld(world, noInput, audio);
  assert.ok(bomb.x > initialX);
});

test('le ondate survival avanzano anche con più uccisioni nella stessa esplosione', () => {
  const world = createWorld(getLevelById(1), 'survival');
  world.survival.kills = 6;
  updateWorld(world, noInput, audio);
  assert.equal(world.survival.wave, 2);
});
