// 7 specie x 3 tier: comportamento, attacco, corazza e drop.
export const ENEMY_SPECIES = [
  { id: 'nematodi', name: 'Nematodi', behavior: 'Strisciano, si seppelliscono o sparano fango velenoso.' },
  { id: 'acari', name: 'Acari', behavior: 'Saltano, corrono e cambiano visibilità a intermittenza.' },
  { id: 'ragni', name: 'Ragni', behavior: 'Scendono dai fili, colpiscono a distanza o lanciano ragnatele.' },
  { id: 'collemboli', name: 'Collemboli', behavior: 'Saltano in alto, con varianti più rapide e tossiche.' },
  { id: 'larve', name: 'Larve di insetti', behavior: 'Strisciano, si corazzano o volano sparando acido.' },
  { id: 'protozoi', name: 'Protozoi (amebe)', behavior: 'Si muovono verso il giocatore; la T3 si divide e rilascia veleno.' },
  { id: 'funghi', name: 'Funghi predatori', behavior: 'Restano fermi, sparano spore e alla T3 rilasciano spore venefiche.' },
];

const defineEnemy = (id, species, tier, name, hp, speed, behavior, attack, color, accent, drop, extra = {}) => ({
  id,
  species,
  tier,
  name,
  hp,
  speed,
  behavior,
  attack,
  color,
  accent,
  drop,
  armor: 0,
  phased: false,
  flying: false,
  stationary: false,
  splitOnDeath: false,
  poisonOnDeath: false,
  points: 100 * tier,
  ...extra,
});

export const ENEMY_TYPES = [
  defineEnemy('nematode_t1', 'nematodi', 1, 'Nematode comune', 1, 0.45, 'patrol', 'none', '#d9a066', '#7c4a21', 'cipolla'),
  defineEnemy('nematode_t2', 'nematodi', 2, 'Nematode seppellitore', 2, 0.55, 'burrow', 'none', '#c98b4b', '#5f3517', 'carota', { armor: 0 }),
  defineEnemy('nematode_t3', 'nematodi', 3, 'Nematode velenoso', 3, 0.7, 'patrol', 'poisonSpit', '#a16207', '#422006', 'mela', { armor: 1 }),

  defineEnemy('acaro_t1', 'acari', 1, 'Acaro saltatore', 1, 0.7, 'hop', 'none', '#f59e0b', '#7c2d12', 'bombaPlus'),
  defineEnemy('acaro_t2', 'acari', 2, 'Acaro veloce', 2, 1.0, 'fastHop', 'none', '#ea580c', '#431407', 'esplosioneMega'),
  defineEnemy('acaro_t3', 'acari', 3, 'Acaro fantasma', 2, 1.1, 'phaseHop', 'none', '#c2410c', '#ffedd5', 'immunita', { phased: true }),

  defineEnemy('ragno_t1', 'ragni', 1, 'Ragno errante', 1, 0.5, 'spiderDrop', 'none', '#57534e', '#d6d3d1', 'saltoAlto'),
  defineEnemy('ragno_t2', 'ragni', 2, 'Ragno tessitore', 2, 0.55, 'webShot', 'web', '#44403c', '#f5f5f4', 'velocita'),
  defineEnemy('ragno_t3', 'ragni', 3, 'Ragno armato', 4, 0.8, 'webVolley', 'webVolley', '#292524', '#fafaf9', 'rimbalzo', { armor: 2 }),

  defineEnemy('collembolo_t1', 'collemboli', 1, 'Collembolo', 1, 0.6, 'hop', 'none', '#84cc16', '#3f6212', 'saltoFeather'),
  defineEnemy('collembolo_t2', 'collemboli', 2, 'Collembolo molleggiante', 2, 0.8, 'powerHop', 'none', '#65a30d', '#1a2e05', 'saltoGomma'),
  defineEnemy('collembolo_t3', 'collemboli', 3, 'Collembolo tossico', 3, 0.9, 'toxicHop', 'poisonTrail', '#4d7c0f', '#bef264', 'immunita', { armor: 1, poisonOnDeath: true }),

  defineEnemy('larva_t1', 'larve', 1, 'Larva comune', 1, 0.35, 'crawl', 'none', '#fbbf24', '#92400e', 'carota'),
  defineEnemy('larva_t2', 'larve', 2, 'Larva corazzata', 3, 0.5, 'armoredCrawl', 'none', '#d97706', '#451a03', 'bombaGrezza', { armor: 1 }),
  defineEnemy('larva_t3', 'larve', 3, 'Larva alata', 2, 0.75, 'flyShot', 'acid', '#f59e0b', '#fff7ed', 'velocita', { flying: true }),

  defineEnemy('protozo_t1', 'protozoi', 1, 'Ameba', 1, 0.3, 'ooze', 'none', '#38bdf8', '#0c4a6e', 'bolla'),
  defineEnemy('protozo_t2', 'protozoi', 2, 'Ameba grande', 2, 0.45, 'bigOoze', 'none', '#0284c7', '#e0f2fe', 'guscio'),
  defineEnemy('protozo_t3', 'protozoi', 3, 'Ameba divisione', 2, 0.5, 'splitPoison', 'poisonCloud', '#7c3aed', '#f3e8ff', 'crisalide', { splitOnDeath: true, poisonOnDeath: true }),

  defineEnemy('fungo_t1', 'funghi', 1, 'Fungo predatore', 2, 0, 'ambush', 'none', '#e11d48', '#ffe4e6', 'farfalla', { stationary: true }),
  defineEnemy('fungo_t2', 'funghi', 2, 'Fungo sparaspore', 2, 0, 'sporeShot', 'spore', '#be123c', '#fff1f2', 'scudoTotal', { stationary: true }),
  defineEnemy('fungo_t3', 'funghi', 3, 'Fungo venefico', 4, 0, 'venomSpores', 'sporeVolley', '#9f1239', '#fecdd3', 'fortezza', { stationary: true, armor: 2, poisonOnDeath: true }),
];

export const getEnemyType = (id) => ENEMY_TYPES.find((enemy) => enemy.id === id);

export const getEnemyTypesBySpecies = (species) => ENEMY_TYPES.filter((enemy) => enemy.species === species);

export const getSurvivalEnemyOrder = () => ENEMY_TYPES.map((enemy) => enemy.id);
