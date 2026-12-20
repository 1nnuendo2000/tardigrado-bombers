// Schema dei stage disegnati a mano; nessun generatore procedurale.
import { LEVEL_WIDTH } from './config.js';

export const levelPlatform = (x, y, w, h, options = {}) => ({
  x, y, w, h, oneWay: true, ...options,
});

export const levelGround = (options = {}) => levelPlatform(0, 200, LEVEL_WIDTH, 24, {
  oneWay: false, ...options,
});

export const levelEnemy = (type, x, feetY) => ({ type, x, feetY });

export const defineLevel = (id, area, name, platforms, enemies, hidden, gimmickDominante, winCondition = 'eliminazione', targetTime = null, extras = {}) => ({
  id,
  area,
  name,
  width: LEVEL_WIDTH,
  height: 224,
  platforms,
  enemies,
  hidden,
  gimmickDominante,
  winCondition,
  targetTime,
  spawn: { x: 24, y: 176 },
  exit: { x: 516, y: 176, w: 20, h: 24 },
  traps: [],
  airless: [],
  candles: [],
  blankets: [],
  plantSpots: [],
  gears: [],
  switches: [],
  ...extras,
});

export const getLevelLayoutKey = (level) => JSON.stringify(level.platforms.map((platform) => [
  platform.x, platform.y, platform.w, platform.h, platform.metal, platform.slippery,
  platform.breakable, platform.bouncy, platform.absorb, platform.pillow, platform.fragile,
  platform.conveyor, platform.group, platform.inactive,
]));
