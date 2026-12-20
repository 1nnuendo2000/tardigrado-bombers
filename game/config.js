// Costanti di gioco, fisica e regole delle 10 macro-aree.
export const VIEW_WIDTH = 384;
export const VIEW_HEIGHT = 224;
export const LEVEL_WIDTH = 548;
export const LEVEL_HEIGHT = 224;
export const FIXED_FPS = 60;
export const VISIBLE_LEVEL_RATIO = VIEW_WIDTH / LEVEL_WIDTH;

export const PHYSICS = {
  gravity: 0.34,
  maxFallSpeed: 7,
  playerSpeed: 2.05,
  playerAcceleration: 0.32,
  playerAirAcceleration: 0.18,
  playerFriction: 0.24,
  slipperyFriction: 0.025,
  slipperyAcceleration: 0.075,
  jumpVelocity: -6.4,
  diveVelocity: 5.8,
  coyoteFrames: 7,
  inputBufferFrames: 7,
  contactStunFrames: 30,
  respawnInvulnerability: 60,
  startingLives: 3,
};

export const BOMB_RULES = {
  maxActive: 3,
  maxBounces: 2,
  bounceBoost: 2,
  gravity: 0.28,
  throwSpeedX: 2.65,
  throwSpeedY: -3.45,
  bounceDamping: 0.56,
  fuseDelaySeconds: 2.5,
  fuseSeconds: 0.8,
  explosionRadius: 30,
  throwCooldownFrames: 12,
};

export const SCORING = {
  chainWindowFrames: 120,
  maxMultiplier: 8,
  enemyBasePoints: 100,
};

export const AREA_THEMES = [
  {
    id: 1, name: 'Cucina', rule: 'Pentole e superfici metalliche riflettono le bombe.',
    sky: '#fff0c2', platform: '#d88b47', accent: '#ef5b5b', dark: false,
  },
  {
    id: 2, name: 'Bagno', rule: 'Pavimento scivoloso: meno attrito per bombe e personaggi.',
    sky: '#c9f2ff', platform: '#70c7e8', accent: '#ffffff', dark: false,
  },
  {
    id: 3, name: 'Biblioteca', rule: 'Scaffali distruttibili crollano creando nuove linee di tiro.',
    sky: '#ead7b7', platform: '#9b6244', accent: '#f2c14e', dark: false,
  },
  {
    id: 4, name: 'Soggiorno', rule: 'Mobili che deviano o assorbono i rimbalzi.',
    sky: '#f6d7e8', platform: '#b87ba6', accent: '#ffe08a', dark: false,
  },
  {
    id: 5, name: 'Camera da letto', rule: 'Cuscini attutiscono le esplosioni; coperte nascondono i nemici.',
    sky: '#dcd6ff', platform: '#8f86d8', accent: '#ffb3c7', dark: false,
  },
  {
    id: 6, name: 'Cantina', rule: 'Visibilità ridotta; le candele sono telegrafi luminosi.',
    sky: '#17182b', platform: '#51445f', accent: '#ffc857', dark: true,
  },
  {
    id: 7, name: 'Soffitta', rule: "Assi fragili cedono dopo un'esplosione.",
    sky: '#c9b18c', platform: '#806445', accent: '#e0c097', dark: false,
  },
  {
    id: 8, name: 'Serra', rule: 'Le piante crescono dopo le esplosioni e creano ostacoli.',
    sky: '#d8f3d0', platform: '#5d9c59', accent: '#f4a6c0', dark: false,
  },
  {
    id: 9, name: 'Garage', rule: 'Nastri trasportatori e ingranaggi muovono bombe e nemici.',
    sky: '#c7ccd4', platform: '#59616d', accent: '#ffbf47', dark: false,
  },
  {
    id: 10, name: 'Sala giochi / Attico', rule: 'Interruttori modificano piattaforme e bersagli.',
    sky: '#292344', platform: '#55477a', accent: '#66e0d4', dark: true,
  },
];

export const POWERUP_TIME = {
  bombCapacity: 10 * 60,
  bombCapacityShort: 8 * 60,
  radius: 8 * 60,
  damage: 8 * 60,
  fuse: 10 * 60,
  slime: 10 * 60,
  chain: 8 * 60,
  cooldown: 10 * 60,
  jump: 10 * 60,
  speed: 7 * 60,
  immunity: 3 * 60,
  bounce: 10 * 60,
  shield: 8 * 60,
  multiplier: 8 * 60,
  mixed: 5 * 60,
};
