import { defineLevel, levelEnemy, levelGround, levelPlatform } from './level-schema.js';

export const LEVELS_B = [
  defineLevel(51, 6, 'Candele spente', [
    levelGround(), levelPlatform(56, 160, 72, 10), levelPlatform(216, 120, 72, 10), levelPlatform(376, 160, 72, 10),
  ], [levelEnemy('protozo_t1', 248, 120), levelEnemy('fungo_t1', 412, 160)], { item: 'bombaPlus', x: 92, y: 144 }, 'Buio e candele telegrafiche', 'eliminazione', null, { secondary: 'Cantina buia', candles: [{ x: 120, y: 190 }, { x: 300, y: 190 }, { x: 470, y: 190 }] }),
  defineLevel(52, 6, 'Bottiglia buia', [
    levelGround(), levelPlatform(40, 184, 64, 10), levelPlatform(184, 144, 72, 10), levelPlatform(344, 184, 64, 10), levelPlatform(464, 128, 64, 10),
  ], [levelEnemy('protozo_t2', 216, 144), levelEnemy('fungo_t2', 496, 128)], { item: 'saltoAlto', x: 72, y: 168 }, 'Ameba grande nel buio', 'eliminazione', null, { secondary: 'Bottiglie come fari', candles: [{ x: 80, y: 190 }, { x: 260, y: 190 }, { x: 440, y: 190 }] }),
  defineLevel(53, 6, 'Cantina profondissima', [
    levelGround(), levelPlatform(96, 152, 64, 10), levelPlatform(248, 184, 72, 10), levelPlatform(400, 136, 72, 10),
  ], [levelEnemy('protozo_t3', 280, 184), levelEnemy('fungo_t3', 432, 136)], { item: 'velocita', x: 128, y: 136 }, 'Ameba divisione nella oscurità', 'eliminazione', null, { secondary: 'Oscurità totale', candles: [{ x: 160, y: 190 }, { x: 360, y: 190 }], airless: [{ x: 200, y: 150, w: 70, h: 50 }] }),
  defineLevel(54, 6, 'Ragno nel buio', [
    levelGround(), levelPlatform(48, 168, 80, 10), levelPlatform(208, 112, 72, 10), levelPlatform(368, 168, 80, 10),
  ], [levelEnemy('nematode_t1', 240, 112), levelEnemy('protozo_t1', 400, 168)], { item: 'immunita', x: 88, y: 152 }, 'Nematode e ameba alle candele', 'eliminazione', null, { secondary: 'Ombre mobili', candles: [{ x: 100, y: 190 }, { x: 280, y: 190 }, { x: 460, y: 190 }] }),
  defineLevel(55, 6, 'Veleno in cantina', [
    levelGround(), levelPlatform(72, 184, 72, 10), levelPlatform(224, 136, 64, 10), levelPlatform(376, 184, 72, 10), levelPlatform(480, 136, 56, 10),
  ], [levelEnemy('nematode_t2', 256, 136), levelEnemy('protozo_t2', 408, 184)], { item: 'rimbalzo', x: 104, y: 168 }, 'Seppellitore velenoso', 'eliminazione', null, { secondary: 'Fumi della cantina', candles: [{ x: 140, y: 190 }, { x: 340, y: 190 }], airless: [{ x: 230, y: 110, w: 60, h: 70 }] }),
  defineLevel(56, 6, 'Ameba subterranea', [
    levelGround(), levelPlatform(32, 144, 64, 10), levelPlatform(176, 184, 72, 10), levelPlatform(328, 136, 72, 10), levelPlatform(464, 184, 64, 10),
  ], [levelEnemy('nematode_t3', 360, 136), levelEnemy('protozo_t3', 208, 184)], { item: 'carota', x: 64, y: 128 }, 'Nematode velenoso subterraneo', 'eliminazione', null, { secondary: 'Terra/mobile', candles: [{ x: 120, y: 190 }, { x: 300, y: 190 }, { x: 480, y: 190 }] }),
  defineLevel(57, 6, 'Candela che trema', [
    levelGround(), levelPlatform(88, 176, 64, 10), levelPlatform(240, 128, 72, 10), levelPlatform(392, 176, 64, 10),
  ], [levelEnemy('fungo_t2', 272, 128), levelEnemy('nematode_t2', 424, 176), levelEnemy('protozo_t1', 120, 176)], { item: 'mela', x: 120, y: 160 }, 'Spore e nematodi alle candele', 'eliminazione', null, { secondary: 'Fiamma tremolante', candles: [{ x: 150, y: 190 }, { x: 350, y: 190 }] }),
  defineLevel(58, 6, 'Soffocamento', [
    levelGround(), levelPlatform(40, 152, 72, 10), levelPlatform(192, 184, 64, 10), levelPlatform(336, 136, 72, 10), levelPlatform(472, 184, 56, 10),
  ], [levelEnemy('fungo_t3', 368, 136), levelEnemy('protozo_t3', 224, 184)], { item: 'scudo', x: 76, y: 136 }, 'Zona senza aria e spore', 'sopravvivenza', 22 * 60, { secondary: 'ARIA RARA', candles: [{ x: 120, y: 190 }, { x: 300, y: 190 }], airless: [{ x: 180, y: 130, w: 100, h: 70 }] }),
  defineLevel(59, 6, 'Protozoi subterranei', [
    levelGround(), levelPlatform(64, 184, 64, 10), levelPlatform(216, 136, 72, 10), levelPlatform(368, 184, 64, 10), levelPlatform(480, 120, 56, 10),
  ], [levelEnemy('protozo_t3', 248, 136), levelEnemy('fungo_t3', 400, 184), levelEnemy('nematode_t3', 508, 120)], { item: 'stella', x: 96, y: 168 }, 'Tre nemici nel sottosuolo', 'eliminazione', null, { secondary: 'Grotte buie', candles: [{ x: 140, y: 190 }, { x: 330, y: 190 }, {x: 500, y: 190}], airless: [{ x: 210, y: 110, w: 70, h: 70 }] }),
  defineLevel(60, 6, 'Cantina finale', [
    levelGround(), levelPlatform(48, 160, 80, 10), levelPlatform(200, 104, 72, 10), levelPlatform(352, 160, 80, 10), levelPlatform(464, 104, 64, 10),
  ], [levelEnemy('protozo_t3', 232, 104), levelEnemy('fungo_t3', 384, 160), levelEnemy('nematode_t2', 496, 104)], { item: 'orologio', x: 80, y: 144 }, "Raccogli l'orologio nella cantina", 'raccolta', null, { secondary: 'Grande cantina buia', candles: [{ x: 120, y: 190 }, { x: 280, y: 190 }, { x: 450, y: 190 }], airless: [{ x: 330, y: 130, w: 70, h: 70 }] }),

  defineLevel(61, 7, 'Trave fragile', [
    levelGround(), levelPlatform(56, 160, 80, 10, { fragile: true }), levelPlatform(216, 120, 72, 10, { fragile: true }), levelPlatform(376, 160, 80, 10, { fragile: true }),
  ], [levelEnemy('ragno_t1', 248, 120), levelEnemy('nematode_t1', 416, 160)], { item: 'bombaDoppia', x: 96, y: 144 }, 'Travi che cedono alle esplosioni', 'eliminazione', null, { secondary: 'Soffitta polverosa' }),
  defineLevel(62, 7, 'Assi che cedono', [
    levelGround(), levelPlatform(40, 184, 64, 10, { fragile: true }), levelPlatform(184, 144, 72, 10, { fragile: true }), levelPlatform(344, 184, 64, 10, { fragile: true }), levelPlatform(464, 128, 64, 10, { fragile: true }),
  ], [levelEnemy('ragno_t2', 216, 144), levelEnemy('nematode_t2', 496, 128)], { item: 'esplosioneMega', x: 72, y: 168 }, 'Assi fragili e ragnatela', 'eliminazione', null, { secondary: 'Chiodi sporgenti' }),
  defineLevel(63, 7, 'Ragno in soffitta', [
    levelPlatform(0, 200, 190, 24, { oneWay: false }), levelPlatform(260, 200, 288, 24, { oneWay: false }), levelPlatform(96, 152, 64, 10, { fragile: true }), levelPlatform(248, 184, 72, 10, { fragile: true }), levelPlatform(400, 136, 72, 10, { fragile: true }),
  ], [levelEnemy('ragno_t3', 432, 136), levelEnemy('nematode_t1', 128, 152)], { item: 'bombaGrezza', x: 280, y: 168 }, 'Vuoto tra le travi', 'eliminazione', null, { secondary: 'Vuoto della soffitta', traps: [{ x: 190, y: 214, w: 70, h: 10, type: 'spikes' }] }),
  defineLevel(64, 7, 'Larva nel fieno', [
    levelGround(), levelPlatform(48, 168, 80, 10, { fragile: true }), levelPlatform(208, 112, 72, 10, { fragile: true }), levelPlatform(368, 168, 80, 10, { fragile: true }),
  ], [levelEnemy('larva_t1', 240, 112), levelEnemy('ragno_t1', 400, 168)], { item: 'micciaLenta', x: 88, y: 152 }, 'Larva e travi fragili', 'eliminazione', null, { secondary: 'Fieno infiammabile' }),
  defineLevel(65, 7, 'Soffitto crollante', [
    levelGround(), levelPlatform(72, 184, 72, 10, { fragile: true }), levelPlatform(224, 136, 64, 10, { fragile: true }), levelPlatform(376, 184, 72, 10, { fragile: true }), levelPlatform(480, 136, 56, 10, { fragile: true }),
  ], [levelEnemy('nematode_t3', 256, 136), levelEnemy('larva_t2', 408, 184)], { item: 'bombaSlime', x: 104, y: 168 }, 'Nematode armato sul solaio', 'eliminazione', null, { secondary: 'Travi marce' }),
  defineLevel(66, 7, 'Ala di larva', [
    levelPlatform(0, 200, 170, 24, { oneWay: false }), levelPlatform(240, 200, 308, 24, { oneWay: false }), levelPlatform(32, 144, 64, 10, { fragile: true }), levelPlatform(176, 184, 72, 10, { fragile: true }), levelPlatform(328, 136, 72, 10, { fragile: true }), levelPlatform(464, 184, 64, 10, { fragile: true }),
  ], [levelEnemy('larva_t3', 360, 136), levelEnemy('ragno_t2', 208, 184)], { item: 'bombaChain', x: 64, y: 128 }, 'Larva alata sopra il vuoto', 'eliminazione', null, { secondary: 'Vuoto e ali', traps: [{ x: 170, y: 214, w: 70, h: 10, type: 'spikes' }] }),
  defineLevel(67, 7, 'Trappola di travi', [
    levelGround(), levelPlatform(88, 176, 64, 10, { fragile: true }), levelPlatform(240, 128, 72, 10, { fragile: true }), levelPlatform(392, 176, 64, 10, { fragile: true }),
  ], [levelEnemy('larva_t2', 272, 128), levelEnemy('ragno_t2', 424, 176), levelEnemy('nematode_t1', 120, 176)], { item: 'bombaRapida', x: 120, y: 160 }, 'Trappola di travi crollanti', 'eliminazione', null, { secondary: 'Trappola a scatto' }),
  defineLevel(68, 7, 'Veleno in soffitta', [
    levelPlatform(0, 200, 180, 24, { oneWay: false }), levelPlatform(250, 200, 298, 24, { oneWay: false }), levelPlatform(40, 152, 72, 10, { fragile: true }), levelPlatform(192, 184, 64, 10, { fragile: true }), levelPlatform(336, 136, 72, 10, { fragile: true }), levelPlatform(472, 184, 56, 10, { fragile: true }),
  ], [levelEnemy('larva_t3', 368, 136), levelEnemy('ragno_t3', 224, 184)], { item: 'saltoAlto', x: 76, y: 136 }, 'Veleno e vuoto della soffitta', 'eliminazione', null, { secondary: 'Aria rara', traps: [{ x: 180, y: 214, w: 70, h: 10, type: 'spikes' }], airless: [{ x: 330, y: 110, w: 70, h: 70 }] }),
  defineLevel(69, 7, 'Soffitta armata', [
    levelGround(), levelPlatform(64, 184, 64, 10, { fragile: true }), levelPlatform(216, 136, 72, 10, { fragile: true }), levelPlatform(368, 184, 64, 10, { fragile: true }), levelPlatform(480, 120, 56, 10, { fragile: true }),
  ], [levelEnemy('ragno_t3', 248, 136), levelEnemy('nematode_t3', 400, 184), levelEnemy('larva_t2', 508, 120)], { item: 'saltoLunga', x: 96, y: 168 }, 'Tre nemici armati in soffitta', 'eliminazione', null, { secondary: 'Travi corazzate' }),
  defineLevel(70, 7, 'Finale soffitta', [
    levelPlatform(0, 200, 160, 24, { oneWay: false }), levelPlatform(230, 200, 318, 24, { oneWay: false }), levelPlatform(48, 160, 80, 10, { fragile: true }), levelPlatform(200, 104, 72, 10, { fragile: true }), levelPlatform(352, 160, 80, 10, { fragile: true }), levelPlatform(464, 104, 64, 10, { fragile: true }),
  ], [levelEnemy('larva_t3', 232, 104), levelEnemy('ragno_t3', 384, 160), levelEnemy('nematode_t3', 496, 104)], { item: 'saltoFeather', x: 80, y: 144 }, 'Raccogli la piuma sul vuoto', 'raccolta', null, { secondary: 'Grande solaio fragile', traps: [{ x: 160, y: 214, w: 70, h: 10, type: 'spikes' }] }),

  defineLevel(71, 8, 'Germoglio esplosivo', [
    levelGround(), levelPlatform(60, 160, 72, 10), levelPlatform(216, 120, 72, 10), levelPlatform(376, 160, 72, 10),
  ], [levelEnemy('acaro_t1', 248, 120), levelEnemy('larva_t1', 412, 160)], { item: 'saltoGomma', x: 92, y: 144 }, 'Piante che crescono dopo le bombe', 'eliminazione', null, { secondary: 'Germoglio commestibile', plantSpots: [{ x: 150, y: 200 }, { x: 330, y: 200 }] }),
  defineLevel(72, 8, 'Piante che crescono', [
    levelGround(), levelPlatform(44, 184, 64, 10), levelPlatform(184, 144, 72, 10), levelPlatform(344, 184, 64, 10), levelPlatform(464, 128, 64, 10),
  ], [levelEnemy('acaro_t2', 216, 144), levelEnemy('larva_t2', 496, 128)], { item: 'velocita', x: 72, y: 168 }, 'Crescita vegetale a catena', 'eliminazione', null, { secondary: 'Vasi esplosivi', plantSpots: [{ x: 120, y: 200 }, { x: 300, y: 200 }, { x: 460, y: 200 }] }),
  defineLevel(73, 8, 'Serra alata', [
    levelGround(), levelPlatform(100, 152, 64, 10), levelPlatform(248, 184, 72, 10), levelPlatform(400, 136, 72, 10),
  ], [levelEnemy('larva_t3', 432, 136), levelEnemy('acaro_t3', 280, 184)], { item: 'immunita', x: 128, y: 136 }, 'Larva alata tra le piante', 'eliminazione', null, { secondary: 'Vasi volatili', plantSpots: [{ x: 180, y: 200 }, { x: 380, y: 200 }] }),
  defineLevel(74, 8, 'Fiore saltatore', [
    levelGround(), levelPlatform(52, 168, 80, 10), levelPlatform(208, 112, 72, 10), levelPlatform(368, 168, 80, 10),
  ], [levelEnemy('collembolo_t1', 240, 112), levelEnemy('acaro_t1', 400, 168)], { item: 'rimbalzo', x: 88, y: 152 }, 'Fiore saltatore e acari', 'eliminazione', null, { secondary: 'Petioli elastici', plantSpots: [{ x: 140, y: 200 }, { x: 340, y: 200 }] }),
  defineLevel(75, 8, 'Veleno verde', [
    levelGround(), levelPlatform(76, 184, 72, 10), levelPlatform(224, 136, 64, 10), levelPlatform(376, 184, 72, 10), levelPlatform(480, 136, 56, 10),
  ], [levelEnemy('collembolo_t3', 256, 136), levelEnemy('larva_t2', 408, 184)], { item: 'carota', x: 104, y: 168 }, 'Collembolo tossico nella serra', 'eliminazione', null, { secondary: 'Foglie velenose', plantSpots: [{ x: 160, y: 200 }, { x: 350, y: 200 }], airless: [{ x: 220, y: 110, w: 60, h: 70 }] }),
  defineLevel(76, 8, 'Acari nella serra', [
    levelGround(), levelPlatform(36, 144, 64, 10), levelPlatform(176, 184, 72, 10), levelPlatform(328, 136, 72, 10), levelPlatform(464, 184, 64, 10),
  ], [levelEnemy('acaro_t3', 360, 136), levelEnemy('collembolo_t2', 208, 184)], { item: 'mela', x: 64, y: 128 }, 'Acaro fantasma tra i vasi', 'eliminazione', null, { secondary: 'Terra fertile', plantSpots: [{ x: 130, y: 200 }, { x: 310, y: 200 }, { x: 470, y: 200 }] }),
  defineLevel(77, 8, 'Crescita a catena', [
    levelGround(), levelPlatform(92, 176, 64, 10), levelPlatform(240, 128, 72, 10), levelPlatform(392, 176, 64, 10),
  ], [levelEnemy('larva_t2', 272, 128), levelEnemy('acaro_t2', 424, 176), levelEnemy('collembolo_t1', 120, 176)], { item: 'scudo', x: 120, y: 160 }, 'Piante che bloccano i rimbalzi', 'eliminazione', null, { secondary: 'Crescita a catena', plantSpots: [{ x: 170, y: 200 }, { x: 330, y: 200 }] }),
  defineLevel(78, 8, 'Larva verde', [
    levelPlatform(0, 200, 180, 24, { oneWay: false }), levelPlatform(250, 200, 298, 24, { oneWay: false }), levelPlatform(40, 152, 72, 10), levelPlatform(192, 184, 64, 10), levelPlatform(336, 136, 72, 10), levelPlatform(472, 184, 56, 10),
  ], [levelEnemy('larva_t3', 368, 136), levelEnemy('acaro_t3', 224, 184)], { item: 'stella', x: 76, y: 136 }, 'Larva verde sopra il vuoto', 'eliminazione', null, { secondary: 'Vuoto della serra', traps: [{ x: 180, y: 214, w: 70, h: 10, type: 'spikes' }], plantSpots: [{ x: 300, y: 200 }] }),
  defineLevel(79, 8, 'Serra tossica', [
    levelGround(), levelPlatform(68, 184, 64, 10), levelPlatform(216, 136, 72, 10), levelPlatform(368, 184, 64, 10), levelPlatform(480, 120, 56, 10),
  ], [levelEnemy('acaro_t3', 248, 136), levelEnemy('larva_t3', 400, 184), levelEnemy('collembolo_t3', 508, 120)], { item: 'orologio', x: 96, y: 168 }, 'Tre nemici tra piante tossiche', 'eliminazione', null, { secondary: 'Spore della serra', plantSpots: [{ x: 150, y: 200 }, { x: 330, y: 200 }, {x: 490, y: 200}], airless: [{ x: 210, y: 110, w: 70, h: 70 }] }),
  defineLevel(80, 8, 'Grande serra', [
    levelGround(), levelPlatform(52, 160, 80, 10), levelPlatform(200, 104, 72, 10), levelPlatform(352, 160, 80, 10), levelPlatform(464, 104, 64, 10),
  ], [levelEnemy('acaro_t3', 232, 104), levelEnemy('larva_t3', 384, 160), levelEnemy('collembolo_t2', 496, 104)], { item: 'farfalla', x: 80, y: 144 }, 'Raccogli la farfalla nella serra', 'raccolta', null, { secondary: 'Grande serra esplosiva', plantSpots: [{ x: 140, y: 200 }, { x: 300, y: 200 }, { x: 460, y: 200 }] }),

  defineLevel(81, 9, 'Nastro partenza', [
    levelGround(), levelPlatform(56, 160, 80, 10, { conveyor: 1.1 }), levelPlatform(216, 120, 72, 10, { conveyor: -1.1 }), levelPlatform(376, 160, 80, 10, { conveyor: 1.1 }),
  ], [levelEnemy('collembolo_t1', 248, 120), levelEnemy('protozo_t1', 416, 160)], { item: 'scudoTotal', x: 96, y: 144 }, 'Nastri che muovono le bombe', 'eliminazione', null, { secondary: 'Nastro meccanico', gears: [{ x: 160, y: 188, r: 18, dir: 1 }, { x: 400, y: 188, r: 18, dir: -1 }] }),
  defineLevel(82, 9, 'Ingranaggio veloce', [
    levelGround(), levelPlatform(40, 184, 64, 10, { conveyor: -1.4 }), levelPlatform(184, 144, 72, 10, { conveyor: 1.4 }), levelPlatform(344, 184, 64, 10, { conveyor: -1.4 }), levelPlatform(464, 128, 64, 10, { conveyor: 1.4 }),
  ], [levelEnemy('collembolo_t2', 216, 144), levelEnemy('protozo_t2', 496, 128)], { item: 'crisalide', x: 72, y: 168 }, 'Ingranaggi rapidi e collemboli', 'eliminazione', null, { secondary: 'Ingranaggi motore', gears: [{ x: 130, y: 188, r: 20, dir: -1 }, { x: 330, y: 188, r: 20, dir: 1 }] }),
  defineLevel(83, 9, 'Collembolo meccanico', [
    levelGround(), levelPlatform(96, 152, 64, 10, { conveyor: 1.2 }), levelPlatform(248, 184, 72, 10, { conveyor: -1.2 }), levelPlatform(400, 136, 72, 10, { conveyor: 1.2 }),
  ], [levelEnemy('collembolo_t3', 280, 184), levelEnemy('ragno_t1', 432, 136)], { item: 'fortezza', x: 128, y: 136 }, 'Collembolo tossico sul nastro', 'eliminazione', null, { secondary: 'Meccanismo a molla', gears: [{ x: 190, y: 188, r: 18, dir: 1 }, { x: 450, y: 188, r: 18, dir: -1 }] }),
  defineLevel(84, 9, 'Ragno meccanico', [
    levelGround(), levelPlatform(48, 168, 80, 10, { conveyor: -1.1 }), levelPlatform(208, 112, 72, 10, { conveyor: 1.1 }), levelPlatform(368, 168, 80, 10, { conveyor: -1.1 }),
  ], [levelEnemy('ragno_t2', 240, 112), levelEnemy('protozo_t1', 400, 168)], { item: 'amuleto', x: 88, y: 152 }, 'Ragno tessitore sul garage', 'eliminazione', null, { secondary: 'Ragnatela mexanica', gears: [{ x: 150, y: 188, r: 18, dir: -1 }, { x: 390, y: 188, r: 18, dir: 1 }] }),
  defineLevel(85, 9, 'Nastro inverso', [
    levelGround(), levelPlatform(72, 184, 72, 10, { conveyor: 1.5 }), levelPlatform(224, 136, 64, 10, { conveyor: -1.5 }), levelPlatform(376, 184, 72, 10, { conveyor: 1.5 }), levelPlatform(480, 136, 56, 10, { conveyor: -1.5 }),
  ], [levelEnemy('protozo_t2', 256, 136), levelEnemy('collembolo_t2', 408, 184)], { item: 'cuore', x: 104, y: 168 }, 'Nastro inverso e ameba', 'eliminazione', null, { secondary: 'Motore inverso', gears: [{ x: 160, y: 188, r: 20, dir: 1 }, { x: 360, y: 188, r: 20, dir: -1 }] }),
  defineLevel(86, 9, 'Veleno meccanico', [
    levelGround(), levelPlatform(32, 144, 64, 10, { conveyor: -1.2 }), levelPlatform(176, 184, 72, 10, { conveyor: 1.2 }), levelPlatform(328, 136, 72, 10, { conveyor: -1.2 }), levelPlatform(464, 184, 64, 10, { conveyor: 1.2 }),
  ], [levelEnemy('collembolo_t3', 208, 184), levelEnemy('ragno_t3', 360, 136)], { item: 'pallina', x: 64, y: 128 }, 'Veleno sugli ingranaggi', 'eliminazione', null, { secondary: 'Olio velenoso', gears: [{ x: 130, y: 188, r: 18, dir: -1 }, { x: 330, y: 188, r: 18, dir: 1 }, {x: 480, y: 188, r: 18, dir: -1}] }),
  defineLevel(87, 9, 'Ameba sul nastro', [
    levelGround(), levelPlatform(88, 176, 64, 10, { conveyor: 1.3 }), levelPlatform(240, 128, 72, 10, { conveyor: -1.3 }), levelPlatform(392, 176, 64, 10, { conveyor: 1.3 }),
  ], [levelEnemy('protozo_t3', 272, 128), levelEnemy('ragno_t2', 424, 176), levelEnemy('collembolo_t1', 120, 176)], { item: 'molla', x: 120, y: 160 }, 'Ameba divisione sul nastro', 'eliminazione', null, { secondary: 'Nastro a catena', gears: [{ x: 180, y: 188, r: 18, dir: 1 }, { x: 400, y: 188, r: 18, dir: -1 }] }),
  defineLevel(88, 9, 'Ingranaggi a catena', [
    levelPlatform(0, 200, 180, 24, { oneWay: false, conveyor: 1 }), levelPlatform(250, 200, 298, 24, { oneWay: false, conveyor: -1 }), levelPlatform(40, 152, 72, 10, { conveyor: -1.2 }), levelPlatform(192, 184, 64, 10, { conveyor: 1.2 }), levelPlatform(336, 136, 72, 10, { conveyor: -1.2 }), levelPlatform(472, 184, 56, 10, { conveyor: 1.2 }),
  ], [levelEnemy('protozo_t3', 368, 136), levelEnemy('ragno_t3', 224, 184)], { item: 'pallone', x: 76, y: 136 }, 'Ingranaggi e vuoto meccanico', 'eliminazione', null, { secondary: 'Vuoto del garage', traps: [{ x: 180, y: 214, w: 70, h: 10, type: 'spikes' }], gears: [{ x: 140, y: 188, r: 20, dir: 1 }, { x: 350, y: 188, r: 20, dir: -1 }] }),
  defineLevel(89, 9, 'Garage tossico', [
    levelGround(), levelPlatform(64, 184, 64, 10, { conveyor: 1.4 }), levelPlatform(216, 136, 72, 10, { conveyor: -1.4 }), levelPlatform(368, 184, 64, 10, { conveyor: 1.4 }), levelPlatform(480, 120, 56, 10, { conveyor: -1.4 }),
  ], [levelEnemy('collembolo_t3', 248, 136), levelEnemy('protozo_t3', 400, 184), levelEnemy('ragno_t3', 508, 120)], { item: 'tennis', x: 96, y: 168 }, 'Tre nemici meccanici tossici', 'eliminazione', null, { secondary: 'Garage velenoso', gears: [{ x: 150, y: 188, r: 18, dir: 1 }, { x: 330, y: 188, r: 18, dir: -1 }, {x: 500, y: 188, r: 18, dir: 1}], airless: [{ x: 210, y: 110, w: 70, h: 70 }] }),
  defineLevel(90, 9, 'Grande garage', [
    levelGround(), levelPlatform(48, 160, 80, 10, { conveyor: -1.2 }), levelPlatform(200, 104, 72, 10, { conveyor: 1.2 }), levelPlatform(352, 160, 80, 10, { conveyor: -1.2 }), levelPlatform(464, 104, 64, 10, { conveyor: 1.2 }),
  ], [levelEnemy('collembolo_t3', 232, 104), levelEnemy('protozo_t2', 384, 160), levelEnemy('ragno_t2', 496, 104)], { item: 'trampolino', x: 80, y: 144 }, 'Raccogli il trampolino meccanico', 'raccolta', null, { secondary: 'Grande nastro meccanico', gears: [{ x: 140, y: 188, r: 20, dir: -1 }, { x: 320, y: 188, r: 20, dir: 1 }, {x: 480, y: 188, r: 20, dir: -1}] }),

  defineLevel(91, 10, 'Interruttore armato', [
    levelGround(), levelPlatform(56, 160, 80, 10, { group: 'A' }), levelPlatform(216, 120, 72, 10, { group: 'A', inactive: true }), levelPlatform(376, 160, 80, 10, { group: 'B' }),
  ], [levelEnemy('nematode_t3', 248, 120), levelEnemy('acaro_t3', 416, 160)], { item: 'gommaBallo', x: 96, y: 144 }, 'Interruttore che attiva le piattaforme', 'eliminazione', null, { secondary: 'Circuito elettrico', switches: [{ x: 150, y: 184, target: 'A' }, { x: 330, y: 184, target: 'B' }] }),
  defineLevel(92, 10, 'Piattaforma commuta', [
    levelGround(), levelPlatform(40, 184, 64, 10, { group: 'A', inactive: true }), levelPlatform(184, 144, 72, 10, { group: 'B' }), levelPlatform(344, 184, 64, 10, { group: 'A' }), levelPlatform(464, 128, 64, 10, { group: 'B', inactive: true }),
  ], [levelEnemy('collembolo_t3', 216, 144), levelEnemy('larva_t3', 496, 128)], { item: 'pallavolo', x: 72, y: 168 }, 'Piattaforme commutate a scacco', 'eliminazione', null, { secondary: 'Interruttori a leva', switches: [{ x: 130, y: 184, target: 'A' }, { x: 320, y: 184, target: 'B' }] }),
  defineLevel(93, 10, 'Fungo commutato', [
    levelGround(), levelPlatform(96, 152, 64, 10, { group: 'A' }), levelPlatform(248, 184, 72, 10, { group: 'B', inactive: true }), levelPlatform(400, 136, 72, 10, { group: 'A' }),
  ], [levelEnemy('fungo_t3', 432, 136), levelEnemy('protozo_t3', 280, 184)], { item: 'bombaelastica', x: 128, y: 136 }, 'Fungo venefico e circuito', 'eliminazione', null, { secondary: 'Spore commutate', switches: [{ x: 170, y: 184, target: 'A' }, { x: 350, y: 184, target: 'B' }] }),
  defineLevel(94, 10, 'Ragno commutato', [
    levelGround(), levelPlatform(48, 168, 80, 10, { group: 'B' }), levelPlatform(208, 112, 72, 10, { group: 'A', inactive: true }), levelPlatform(368, 168, 80, 10, { group: 'B' }),
  ], [levelEnemy('ragno_t3', 240, 112), levelEnemy('nematode_t3', 400, 168)], { item: 'cipolla', x: 88, y: 152 }, 'Ragno armato e interruttore', 'eliminazione', null, { secondary: 'Ragnatela commutata', switches: [{ x: 150, y: 184, target: 'A' }, { x: 330, y: 184, target: 'B' }] }),
  defineLevel(95, 10, 'Ameba commutata', [
    levelGround(), levelPlatform(72, 184, 72, 10, { group: 'A', inactive: true }), levelPlatform(224, 136, 64, 10, { group: 'B' }), levelPlatform(376, 184, 72, 10, { group: 'A' }), levelPlatform(480, 136, 56, 10, { group: 'B', inactive: true }),
  ], [levelEnemy('protozo_t3', 256, 136), levelEnemy('acaro_t3', 408, 184)], { item: 'carota', x: 104, y: 168 }, 'Ameba divisione e piattaforma mobile', 'eliminazione', null, { secondary: "Circuito dell'ameba", switches: [{ x: 160, y: 184, target: 'A' }, { x: 350, y: 184, target: 'B' }] }),
  defineLevel(96, 10, 'Larva commutata', [
    levelGround(), levelPlatform(32, 144, 64, 10, { group: 'B' }), levelPlatform(176, 184, 72, 10, { group: 'A' }), levelPlatform(328, 136, 72, 10, { group: 'B', inactive: true }), levelPlatform(464, 184, 64, 10, { group: 'A' }),
  ], [levelEnemy('larva_t3', 360, 136), levelEnemy('collembolo_t3', 208, 184)], { item: 'mela', x: 64, y: 128 }, 'Larva alata e interruttori', 'eliminazione', null, { secondary: 'Ali commutate', switches: [{ x: 130, y: 184, target: 'A' }, { x: 300, y: 184, target: 'B' }] }),
  defineLevel(97, 10, 'Fortezza commutata', [
    levelGround(), levelPlatform(88, 176, 64, 10, { group: 'A' }), levelPlatform(240, 128, 72, 10, { group: 'B', inactive: true }), levelPlatform(392, 176, 64, 10, { group: 'A' }),
  ], [levelEnemy('fungo_t3', 272, 128), levelEnemy('ragno_t3', 424, 176), levelEnemy('nematode_t2', 120, 176)], { item: 'scudo', x: 120, y: 160 }, 'Fortezza di interruttori', 'eliminazione', null, { secondary: 'Bastioni elettrici', switches: [{ x: 170, y: 184, target: 'A' }, { x: 350, y: 184, target: 'B' }] }),
  defineLevel(98, 10, 'Notte commutata', [
    levelPlatform(0, 200, 180, 24, { oneWay: false }), levelPlatform(250, 200, 298, 24, { oneWay: false }), levelPlatform(40, 152, 72, 10, { group: 'A' }), levelPlatform(192, 184, 64, 10, { group: 'B', inactive: true }), levelPlatform(336, 136, 72, 10, { group: 'A' }), levelPlatform(472, 184, 56, 10, { group: 'B' }),
  ], [levelEnemy('larva_t3', 368, 136), levelEnemy('protozo_t3', 224, 184)], { item: 'stella', x: 76, y: 136 }, 'Notte commutata sul vuoto', 'eliminazione', null, { secondary: 'Vuoto elettrico', traps: [{ x: 180, y: 214, w: 70, h: 10, type: 'spikes' }], switches: [{ x: 130, y: 184, target: 'A' }, { x: 300, y: 184, target: 'B' }] }),
  defineLevel(99, 10, 'Sala giochi tossica', [
    levelGround(), levelPlatform(64, 184, 64, 10, { group: 'A', inactive: true }), levelPlatform(216, 136, 72, 10, { group: 'B' }), levelPlatform(368, 184, 64, 10, { group: 'A' }), levelPlatform(480, 120, 56, 10, { group: 'B', inactive: true }),
  ], [levelEnemy('acaro_t3', 248, 136), levelEnemy('fungo_t3', 400, 184), levelEnemy('collembolo_t3', 508, 120)], { item: 'orologio', x: 96, y: 168 }, 'Tre nemici e sala tossica', 'eliminazione', null, { secondary: 'Giochi venefici', switches: [{ x: 150, y: 184, target: 'A' }, { x: 330, y: 184, target: 'B' }], airless: [{ x: 210, y: 110, w: 70, h: 70 }] }),
  defineLevel(100, 10, 'Attico definitivo', [
    levelPlatform(0, 200, 160, 24, { oneWay: false }), levelPlatform(230, 200, 318, 24, { oneWay: false }), levelPlatform(48, 160, 80, 10, { group: 'A' }), levelPlatform(200, 104, 72, 10, { group: 'B', inactive: true }), levelPlatform(352, 160, 80, 10, { group: 'A' }), levelPlatform(464, 104, 64, 10, { group: 'B' }),
  ], [levelEnemy('protozo_t3', 232, 104), levelEnemy('nematode_t3', 384, 160), levelEnemy('fungo_t3', 496, 104)], { item: 'diamante', x: 80, y: 144 }, 'Raccogli il diamante finale', 'raccolta', null, { secondary: 'Attico definitivo', traps: [{ x: 160, y: 214, w: 70, h: 10, type: 'spikes' }], switches: [{ x: 110, y: 184, target: 'A' }, { x: 290, y: 184, target: 'B' }], airless: [{ x: 340, y: 120, w: 70, h: 80 }] }),
];

export const SURVIVAL_ARENA = defineLevel(0, 1, 'Arena sopravvivenza', [
  levelGround(), levelPlatform(56, 160, 80, 10), levelPlatform(216, 120, 72, 10), levelPlatform(376, 160, 80, 10),
], [], null, 'Ondate infinite in un arena fissa', 'sopravvivenza', null, { secondary: 'Modalita sopravvivenza e catena' });
