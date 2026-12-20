import { defineLevel, levelEnemy, levelGround, levelPlatform } from './level-schema.js';

export const LEVELS_A = [
  defineLevel(1, 1, 'Pentola rimbalzante', [
    levelGround(), levelPlatform(48, 160, 72, 10, { metal: true }), levelPlatform(196, 120, 64, 10, { metal: true }), levelPlatform(356, 160, 80, 10, { metal: true }),
  ], [levelEnemy('nematode_t1', 140, 200), levelEnemy('acaro_t1', 238, 120)], { item: 'cipolla', x: 84, y: 144 }, 'Metallo e rimbalzi a zigzag', 'eliminazione', null, { secondary: 'Pentole metalliche' }),
  defineLevel(2, 1, 'Cucchiaio volatile', [
    levelGround(), levelPlatform(72, 152, 56, 10, { metal: true }), levelPlatform(224, 184, 72, 10, { metal: true }), levelPlatform(392, 128, 64, 10, { metal: true }),
  ], [levelEnemy('nematode_t1', 110, 152), levelEnemy('acaro_t2', 260, 184)], { item: 'carota', x: 424, y: 112 }, 'Cucchiai metallici e salti alti', 'eliminazione', null, { secondary: 'Superfici riflettenti' }),
  defineLevel(3, 1, 'Forno a velo', [
    levelGround(), levelPlatform(32, 176, 88, 10, { metal: true }), levelPlatform(176, 136, 72, 10, { metal: true }), levelPlatform(344, 96, 72, 10, { metal: true }), levelPlatform(452, 160, 64, 10, { metal: true }),
  ], [levelEnemy('nematode_t2', 210, 136), levelEnemy('acaro_t1', 380, 96)], { item: 'mela', x: 380, y: 80 }, 'Forno metallico e seppellitore', 'eliminazione', null, { secondary: 'Riflessi del forno' }),
  defineLevel(4, 1, 'Frullatore furioso', [
    levelGround(), levelPlatform(96, 160, 64, 10, { metal: true }), levelPlatform(248, 112, 64, 10, { metal: true }), levelPlatform(400, 160, 72, 10, { metal: true }),
  ], [levelEnemy('nematode_t3', 280, 112), levelEnemy('acaro_t1', 128, 160)], { item: 'diamante', x: 280, y: 96 }, 'Diamante nascosto tra i rimbalzi', 'eliminazione', null, { secondary: 'Lamette metalliche' }),
  defineLevel(5, 1, 'Piatto volante', [
    levelGround(), levelPlatform(56, 184, 80, 10, { metal: true }), levelPlatform(208, 144, 64, 10, { metal: true }), levelPlatform(360, 104, 80, 10, { metal: true }),
  ], [levelEnemy('acaro_t2', 240, 144), levelEnemy('nematode_t2', 392, 104)], { item: 'scudo', x: 96, y: 168 }, 'Raccogli lo scudo sul piatto', 'raccolta', null, { secondary: 'Piatti riflettenti' }),
  defineLevel(6, 1, 'Dispensa dei rimbalzi', [
    levelGround(), levelPlatform(40, 144, 64, 10, { metal: true }), levelPlatform(184, 184, 72, 10, { metal: true }), levelPlatform(336, 136, 64, 10, { metal: true }), levelPlatform(464, 184, 56, 10, { metal: true }),
  ], [levelEnemy('acaro_t3', 216, 184), levelEnemy('nematode_t1', 368, 136)], { item: 'stella', x: 72, y: 128 }, 'Acaro fantasma e stella nascosti', 'eliminazione', null, { secondary: 'Barattoli metallici' }),
  defineLevel(7, 1, 'Frigo freddo', [
    levelGround(), levelPlatform(88, 168, 72, 10, { metal: true }), levelPlatform(240, 120, 72, 10, { metal: true }), levelPlatform(392, 168, 72, 10, { metal: true }),
  ], [levelEnemy('nematode_t2', 272, 120), levelEnemy('acaro_t3', 424, 168)], { item: 'farfalla', x: 124, y: 152 }, 'Sopravvivi alle bombe fredde', 'sopravvivenza', 18 * 60, { secondary: 'Griglia metallica' }),
  defineLevel(8, 1, 'Fornello esplosivo', [
    levelGround(), levelPlatform(32, 152, 72, 10, { metal: true }), levelPlatform(184, 184, 64, 10, { metal: true }), levelPlatform(320, 136, 72, 10, { metal: true }), levelPlatform(456, 184, 64, 10, { metal: true }),
  ], [levelEnemy('nematode_t3', 352, 136), levelEnemy('acaro_t2', 216, 184)], { item: 'orologio', x: 68, y: 136 }, 'Fornello e nemesi velenosa', 'eliminazione', null, { secondary: 'Brumi metallici' }),
  defineLevel(9, 1, 'Insalata mista', [
    levelGround(), levelPlatform(72, 176, 64, 10, { metal: true }), levelPlatform(216, 128, 72, 10, { metal: true }), levelPlatform(368, 176, 64, 10, { metal: true }), levelPlatform(472, 120, 56, 10, { metal: true }),
  ], [levelEnemy('nematode_t1', 248, 128), levelEnemy('acaro_t3', 400, 176), levelEnemy('nematode_t2', 500, 120)], { item: 'bombaPlus', x: 104, y: 160 }, 'Tre nemici e tre rimbalzi', 'eliminazione', null, { secondary: 'Ciotole metalliche' }),
  defineLevel(10, 1, 'Banchetto della cucina', [
    levelGround(), levelPlatform(48, 160, 80, 10, { metal: true }), levelPlatform(200, 104, 72, 10, { metal: true }), levelPlatform(352, 160, 80, 10, { metal: true }), levelPlatform(464, 104, 64, 10, { metal: true }),
  ], [levelEnemy('nematode_t3', 232, 104), levelEnemy('acaro_t3', 384, 160), levelEnemy('nematode_t2', 496, 104)], { item: 'bombaDoppia', x: 80, y: 144 }, 'Raccogli la doppia bomba', 'raccolta', null, { secondary: 'Banchetto metallico' }),

  defineLevel(11, 2, 'Doccia scivolosa', [
    levelGround({ slippery: true }), levelPlatform(64, 160, 72, 10, { slippery: true }), levelPlatform(224, 120, 64, 10, { slippery: true }), levelPlatform(384, 160, 72, 10, { slippery: true }),
  ], [levelEnemy('acaro_t1', 104, 160), levelEnemy('collembolo_t1', 256, 120)], { item: 'esplosioneMega', x: 420, y: 144 }, 'Pavimento scivoloso e salti', 'eliminazione', null, { secondary: 'Piastrelle bagnate' }),
  defineLevel(12, 2, 'Sapone volante', [
    levelGround({ slippery: true }), levelPlatform(40, 184, 64, 10, { slippery: true }), levelPlatform(184, 144, 72, 10, { slippery: true }), levelPlatform(344, 184, 64, 10, { slippery: true }), levelPlatform(464, 128, 64, 10, { slippery: true }),
  ], [levelEnemy('collembolo_t2', 216, 144), levelEnemy('acaro_t2', 496, 128)], { item: 'bombaGrezza', x: 72, y: 168 }, 'Sapone e collembolo molleggiante', 'eliminazione', null, { secondary: 'Sapone scivoloso' }),
  defineLevel(13, 2, 'Specchio rotto', [
    levelGround({ slippery: true }), levelPlatform(96, 152, 64, 10, { slippery: true }), levelPlatform(248, 184, 72, 10, { slippery: true }), levelPlatform(400, 136, 72, 10, { slippery: true }),
  ], [levelEnemy('collembolo_t3', 280, 184), levelEnemy('acaro_t1', 128, 152)], { item: 'micciaLenta', x: 432, y: 120 }, 'Collembolo tossico sulla piastrella', 'eliminazione', null, { secondary: 'Riflessi dello specchio' }),
  defineLevel(14, 2, 'Vasca da bagno', [
    levelGround({ slippery: true }), levelPlatform(48, 168, 80, 10, { slippery: true }), levelPlatform(208, 112, 72, 10, { slippery: true }), levelPlatform(368, 168, 80, 10, { slippery: true }),
  ], [levelEnemy('acaro_t2', 240, 112), levelEnemy('collembolo_t2', 400, 168)], { item: 'bombaSlime', x: 88, y: 152 }, 'Sopravvivi allo scivolio', 'sopravvivenza', 20 * 60, { secondary: 'Acqua della vasca' }),
  defineLevel(15, 2, 'Asciugamano scivoloso', [
    levelGround({ slippery: true }), levelPlatform(72, 184, 72, 10, { slippery: true }), levelPlatform(224, 136, 64, 10, { slippery: true }), levelPlatform(376, 184, 72, 10, { slippery: true }), levelPlatform(480, 136, 56, 10, { slippery: true }),
  ], [levelEnemy('collembolo_t1', 256, 136), levelEnemy('acaro_t3', 512, 136)], { item: 'bombaChain', x: 408, y: 168 }, 'Raccogli la bomba a catena', 'raccolta', null, { secondary: 'Tessuto bagnato' }),
  defineLevel(16, 2, 'Schiuma furiosa', [
    levelGround({ slippery: true }), levelPlatform(32, 144, 64, 10, { slippery: true }), levelPlatform(176, 184, 72, 10, { slippery: true }), levelPlatform(328, 136, 72, 10, { slippery: true }), levelPlatform(464, 184, 64, 10, { slippery: true }),
  ], [levelEnemy('ragno_t1', 208, 184), levelEnemy('collembolo_t3', 360, 136)], { item: 'bombaRapida', x: 64, y: 128 }, 'Ragno e schiuma tossica', 'eliminazione', null, { secondary: 'Schiuma scivolosa' }),
  defineLevel(17, 2, 'Bidè rimbalzante', [
    levelGround({ slippery: true }), levelPlatform(88, 176, 64, 10, { slippery: true }), levelPlatform(240, 128, 72, 10, { slippery: true }), levelPlatform(392, 176, 64, 10, { slippery: true }),
  ], [levelEnemy('ragno_t2', 272, 128), levelEnemy('collembolo_t2', 424, 176)], { item: 'saltoAlto', x: 120, y: 160 }, 'Ragno tessitore sullo scivolo', 'eliminazione', null, { secondary: 'Ceramica scivolosa' }),
  defineLevel(18, 2, 'Piastrella scivolosa', [
    levelGround({ slippery: true }), levelPlatform(40, 152, 72, 10, { slippery: true }), levelPlatform(192, 184, 64, 10, { slippery: true }), levelPlatform(336, 136, 72, 10, { slippery: true }), levelPlatform(472, 184, 56, 10, { slippery: true }),
  ], [levelEnemy('ragno_t3', 368, 136), levelEnemy('collembolo_t3', 224, 184)], { item: 'saltoLunga', x: 76, y: 136 }, 'Ragno armato e collembolo tossico', 'eliminazione', null, { secondary: 'Piastrelle bagnate' }),
  defineLevel(19, 2, 'Doccia a pioggia', [
    levelGround({ slippery: true }), levelPlatform(64, 184, 64, 10, { slippery: true }), levelPlatform(216, 136, 72, 10, { slippery: true }), levelPlatform(368, 184, 64, 10, { slippery: true }), levelPlatform(480, 120, 56, 10, { slippery: true }),
  ], [levelEnemy('acaro_t3', 248, 136), levelEnemy('collembolo_t2', 400, 184), levelEnemy('ragno_t1', 508, 120)], { item: 'saltoFeather', x: 96, y: 168 }, 'Tre nemici sotto la doccia', 'eliminazione', null, { secondary: 'Gocce scivolose' }),
  defineLevel(20, 2, 'Grande bagno', [
    levelGround({ slippery: true }), levelPlatform(48, 160, 80, 10, { slippery: true }), levelPlatform(200, 104, 72, 10, { slippery: true }), levelPlatform(352, 160, 80, 10, { slippery: true }), levelPlatform(464, 104, 64, 10, { slippery: true }),
  ], [levelEnemy('ragno_t3', 232, 104), levelEnemy('collembolo_t3', 384, 160), levelEnemy('ragno_t2', 496, 104)], { item: 'saltoGomma', x: 80, y: 144 }, 'Raccogli la gomma del bagno', 'raccolta', null, { secondary: 'Grande pavimento scivoloso' }),

  defineLevel(21, 3, 'Scaffale crollante', [
    levelGround(), levelPlatform(56, 160, 80, 12, { breakable: true, hp: 2 }), levelPlatform(216, 120, 72, 12, { breakable: true, hp: 2 }), levelPlatform(376, 160, 80, 12, { breakable: true, hp: 2 }),
  ], [levelEnemy('larva_t1', 248, 120), levelEnemy('ragno_t1', 416, 160)], { item: 'saltoStivale', x: 96, y: 144 }, 'Scaffali che crollano', 'eliminazione', null, { secondary: 'Libri fragili' }),
  defineLevel(22, 3, 'Libro esplosivo', [
    levelGround(), levelPlatform(40, 184, 64, 12, { breakable: true, hp: 2 }), levelPlatform(184, 144, 72, 12, { breakable: true, hp: 2 }), levelPlatform(344, 184, 64, 12, { breakable: true, hp: 2 }), levelPlatform(464, 128, 64, 12, { breakable: true, hp: 2 }),
  ], [levelEnemy('larva_t2', 216, 144), levelEnemy('ragno_t2', 496, 128)], { item: 'saltoAli', x: 72, y: 168 }, 'Larva corazzata tra gli scaffali', 'eliminazione', null, { secondary: 'Pagine distruttibili' }),
  defineLevel(23, 3, 'Polvere di pagina', [
    levelGround(), levelPlatform(96, 152, 64, 12, { breakable: true, hp: 2 }), levelPlatform(248, 184, 72, 12, { breakable: true, hp: 2 }), levelPlatform(400, 136, 72, 12, { breakable: true, hp: 2 }),
  ], [levelEnemy('larva_t3', 432, 136), levelEnemy('ragno_t1', 280, 184)], { item: 'saltoCometa', x: 128, y: 136 }, 'Larva alata e scaffale fragile', 'eliminazione', null, { secondary: 'Polvere di libri' }),
  defineLevel(24, 3, 'Indice proibito', [
    levelGround(), levelPlatform(48, 168, 80, 12, { breakable: true, hp: 2 }), levelPlatform(208, 112, 72, 12, { breakable: true, hp: 2 }), levelPlatform(368, 168, 80, 12, { breakable: true, hp: 2 }),
  ], [levelEnemy('nematode_t2', 240, 112), levelEnemy('larva_t1', 400, 168)], { item: 'saltoRazzo', x: 88, y: 152 }, 'Seppellitore tra gli indici', 'eliminazione', null, { secondary: 'Fogli mobili' }),
  defineLevel(25, 3, 'Atlante armato', [
    levelGround(), levelPlatform(72, 184, 72, 12, { breakable: true, hp: 2 }), levelPlatform(224, 136, 64, 12, { breakable: true, hp: 2 }), levelPlatform(376, 184, 72, 12, { breakable: true, hp: 2 }), levelPlatform(480, 136, 56, 12, { breakable: true, hp: 2 }),
  ], [levelEnemy('nematode_t3', 256, 136), levelEnemy('larva_t2', 408, 184)], { item: 'velocita', x: 104, y: 168 }, 'Nematode velenoso e larva corazzata', 'eliminazione', null, { secondary: 'Atlanti corazzati' }),
  defineLevel(26, 3, 'Racconto a razzo', [
    levelGround(), levelPlatform(32, 144, 64, 12, { breakable: true, hp: 2 }), levelPlatform(176, 184, 72, 12, { breakable: true, hp: 2 }), levelPlatform(328, 136, 72, 12, { breakable: true, hp: 2 }), levelPlatform(464, 184, 64, 12, { breakable: true, hp: 2 }),
  ], [levelEnemy('larva_t3', 360, 136), levelEnemy('ragno_t2', 208, 184)], { item: 'gheppio', x: 64, y: 128 }, 'Larva alata e ragnatela', 'eliminazione', null, { secondary: 'Pagine a razzo' }),
  defineLevel(27, 3, 'Scaffale a catena', [
    levelGround(), levelPlatform(88, 176, 64, 12, { breakable: true, hp: 2 }), levelPlatform(240, 128, 72, 12, { breakable: true, hp: 2 }), levelPlatform(392, 176, 64, 12, { breakable: true, hp: 2 }),
  ], [levelEnemy('larva_t2', 272, 128), levelEnemy('ragno_t2', 424, 176), levelEnemy('nematode_t1', 120, 176)], { item: 'freccia', x: 120, y: 160 }, 'Crollo a catena tra tre nemici', 'eliminazione', null, { secondary: 'Scaffali a catena' }),
  defineLevel(28, 3, 'Romanzo esplosivo', [
    levelGround(), levelPlatform(40, 152, 72, 12, { breakable: true, hp: 2 }), levelPlatform(192, 184, 64, 12, { breakable: true, hp: 2 }), levelPlatform(336, 136, 72, 12, { breakable: true, hp: 2 }), levelPlatform(472, 184, 56, 12, { breakable: true, hp: 2 }),
  ], [levelEnemy('larva_t3', 368, 136), levelEnemy('ragno_t3', 224, 184)], { item: 'lepre', x: 76, y: 136 }, 'Larva alata e ragno armato', 'eliminazione', null, { secondary: 'Romanzi fragili' }),
  defineLevel(29, 3, 'Biblioteca dei ragni', [
    levelGround(), levelPlatform(64, 184, 64, 12, { breakable: true, hp: 2 }), levelPlatform(216, 136, 72, 12, { breakable: true, hp: 2 }), levelPlatform(368, 184, 64, 12, { breakable: true, hp: 2 }), levelPlatform(480, 120, 56, 12, { breakable: true, hp: 2 }),
  ], [levelEnemy('nematode_t3', 248, 136), levelEnemy('larva_t2', 400, 184), levelEnemy('ragno_t2', 508, 120)], { item: 'vulcano', x: 96, y: 168 }, 'Tre nemici tra gli scaffali', 'eliminazione', null, { secondary: 'Ragnatele della biblioteca' }),
  defineLevel(30, 3, 'Finale della biblioteca', [
    levelGround(), levelPlatform(48, 160, 80, 12, { breakable: true, hp: 2 }), levelPlatform(200, 104, 72, 12, { breakable: true, hp: 2 }), levelPlatform(352, 160, 80, 12, { breakable: true, hp: 2 }), levelPlatform(464, 104, 64, 12, { breakable: true, hp: 2 }),
  ], [levelEnemy('larva_t3', 232, 104), levelEnemy('ragno_t3', 384, 160), levelEnemy('nematode_t3', 496, 104)], { item: 'giocattolo', x: 80, y: 144 }, 'Raccogli il giocattolo tra i libri', 'raccolta', null, { secondary: 'Grande scaffale crollante' }),

  defineLevel(31, 4, 'Divano elastico', [
    levelGround(), levelPlatform(56, 160, 80, 12, { bouncy: true }), levelPlatform(216, 120, 72, 12, { bouncy: true }), levelPlatform(376, 160, 80, 12, { bouncy: true }),
  ], [levelEnemy('protozo_t1', 248, 120), levelEnemy('collembolo_t1', 416, 160)], { item: 'fulmine', x: 96, y: 144 }, 'Divano che devia le bombe', 'eliminazione', null, { secondary: 'Cuscini elastici' }),
  defineLevel(32, 4, 'Televisore statico', [
    levelGround(), levelPlatform(40, 184, 64, 12, { absorb: true }), levelPlatform(184, 144, 72, 12, { bouncy: true }), levelPlatform(344, 184, 64, 12, { absorb: true }), levelPlatform(464, 128, 64, 12, { bouncy: true }),
  ], [levelEnemy('protozo_t2', 216, 144), levelEnemy('collembolo_t2', 496, 128)], { item: 'cometaVelocita', x: 72, y: 168 }, 'Televisore che assorbe i rimbalzi', 'eliminazione', null, { secondary: 'Schermo statico' }),
  defineLevel(33, 4, 'Cuscino assorbente', [
    levelGround(), levelPlatform(96, 152, 64, 12, { pillow: true }), levelPlatform(248, 184, 72, 12, { absorb: true }), levelPlatform(400, 136, 72, 12, { bouncy: true }),
  ], [levelEnemy('protozo_t3', 280, 184), levelEnemy('collembolo_t3', 432, 136)], { item: 'immunita', x: 128, y: 136 }, 'Ameba divisione sul divano', 'eliminazione', null, { secondary: 'Cuscini attutiti' }),
  defineLevel(34, 4, 'Tavolo deviato', [
    levelGround(), levelPlatform(48, 168, 80, 12, { bouncy: true }), levelPlatform(208, 112, 72, 12, { absorb: true }), levelPlatform(368, 168, 80, 12, { bouncy: true }),
  ], [levelEnemy('acaro_t2', 240, 112), levelEnemy('protozo_t1', 400, 168)], { item: 'bolla', x: 88, y: 152 }, 'Ameba e tavolo deviabile', 'eliminazione', null, { secondary: 'Gambie del tavolo' }),
  defineLevel(35, 4, 'Lampada a scossa', [
    levelGround(), levelPlatform(72, 184, 72, 12, { absorb: true }), levelPlatform(224, 136, 64, 12, { bouncy: true }), levelPlatform(376, 184, 72, 12, { absorb: true }), levelPlatform(480, 136, 56, 12, { bouncy: true }),
  ], [levelEnemy('acaro_t3', 256, 136), levelEnemy('protozo_t2', 408, 184)], { item: 'guscio', x: 104, y: 168 }, 'Acaro fantasma e lampada', 'eliminazione', null, { secondary: 'Luce che vibra' }),
  defineLevel(36, 4, 'Poltrona saltuaria', [
    levelGround(), levelPlatform(32, 144, 64, 12, { bouncy: true }), levelPlatform(176, 184, 72, 12, { absorb: true }), levelPlatform(328, 136, 72, 12, { bouncy: true }), levelPlatform(464, 184, 64, 12, { absorb: true }),
  ], [levelEnemy('collembolo_t2', 208, 184), levelEnemy('protozo_t3', 360, 136)], { item: 'scudoTotal', x: 64, y: 128 }, 'Ameba divisione e poltrona', 'eliminazione', null, { secondary: 'Poltrona elastica' }),
  defineLevel(37, 4, 'Soggiorno a rimbalzi', [
    levelGround(), levelPlatform(88, 176, 64, 12, { bouncy: true }), levelPlatform(240, 128, 72, 12, { absorb: true }), levelPlatform(392, 176, 64, 12, { bouncy: true }),
  ], [levelEnemy('protozo_t2', 272, 128), levelEnemy('acaro_t1', 424, 176), levelEnemy('collembolo_t2', 120, 176)], { item: 'crisalide', x: 120, y: 160 }, 'Tre nemici tra i mobili', 'eliminazione', null, { secondary: 'Rimbalzi deviati' }),
  defineLevel(38, 4, 'Divano assorbente', [
    levelGround(), levelPlatform(40, 152, 72, 12, { absorb: true }), levelPlatform(192, 184, 64, 12, { bouncy: true }), levelPlatform(336, 136, 72, 12, { absorb: true }), levelPlatform(472, 184, 56, 12, { bouncy: true }),
  ], [levelEnemy('protozo_t3', 368, 136), levelEnemy('collembolo_t3', 224, 184)], { item: 'fortezza', x: 76, y: 136 }, 'Ameba velenosa e divano', 'eliminazione', null, { secondary: 'Fodere assorbitori' }),
  defineLevel(39, 4, 'Salotto a catena', [
    levelGround(), levelPlatform(64, 184, 64, 12, { bouncy: true }), levelPlatform(216, 136, 72, 12, { absorb: true }), levelPlatform(368, 184, 64, 12, { bouncy: true }), levelPlatform(480, 120, 56, 12, { absorb: true }),
  ], [levelEnemy('protozo_t3', 248, 136), levelEnemy('acaro_t3', 400, 184), levelEnemy('collembolo_t3', 508, 120)], { item: 'amuleto', x: 96, y: 168 }, 'Tre nemici e rimbalzi a catena', 'eliminazione', null, { secondary: 'Salotto elastico' }),
  defineLevel(40, 4, 'Grande soggiorno', [
    levelGround(), levelPlatform(48, 160, 80, 12, { bouncy: true }), levelPlatform(200, 104, 72, 12, { absorb: true }), levelPlatform(352, 160, 80, 12, { bouncy: true }), levelPlatform(464, 104, 64, 12, { absorb: true }),
  ], [levelEnemy('protozo_t3', 232, 104), levelEnemy('acaro_t3', 384, 160), levelEnemy('collembolo_t2', 496, 104)], { item: 'cuore', x: 80, y: 144 }, 'Raccogli il cuore del soggiorno', 'raccolta', null, { secondary: 'Grande divano' }),

  defineLevel(41, 5, 'Coperta nascondino', [
    levelGround(), levelPlatform(56, 160, 80, 12, { pillow: true }), levelPlatform(216, 120, 72, 12, { pillow: true }), levelPlatform(376, 160, 80, 12, { pillow: true }),
  ], [levelEnemy('fungo_t1', 248, 120), levelEnemy('larva_t1', 416, 160)], { item: 'casco', x: 96, y: 144 }, 'Fungo nascosto sotto la coperta', 'eliminazione', null, { secondary: 'Coperte mobili', blankets: [{ x: 210, y: 96, w: 84, h: 28 }] }),
  defineLevel(42, 5, 'Cuscino attutito', [
    levelGround(), levelPlatform(40, 184, 64, 12, { pillow: true }), levelPlatform(184, 144, 72, 12, { pillow: true }), levelPlatform(344, 184, 64, 12, { pillow: true }), levelPlatform(464, 128, 64, 12, { pillow: true }),
  ], [levelEnemy('fungo_t2', 216, 144), levelEnemy('larva_t2', 496, 128)], { item: 'rimbalzo', x: 72, y: 168 }, 'Spore attutite dai cuscini', 'eliminazione', null, { secondary: 'Cuscini soffici', blankets: [{ x: 178, y: 120, w: 84, h: 28 }] }),
  defineLevel(43, 5, 'Armadio fragile', [
    levelGround(), levelPlatform(96, 152, 64, 12, { fragile: true }), levelPlatform(248, 184, 72, 12, { pillow: true }), levelPlatform(400, 136, 72, 12, { fragile: true }),
  ], [levelEnemy('fungo_t3', 432, 136), levelEnemy('larva_t1', 280, 184)], { item: 'pallina', x: 128, y: 136 }, 'Fungo venefico e armadio fragile', 'eliminazione', null, { secondary: "Porta dell'armadio", blankets: [{ x: 242, y: 160, w: 84, h: 28 }] }),
  defineLevel(44, 5, 'Lenzuolo fantasma', [
    levelGround(), levelPlatform(48, 168, 80, 12, { pillow: true }), levelPlatform(208, 112, 72, 12, { fragile: true }), levelPlatform(368, 168, 80, 12, { pillow: true }),
  ], [levelEnemy('collembolo_t1', 240, 112), levelEnemy('fungo_t1', 400, 168)], { item: 'molla', x: 88, y: 152 }, 'Collembolo nascosto nel lenzuolo', 'eliminazione', null, { secondary: 'Lenzuola mobili', blankets: [{ x: 202, y: 88, w: 84, h: 28 }] }),
  defineLevel(45, 5, 'Comò corazzato', [
    levelGround(), levelPlatform(72, 184, 72, 12, { pillow: true }), levelPlatform(224, 136, 64, 12, { fragile: true }), levelPlatform(376, 184, 72, 12, { pillow: true }), levelPlatform(480, 136, 56, 12, { fragile: true }),
  ], [levelEnemy('fungo_t2', 256, 136), levelEnemy('larva_t2', 408, 184)], { item: 'pallone', x: 104, y: 168 }, 'Fungo sparaspore nel comò', 'eliminazione', null, { secondary: 'Cassetti fragili' }),
  defineLevel(46, 5, 'Notte tossica', [
    levelGround(), levelPlatform(32, 144, 64, 12, { pillow: true }), levelPlatform(176, 184, 72, 12, { pillow: true }), levelPlatform(328, 136, 72, 12, { fragile: true }), levelPlatform(464, 184, 64, 12, { pillow: true }),
  ], [levelEnemy('collembolo_t3', 208, 184), levelEnemy('fungo_t3', 360, 136)], { item: 'tennis', x: 64, y: 128 }, 'Notte tossica e cuscini', 'eliminazione', null, { secondary: 'Coperta venefica', blankets: [{ x: 322, y: 112, w: 84, h: 28 }] }),
  defineLevel(47, 5, 'Letto a molla', [
    levelGround(), levelPlatform(88, 176, 64, 12, { pillow: true }), levelPlatform(240, 128, 72, 12, { fragile: true }), levelPlatform(392, 176, 64, 12, { pillow: true }),
  ], [levelEnemy('larva_t2', 272, 128), levelEnemy('collembolo_t2', 424, 176), levelEnemy('fungo_t1', 120, 176)], { item: 'trampolino', x: 120, y: 160 }, 'Letto a molla e fungo nascosto', 'eliminazione', null, { secondary: 'Molla del letto', blankets: [{ x: 114, y: 152, w: 84, h: 28 }] }),
  defineLevel(48, 5, 'Armadio alato', [
    levelGround(), levelPlatform(40, 152, 72, 12, { fragile: true }), levelPlatform(192, 184, 64, 12, { pillow: true }), levelPlatform(336, 136, 72, 12, { fragile: true }), levelPlatform(472, 184, 56, 12, { pillow: true }),
  ], [levelEnemy('larva_t3', 368, 136), levelEnemy('collembolo_t3', 224, 184)], { item: 'gommaBallo', x: 76, y: 136 }, 'Larva alata nell armadio', 'eliminazione', null, { secondary: 'Ante fragili', blankets: [{ x: 186, y: 160, w: 84, h: 28 }] }),
  defineLevel(49, 5, 'Camera delle spore', [
    levelGround(), levelPlatform(64, 184, 64, 12, { pillow: true }), levelPlatform(216, 136, 72, 12, { fragile: true }), levelPlatform(368, 184, 64, 12, { pillow: true }), levelPlatform(480, 120, 56, 12, { fragile: true }),
  ], [levelEnemy('fungo_t3', 248, 136), levelEnemy('larva_t2', 400, 184), levelEnemy('collembolo_t3', 508, 120)], { item: 'pallavolo', x: 96, y: 168 }, 'Spore venefiche nella camera', 'eliminazione', null, { secondary: 'Coperta delle spore', blankets: [{ x: 210, y: 112, w: 84, h: 28 }] }),
  defineLevel(50, 5, 'Sonno esplosivo', [
    levelGround(), levelPlatform(48, 160, 80, 12, { pillow: true }), levelPlatform(200, 104, 72, 12, { fragile: true }), levelPlatform(352, 160, 80, 12, { pillow: true }), levelPlatform(464, 104, 64, 12, { fragile: true }),
  ], [levelEnemy('fungo_t3', 232, 104), levelEnemy('larva_t3', 384, 160), levelEnemy('collembolo_t2', 496, 104)], { item: 'bombaelastica', x: 80, y: 144 }, 'Raccogli la bomba elastica', 'raccolta', null, { secondary: 'Grande letto esplosivo', blankets: [{ x: 194, y: 80, w: 84, h: 28 }] }),
];
