// Macchina a stati: titoli, mappe, modalita, pause, continue e persistenza.
import { createAudioSystem } from './audio/audio.js';
import { createCanvasScaler } from './engine/canvas.js';
import { createInputManager } from './engine/input.js';
import { createFixedLoop } from './engine/loop.js';
import { createStorage } from './engine/storage.js';
import { AREA_THEMES, VIEW_HEIGHT, VIEW_WIDTH } from './game/config.js';
import { getLevelById, SURVIVAL_ARENA } from './game/levels.js';
import { renderWorld } from './game/render.js';
import { continueWorld, createWorld, updateWorld } from './game/world.js';
import {
  uiAreaMap, uiGameOver, uiHUD, uiLevelComplete, uiLevelSelect, uiMainMenu,
  uiOptions, uiPause, uiRankings, uiTitle,
} from './ui/screens.js';

export function startGame() {
  const canvas = document.getElementById('game');
  const { context } = createCanvasScaler(canvas, VIEW_WIDTH, VIEW_HEIGHT);
  const storage = createStorage();
  const input = createInputManager(storage);
  const audio = createAudioSystem(storage);
  const game = {
    screen: 'title', time: 0, menuIndex: 0, areaIndex: 0, levelIndex: 0,
    mode: 'campaign', world: null, pauseIndex: 0, optionsIndex: 0,
    optionsReturn: 'menu', gameOverIndex: 0, rankingsReturn: 'menu',
    rankingsLevelId: null, remapChoice: 'left', remapActive: false,
  };

  const unlockAudio = () => audio.unlock();
  window.addEventListener('keydown', unlockAudio, { once: true });
  window.addEventListener('pointerdown', unlockAudio, { once: true });

  const startWorld = (level, mode) => {
    game.world = createWorld(level, mode);
    game.mode = mode;
    game.screen = 'playing';
    audio.setMusic('gameplay');
    audio.play('ui');
  };

  const saveHighScore = () => {
    if (!game.world) return;
    if (game.world.score > storage.data.highScore) {
      storage.data.highScore = game.world.score;
      storage.save();
    }
  };

  const finishWorld = () => {
    const world = game.world;
    storage.data.highScore = Math.max(storage.data.highScore, world.score);
    if (game.mode === 'campaign') {
      if (!storage.data.progress.completed.includes(world.level.id)) storage.data.progress.completed.push(world.level.id);
      storage.data.progress.unlocked = Math.max(storage.data.progress.unlocked, Math.min(100, world.level.id + 1));
    }
    if (game.mode === 'timeAttack') {
      const key = String(world.level.id);
      const records = storage.data.records.timeAttack[key] || [];
      records.push(world.time);
      records.sort((a, b) => a - b);
      storage.data.records.timeAttack[key] = records.slice(0, 5);
    }
    storage.save();
    game.screen = 'levelComplete';
  };

  const failWorld = () => {
    const world = game.world;
    storage.data.highScore = Math.max(storage.data.highScore, world.score);
    if (game.mode === 'survival') storage.data.records.survival = Math.max(storage.data.records.survival, world.survival.wave);
    if (game.mode === 'chain') storage.data.records.chain = Math.max(storage.data.records.chain, world.score);
    storage.save();
    game.gameOverIndex = 0;
    game.screen = 'gameOver';
  };

  const update = () => {
    game.time += 1;
    input.update();
    if (input.anyPressed()) audio.unlock();
    const menuMusic = !['playing', 'paused', 'levelComplete', 'gameOver'].includes(game.screen);
    audio.setMusic(menuMusic ? 'menu' : 'gameplay');
    audio.update();

    if (game.screen === 'title') {
      if (input.wasPressed('confirm') || input.wasPressed('jump')) {
        game.screen = 'menu';
        game.menuIndex = 0;
        audio.play('ui');
      }
    } else if (game.screen === 'menu') {
      if (input.wasPressed('up')) game.menuIndex = (game.menuIndex + 5) % 6;
      if (input.wasPressed('down')) game.menuIndex = (game.menuIndex + 1) % 6;
      if (input.wasPressed('cancel')) game.screen = 'title';
      if (input.wasPressed('confirm')) {
        audio.play('ui');
        if (game.menuIndex === 0) {
          game.mode = 'campaign';
          game.areaIndex = 0;
          game.screen = 'areas';
        } else if (game.menuIndex === 1) {
          game.mode = 'timeAttack';
          game.areaIndex = 0;
          game.screen = 'areas';
        } else if (game.menuIndex === 2) {
          startWorld(SURVIVAL_ARENA, 'survival');
        } else if (game.menuIndex === 3) {
          startWorld(SURVIVAL_ARENA, 'chain');
        } else if (game.menuIndex === 4) {
          game.optionsReturn = 'menu';
          game.optionsIndex = 0;
          game.screen = 'options';
        } else {
          game.rankingsReturn = 'menu';
          game.rankingsLevelId = null;
          game.screen = 'rankings';
        }
      }
    } else if (game.screen === 'areas') {
      if (input.wasPressed('left') && game.areaIndex % 2 === 1) game.areaIndex -= 1;
      if (input.wasPressed('right') && game.areaIndex % 2 === 0) game.areaIndex = Math.min(9, game.areaIndex + 1);
      if (input.wasPressed('up')) game.areaIndex = Math.max(0, game.areaIndex - 2);
      if (input.wasPressed('down')) game.areaIndex = Math.min(9, game.areaIndex + 2);
      if (input.wasPressed('cancel')) game.screen = 'menu';
      if (input.wasPressed('confirm')) {
        game.levelIndex = 0;
        game.screen = 'levels';
        audio.play('ui');
      }
    } else if (game.screen === 'levels') {
      const row = Math.floor(game.levelIndex / 5);
      const column = game.levelIndex % 5;
      if (input.wasPressed('left')) game.levelIndex = row * 5 + Math.max(0, column - 1);
      if (input.wasPressed('right')) game.levelIndex = row * 5 + Math.min(4, column + 1);
      if (input.wasPressed('up')) game.levelIndex = Math.max(0, game.levelIndex - 5);
      if (input.wasPressed('down')) game.levelIndex = Math.min(9, game.levelIndex + 5);
      if (input.wasPressed('cancel')) game.screen = 'areas';
      if (input.wasPressed('confirm')) {
        const id = game.areaIndex * 10 + game.levelIndex + 1;
        if (id <= storage.data.progress.unlocked) startWorld(getLevelById(id), game.mode);
        else audio.play('hurt');
      }
    } else if (game.screen === 'options') {
      if (input.remapAction) {
        game.remapActive = true;
      } else if (game.remapActive) {
        game.remapActive = false;
        audio.play('ui');
      } else {
        if (input.wasPressed('up')) game.optionsIndex = (game.optionsIndex + 5) % 6;
        if (input.wasPressed('down')) game.optionsIndex = (game.optionsIndex + 1) % 6;
        const settings = storage.data.settings;
        const adjust = (direction) => {
          if (game.optionsIndex === 0) settings.sfx = Math.max(0, Math.min(1, settings.sfx + direction * 0.1));
          if (game.optionsIndex === 1) settings.music = Math.max(0, Math.min(1, settings.music + direction * 0.1));
          if (game.optionsIndex === 2) settings.shake = !settings.shake;
          if (game.optionsIndex === 3) settings.crt = !settings.crt;
          if (game.optionsIndex === 4) {
            const actions = ['left', 'right', 'up', 'down', 'jump', 'bomb'];
            const index = actions.indexOf(game.remapChoice);
            game.remapChoice = actions[(index + direction + actions.length) % actions.length];
          }
          storage.save();
          audio.play('ui');
        };
        if (input.wasPressed('left')) adjust(-1);
        if (input.wasPressed('right')) adjust(1);
        if (input.wasPressed('confirm')) {
          if (game.optionsIndex === 4) {
            input.beginRemap(game.remapChoice);
            game.remapActive = true;
          } else if (game.optionsIndex === 5) {
            game.screen = game.optionsReturn;
          } else {
            adjust(1);
          }
        }
        if (input.wasPressed('cancel')) {
          if (game.optionsIndex === 4) input.cancelRemap();
          else game.screen = game.optionsReturn;
        }
      }
    } else if (game.screen === 'playing') {
      if (input.wasPressed('pause')) {
        game.pauseIndex = 0;
        game.screen = 'paused';
        audio.play('ui');
      } else {
        updateWorld(game.world, input, audio);
        saveHighScore();
        if (game.world.status === 'won') finishWorld();
        if (game.world.status === 'gameover') failWorld();
      }
    } else if (game.screen === 'paused') {
      if (input.wasPressed('up')) game.pauseIndex = (game.pauseIndex + 2) % 3;
      if (input.wasPressed('down')) game.pauseIndex = (game.pauseIndex + 1) % 3;
      if (input.wasPressed('cancel') || (input.wasPressed('confirm') && game.pauseIndex === 0)) game.screen = 'playing';
      if (input.wasPressed('confirm')) {
        if (game.pauseIndex === 1) {
          game.optionsReturn = 'paused';
          game.optionsIndex = 0;
          game.screen = 'options';
        } else if (game.pauseIndex === 2) {
          game.screen = 'menu';
          game.world = null;
        }
      }
    } else if (game.screen === 'levelComplete') {
      if (input.wasPressed('confirm') || input.wasPressed('cancel')) {
        if (game.mode === 'campaign' && game.world.level.id < 100) startWorld(getLevelById(game.world.level.id + 1), 'campaign');
        else if (game.mode === 'timeAttack') game.screen = 'levels';
        else {
          game.screen = 'menu';
          game.world = null;
        }
      }
    } else if (game.screen === 'gameOver') {
      if (input.wasPressed('up')) game.gameOverIndex = (game.gameOverIndex + 2) % 3;
      if (input.wasPressed('down')) game.gameOverIndex = (game.gameOverIndex + 1) % 3;
      if (input.wasPressed('confirm')) {
        if (game.gameOverIndex === 0) {
          continueWorld(game.world);
          game.screen = 'playing';
        } else if (game.gameOverIndex === 1) {
          game.rankingsReturn = 'gameOver';
          game.rankingsLevelId = game.world.level.id;
          game.screen = 'rankings';
        } else {
          game.screen = 'menu';
          game.world = null;
        }
      }
      if (input.wasPressed('cancel')) {
        game.screen = 'menu';
        game.world = null;
      }
    } else if (game.screen === 'rankings') {
      if (input.wasPressed('confirm') || input.wasPressed('cancel')) game.screen = game.rankingsReturn;
    }
    input.endFrame();
  };

  const render = () => {
    context.fillStyle = '#000000';
    context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
    if (game.screen === 'title') uiTitle(context, storage, game.time);
    else if (game.screen === 'menu') uiMainMenu(context, game.menuIndex, storage);
    else if (game.screen === 'areas') uiAreaMap(context, game.areaIndex, storage, game.mode);
    else if (game.screen === 'levels') uiLevelSelect(context, game.areaIndex + 1, game.levelIndex, storage, game.mode);
    else if (game.screen === 'options') uiOptions(context, game.optionsIndex, storage, input, game.remapChoice);
    else if (game.screen === 'rankings') uiRankings(context, storage, game.mode, game.rankingsLevelId);
    else if (game.world) {
      renderWorld(context, game.world, game.time, storage.data.settings);
      uiHUD(context, game.world);
      if (game.screen === 'paused') uiPause(context, game.pauseIndex);
      if (game.screen === 'levelComplete') uiLevelComplete(context, game.world);
      if (game.screen === 'gameOver') uiGameOver(context, game.world, game.gameOverIndex, storage);
    }
  };

  createFixedLoop(update, render).start();
}

startGame();
