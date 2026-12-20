import { BOMB_RULES, PHYSICS } from './config.js';
import { getEnemyType } from './enemies.js';
import { getItemById } from './items.js';

export function createPlayer(x, y) {
  const hitbox = 32 * 0.6;
  return {
    x, y, w: hitbox, h: hitbox, spriteSize: 32,
    vx: 0, vy: 0, facing: 1,
    onGround: false, coyote: 0, jumpBuffer: 0, bombBuffer: 0,
    dropTimer: 0, diveUsed: false,
    lives: PHYSICS.startingLives,
    invulnerable: 0, stun: 0, throwCooldown: 0,
    poison: 0, suffocation: 0,
    dead: false, respawnTimer: 0, deathCause: null,
    powerups: {}, afterimages: [],
    lastSafe: { x, y },
  };
}

export function createEnemy(typeId, centerX, feetY, options = {}) {
  const type = getEnemyType(typeId);
  if (!type) throw new Error(`Tipo nemico sconosciuto: ${typeId}`);
  const w = type.flying ? 26 : 24;
  const h = type.flying ? 24 : 24;
  return {
    type: typeId,
    x: centerX - w / 2,
    y: feetY - h,
    w, h,
    vx: 0, vy: 0, dir: options.dir || -1,
    hp: type.hp, maxHp: type.hp, armor: type.armor,
    onGround: false, timer: 30 + (Math.abs(Math.floor(centerX)) % 60),
    state: 'active', buried: false, phased: false, phaseTimer: 90,
    hidden: false, dead: false, noSplit: Boolean(options.noSplit),
    drop: type.drop, points: type.points,
  };
}

export function createBomb(x, y, vx, vy, options = {}) {
  return {
    x, y, w: 10, h: 10, vx, vy,
    age: 0, bounces: 0,
    maxBounces: options.maxBounces ?? BOMB_RULES.maxBounces,
    slime: false, stuckTo: null,
    fuseDelay: options.fuseDelay ?? BOMB_RULES.fuseDelaySeconds,
    fuseDuration: BOMB_RULES.fuseSeconds,
    fuseStarted: false, fuseTimer: 0,
    slimeBoost: options.slimeBoost ?? 0.25,
    chain: Boolean(options.chain),
    ownerGrace: 1,
    exploded: false,
  };
}

export function createItemEntity(itemId, x, y, options = {}) {
  const item = getItemById(itemId);
  if (!item) throw new Error(`Item sconosciuto: ${itemId}`);
  return {
    itemId, x: x - 6, y: y - 6, w: 12, h: 12,
    vx: options.vx || 0, vy: options.vy || 0,
    hidden: Boolean(options.hidden), collected: false,
    life: options.hidden ? Infinity : 600,
    bob: Math.abs(Math.floor(x + y)) % 20,
  };
}

export function createProjectile(x, y, vx, vy, kind, options = {}) {
  return {
    x, y, w: kind === 'web' ? 10 : 8, h: kind === 'web' ? 10 : 8,
    vx, vy, kind,
    gravity: kind === 'spore' ? 0.12 : 0,
    life: options.life || 240,
    poison: kind === 'spore' || kind === 'poison',
    dead: false,
  };
}

export function createParticle(x, y, vx, vy, color, life = 30, size = 2, gravity = 0.08) {
  return { x, y, vx, vy, color, life, maxLife: life, size, gravity };
}

export function createExplosion(x, y, radius) {
  return { x, y, radius, life: 18, maxLife: 18, kills: 0 };
}

export function createPoisonCloud(x, y, radius = 14, life = 180) {
  return { x, y, radius, life, maxLife: life };
}

export function createAfterimage(player) {
  return { x: player.x, y: player.y, facing: player.facing, life: 20, maxLife: 20 };
}
