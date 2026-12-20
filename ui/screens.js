// Interfaccia in italiano con font pixel 5x7 generato via Canvas.
import { drawPixelText, measurePixelText } from '../engine/pixel-font.js';
import { formatTime } from '../engine/utils.js';
import { AREA_THEMES, VIEW_HEIGHT, VIEW_WIDTH } from '../game/config.js';
import { ITEM_CATALOG } from '../game/items.js';
import { drawItemIcon } from '../game/item-art.js';

function uiPanel(context, x, y, w, h, fill = '#0f172ae8', border = '#67e8f9') {
  context.fillStyle = fill;
  context.fillRect(x, y, w, h);
  context.strokeStyle = border;
  context.lineWidth = 1;
  context.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
}

function uiWrappedText(context, text, x, y, maxCharacters, options = {}) {
  const words = String(text).split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxCharacters && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  lines.forEach((current, index) => drawPixelText(context, current, x, y + index * 9, options));
  return lines.length;
}

function uiMenuList(context, items, selected, x, y, width = 220) {
  items.forEach((item, index) => {
    const active = index === selected;
    if (active) {
      context.fillStyle = '#67e8f933';
      context.fillRect(x - 12, y + index * 18 - 3, width, 15);
      drawPixelText(context, '>', x - 10, y + index * 18, { color: '#fbbf24', scale: 1 });
    }
    drawPixelText(context, item, x, y + index * 18, {
      color: active ? '#ffffff' : '#94a3b8', scale: 1, shadow: '#000000',
    });
  });
}

export function uiTitle(context, storage, time) {
  context.fillStyle = '#082f49';
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  context.fillStyle = '#0c4a6e';
  for (let index = 0; index < 12; index += 1) context.fillRect(index * 36, 0, 18, VIEW_HEIGHT);
  drawPixelText(context, 'TARDIGRADO', VIEW_WIDTH / 2, 38, { color: '#7dd3fc', scale: 3, align: 'center', shadow: '#0c4a6e' });
  drawPixelText(context, 'BOMBERS', VIEW_WIDTH / 2, 70, { color: '#fbbf24', scale: 4, align: 'center', shadow: '#7c2d12' });
  drawPixelText(context, `RECORD ${String(storage.data.highScore).padStart(6, '0')}`, VIEW_WIDTH / 2, 112, { color: '#e0f2fe', scale: 1, align: 'center' });
  if (Math.floor(time / 30) % 2 === 0) {
    drawPixelText(context, 'PRESS START', VIEW_WIDTH / 2, 150, { color: '#ffffff', scale: 2, align: 'center', shadow: '#000000' });
  }
  drawPixelText(context, 'Z / INVIO / GAMEPAD A', VIEW_WIDTH / 2, 190, { color: '#94a3b8', scale: 1, align: 'center' });
  context.fillStyle = '#38bdf8';
  context.beginPath();
  context.ellipse(54, 174 + Math.sin(time * 0.05) * 3, 16, 12, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#27272a';
  context.beginPath();
  context.arc(326, 174, 10, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#fbbf24';
  context.beginPath();
  context.moveTo(332, 164);
  context.lineTo(338, 154);
  context.stroke();
}

export function uiMainMenu(context, selected, storage) {
  context.fillStyle = '#082f49';
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  drawPixelText(context, 'TARDIGRADO BOMBERS', VIEW_WIDTH / 2, 16, { color: '#7dd3fc', scale: 2, align: 'center' });
  uiPanel(context, 62, 42, 260, 142);
  uiMenuList(context, ['CAMPAGNA', 'TIME ATTACK', 'SOPRAVIVENZA', 'PUNTEGGIO A CATENA', 'OPZIONI', 'CLASSIFICHE'], selected, 92, 58, 210);
  drawPixelText(context, `RECORD ${storage.data.highScore}`, VIEW_WIDTH / 2, 202, { color: '#fbbf24', scale: 1, align: 'center' });
}

export function uiAreaMap(context, selectedArea, storage, mode) {
  context.fillStyle = '#082f49';
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  drawPixelText(context, mode === 'timeAttack' ? 'TIME ATTACK - SCEGLI AREA' : 'CAMPAGNA - MAPPA MONDIALE', VIEW_WIDTH / 2, 10, { color: '#7dd3fc', scale: 1, align: 'center' });
  AREA_THEMES.forEach((area, index) => {
    const column = index % 2;
    const row = Math.floor(index / 2);
    const x = 18 + column * 184;
    const y = 28 + row * 31;
    const active = index === selectedArea;
    const completed = storage.data.progress.completed.filter((id) => id > area.id * 10 - 10 && id <= area.id * 10).length;
    uiPanel(context, x, y, 164, 25, active ? '#155e75' : '#0f172a', active ? '#fbbf24' : '#334155');
    drawPixelText(context, `${area.id}. ${area.name}`, x + 6, y + 4, { color: active ? '#ffffff' : '#cbd5e1', scale: 1 });
    drawPixelText(context, `${completed}/10`, x + 6, y + 14, { color: '#94a3b8', scale: 1 });
  });
  const area = AREA_THEMES[selectedArea];
  uiWrappedText(context, area.rule, 18, 188, 58, { color: '#fbbf24', scale: 1 });
  drawPixelText(context, 'X: INDIETRO', VIEW_WIDTH - 12, 214, { color: '#94a3b8', scale: 1, align: 'right' });
}

export function uiLevelSelect(context, areaId, selectedLevel, storage, mode) {
  const area = AREA_THEMES[areaId - 1];
  context.fillStyle = area.sky;
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  context.fillStyle = '#0f172acc';
  context.fillRect(0, 0, VIEW_WIDTH, 30);
  drawPixelText(context, `${area.id}. ${area.name}`, 12, 8, { color: '#ffffff', scale: 2 });
  drawPixelText(context, mode === 'timeAttack' ? 'TIME ATTACK' : 'SCEGLI STAGE', VIEW_WIDTH - 12, 10, { color: '#fbbf24', scale: 1, align: 'right' });
  for (let index = 0; index < 10; index += 1) {
    const id = areaId * 10 - 10 + index + 1;
    const column = index % 5;
    const row = Math.floor(index / 5);
    const x = 18 + column * 72;
    const y = 44 + row * 58;
    const active = index === selectedLevel;
    const locked = id > storage.data.progress.unlocked;
    const completed = storage.data.progress.completed.includes(id);
    uiPanel(context, x, y, 62, 48, active ? '#155e75' : '#0f172a', active ? '#fbbf24' : '#334155');
    drawPixelText(context, locked ? 'X' : String(index + 1).padStart(2, '0'), x + 31, y + 8, { color: locked ? '#64748b' : '#ffffff', scale: 2, align: 'center' });
    drawPixelText(context, completed ? 'FATTO' : locked ? 'BLOCCATO' : 'NUOVO', x + 31, y + 30, { color: completed ? '#86efac' : '#94a3b8', scale: 1, align: 'center' });
  }
  context.fillStyle = '#0f172acc';
  context.fillRect(0, 158, VIEW_WIDTH, 66);
  uiWrappedText(context, area.rule, 18, 166, 58, { color: '#ffffff', scale: 1 });
  drawPixelText(context, 'Z: GIOCA   X: INDIETRO', VIEW_WIDTH / 2, 208, { color: '#fbbf24', scale: 1, align: 'center' });
}

export function uiOptions(context, selected, storage, input, remapChoice = 'left') {
  context.fillStyle = '#082f49';
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  drawPixelText(context, 'OPZIONI', VIEW_WIDTH / 2, 14, { color: '#7dd3fc', scale: 2, align: 'center' });
  const settings = storage.data.settings;
  const rows = [
    `SFX: ${Math.round(settings.sfx * 100)}%`,
    `MUSICA: ${Math.round(settings.music * 100)}%`,
    `SCREEN SHAKE: ${settings.shake ? 'SI' : 'NO'}`,
    `FILTRO CRT: ${settings.crt ? 'SI' : 'NO'}`,
    `RIMAPPA: ${remapChoice.toUpperCase()}`,
    'INDIETRO',
  ];
  uiPanel(context, 48, 40, 288, 142);
  uiMenuList(context, rows, selected, 72, 56, 240);
  if (input.remapAction) {
    drawPixelText(context, `PREMI UN TASTO PER ${input.remapAction.toUpperCase()}`, VIEW_WIDTH / 2, 194, { color: '#fbbf24', scale: 1, align: 'center' });
  } else {
    drawPixelText(context, 'FRECCE: REGOLA   Z: SELEZIONA   X: INDIETRO', VIEW_WIDTH / 2, 202, { color: '#94a3b8', scale: 1, align: 'center' });
  }
}

export function uiHUD(context, world) {
  const player = world.player;
  context.fillStyle = '#0f172acc';
  context.fillRect(0, 0, VIEW_WIDTH, 22);
  drawPixelText(context, `VITE ${player.lives}`, 6, 4, { color: '#7dd3fc', scale: 1 });
  drawPixelText(context, `PUNTEGGIO ${String(world.score).padStart(6, '0')}`, 70, 4, { color: '#ffffff', scale: 1 });
  drawPixelText(context, `X${world.multiplier}`, 238, 4, { color: world.multiplier > 1 ? '#fbbf24' : '#94a3b8', scale: 1 });
  const timer = world.mode === 'survival' || world.mode === 'chain' ? `ONDA ${world.survival.wave}` : formatTime(world.time);
  drawPixelText(context, timer, VIEW_WIDTH - 6, 4, { color: '#ffffff', scale: 1, align: 'right' });
  drawPixelText(context, world.level.name, 6, 13, { color: '#94a3b8', scale: 1 });
  if (player.poison > 0) drawPixelText(context, `VELENO ${Math.floor(player.poison)}%`, 170, 13, { color: '#a3e635', scale: 1 });
  if (player.suffocation > 0) drawPixelText(context, 'ARIA RARA', 270, 13, { color: '#c4b5fd', scale: 1 });

  const effects = Object.entries(player.powerups);
  if (effects.length) {
    context.fillStyle = '#0f172acc';
    context.fillRect(0, VIEW_HEIGHT - 20, VIEW_WIDTH, 20);
    effects.slice(0, 12).forEach(([effect, frames], index) => {
      const item = ITEM_CATALOG.find((candidate) => candidate.effect.type === effect);
      const x = 8 + index * 30;
      if (item) drawItemIcon(context, item, x + 6, VIEW_HEIGHT - 10, world.time);
      context.fillStyle = '#334155';
      context.fillRect(x + 14, VIEW_HEIGHT - 13, 12, 3);
      context.fillStyle = item?.accent || '#67e8f9';
      context.fillRect(x + 14, VIEW_HEIGHT - 13, 12 * clamp01(frames / 600), 3);
    });
  }
}

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

export function uiPause(context, selected) {
  context.fillStyle = '#0f172acc';
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  uiPanel(context, 92, 58, 200, 104);
  drawPixelText(context, 'PAUSA', VIEW_WIDTH / 2, 70, { color: '#7dd3fc', scale: 2, align: 'center' });
  uiMenuList(context, ['RIPRENDI', 'OPZIONI', 'ESCI AL MENU'], selected, 122, 100, 140);
}

export function uiGameOver(context, world, selected, storage) {
  context.fillStyle = '#450a0acc';
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  uiPanel(context, 62, 34, 260, 160, '#0f172a', '#f87171');
  drawPixelText(context, 'GAME OVER', VIEW_WIDTH / 2, 46, { color: '#f87171', scale: 3, align: 'center' });
  const causes = {
    esplosione: 'ESPLOSIONE', ferimento: 'FERIMENTO', avvelenamento: 'AVVELENAMENTO',
    caduta: 'CADUTA', trappola: 'TRAPPOLA', schiacciamento: 'SCHIACCIAMENTO', soffocamento: 'SOFFOCAMENTO', vuoto: 'VUOTO',
  };
  drawPixelText(context, `CAUSA: ${causes[world.player.deathCause] || 'SCONOSCIUTA'}`, VIEW_WIDTH / 2, 78, { color: '#fbbf24', scale: 1, align: 'center' });
  drawPixelText(context, `PUNTEGGIO ${world.score}`, VIEW_WIDTH / 2, 92, { color: '#ffffff', scale: 1, align: 'center' });
  uiMenuList(context, ['CONTINUA (ILLIMITATO)', 'CLASSIFICA', 'MENU'], selected, 92, 116, 200);
  drawPixelText(context, `RECORD ${storage.data.highScore}`, VIEW_WIDTH / 2, 184, { color: '#94a3b8', scale: 1, align: 'center' });
}

export function uiLevelComplete(context, world) {
  context.fillStyle = '#052e16cc';
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  uiPanel(context, 52, 42, 280, 140, '#0f172a', '#86efac');
  drawPixelText(context, 'STAGE COMPLETATO', VIEW_WIDTH / 2, 56, { color: '#86efac', scale: 2, align: 'center' });
  drawPixelText(context, world.level.name, VIEW_WIDTH / 2, 82, { color: '#ffffff', scale: 1, align: 'center' });
  drawPixelText(context, `PUNTEGGIO ${world.score}`, VIEW_WIDTH / 2, 102, { color: '#fbbf24', scale: 1, align: 'center' });
  drawPixelText(context, `TEMPO ${formatTime(world.time)}`, VIEW_WIDTH / 2, 116, { color: '#ffffff', scale: 1, align: 'center' });
  drawPixelText(context, 'Z: CONTINUA', VIEW_WIDTH / 2, 154, { color: '#94a3b8', scale: 1, align: 'center' });
}

export function uiRankings(context, storage, mode = 'campaign', levelId = null) {
  context.fillStyle = '#082f49';
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  drawPixelText(context, 'CLASSIFICHE LOCALI', VIEW_WIDTH / 2, 14, { color: '#7dd3fc', scale: 2, align: 'center' });
  uiPanel(context, 42, 40, 300, 154);
  drawPixelText(context, `RECORD GENERALE: ${storage.data.highScore}`, 58, 54, { color: '#fbbf24', scale: 1 });
  drawPixelText(context, `SOPRAVIVENZA: ONDA ${storage.data.records.survival}`, 58, 72, { color: '#ffffff', scale: 1 });
  drawPixelText(context, `CATENA: ${storage.data.records.chain}`, 58, 88, { color: '#ffffff', scale: 1 });
  drawPixelText(context, levelId ? `TIME ATTACK STAGE ${levelId}` : 'TIME ATTACK', 58, 110, { color: '#7dd3fc', scale: 1 });
  const records = levelId ? storage.data.records.timeAttack[levelId] || [] : Object.entries(storage.data.records.timeAttack).flatMap(([id, times]) => times.map((time) => ({ id: Number(id), time }))).sort((a, b) => a.time - b.time).slice(0, 5);
  if (!records.length) drawPixelText(context, 'NESSUN TEMPO REGISTRATO', 58, 130, { color: '#94a3b8', scale: 1 });
  records.slice(0, 5).forEach((record, index) => {
    const time = typeof record === 'number' ? record : record.time;
    const id = typeof record === 'number' ? levelId : record.id;
    drawPixelText(context, `${index + 1}. STAGE ${id}  ${formatTime(time)}`, 58, 130 + index * 11, { color: '#ffffff', scale: 1 });
  });
  drawPixelText(context, 'X: INDIETRO', VIEW_WIDTH / 2, 208, { color: '#94a3b8', scale: 1, align: 'center' });
}
