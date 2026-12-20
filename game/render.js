// Rendering Canvas 2D procedurale: sprite, ambientazioni, oscurita e CRT.
import { VIEW_HEIGHT, VIEW_WIDTH } from './config.js';
import { clamp } from '../engine/utils.js';
import { getEnemyType } from './enemies.js';
import { getItemById } from './items.js';
import { drawItemIcon } from './item-art.js';

function renderBackground(context, world, time) {
  const theme = world.theme;
  context.fillStyle = theme.sky;
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  const offset = -world.camera.x * 0.18;
  context.save();
  context.globalAlpha = 0.22;
  context.fillStyle = theme.accent;
  for (let index = 0; index < 12; index += 1) {
    const x = ((index * 83 + offset) % (VIEW_WIDTH + 80)) - 40;
    const y = 22 + (index * 37) % 170;
    if (theme.id === 1) {
      context.fillRect(x, y, 24, 18);
      context.beginPath();
      context.arc(x + 12, y + 9, 10, 0, Math.PI * 2);
      context.fill();
    } else if (theme.id === 2) {
      context.beginPath();
      context.arc(x, y, 5 + index % 4, 0, Math.PI * 2);
      context.fill();
    } else if (theme.id === 3) {
      context.fillRect(x, y, 8, 28);
      context.fillRect(x + 10, y + 4, 8, 24);
    } else if (theme.id === 4 || theme.id === 5) {
      context.fillRect(x, y, 34, 20);
      context.fillRect(x + 4, y - 5, 26, 8);
    } else if (theme.id === 6) {
      context.fillRect(x, y, 30, 12);
      context.fillRect(x + 4, y + 14, 30, 12);
    } else if (theme.id === 7) {
      context.fillRect(x, y, 44, 7);
    } else if (theme.id === 8) {
      context.beginPath();
      context.arc(x, y, 10, 0, Math.PI * 2);
      context.fill();
      context.fillRect(x - 2, y, 4, 24);
    } else if (theme.id === 9) {
      context.fillRect(x, y, 36, 8);
      context.beginPath();
      context.arc(x + 18, y + 18, 9, 0, Math.PI * 2);
      context.fill();
    } else {
      context.fillRect(x, y, 18, 24);
      context.fillRect(x + 22, y + 8, 18, 24);
    }
  }
  context.restore();
  context.save();
  context.globalAlpha = 0.08 + Math.sin(time * 0.02) * 0.02;
  context.fillStyle = '#ffffff';
  for (let y = 0; y < VIEW_HEIGHT; y += 16) context.fillRect(0, y, VIEW_WIDTH, 1);
  context.restore();
}

function renderPlatform(context, world, platform) {
  if (platform.destroyed || platform.h <= 0) return;
  const theme = world.theme;
  context.save();
  if (!platform.active) context.globalAlpha = 0.25;
  context.fillStyle = platform.plant ? '#4d9b45' : theme.platform;
  context.fillRect(platform.x, platform.y, platform.w, platform.h);
  context.fillStyle = '#00000030';
  context.fillRect(platform.x, platform.y + platform.h - 3, platform.w, 3);
  context.fillStyle = theme.accent;
  context.fillRect(platform.x, platform.y, platform.w, 2);
  if (platform.metal) {
    context.fillStyle = '#ffffff90';
    context.fillRect(platform.x + 4, platform.y + 3, platform.w - 8, 2);
    context.fillStyle = '#77777790';
    for (let x = platform.x + 8; x < platform.x + platform.w; x += 18) context.fillRect(x, platform.y + 5, 2, Math.max(2, platform.h - 7));
  }
  if (platform.slippery) {
    context.fillStyle = '#e0f7ff90';
    for (let x = platform.x + 6; x < platform.x + platform.w; x += 16) context.fillRect(x, platform.y + 4, 8, 2);
  }
  if (platform.breakable) {
    context.fillStyle = '#f2c14e';
    for (let x = platform.x + 4; x < platform.x + platform.w - 4; x += 12) context.fillRect(x, platform.y + 3, 7, platform.h - 5);
  }
  if (platform.bouncy) {
    context.strokeStyle = '#ffe08a';
    context.lineWidth = 2;
    for (let x = platform.x + 8; x < platform.x + platform.w - 4; x += 16) {
      context.beginPath();
      context.moveTo(x, platform.y + platform.h);
      context.lineTo(x + 4, platform.y + platform.h + 5);
      context.lineTo(x + 8, platform.y + platform.h);
      context.stroke();
    }
  }
  if (platform.absorb || platform.pillow) {
    context.fillStyle = platform.pillow ? '#ffb3c7' : '#6d4c6c';
    context.fillRect(platform.x + 3, platform.y - 3, platform.w - 6, 5);
  }
  if (platform.fragile) {
    context.strokeStyle = '#3f2d1f';
    context.lineWidth = 1;
    for (let x = platform.x + 10; x < platform.x + platform.w; x += 24) {
      context.beginPath();
      context.moveTo(x, platform.y);
      context.lineTo(x + 5, platform.y + 5);
      context.lineTo(x + 2, platform.y + platform.h);
      context.stroke();
    }
  }
  if (platform.conveyor) {
    context.fillStyle = '#ffbf47';
    const direction = Math.sign(platform.conveyor);
    for (let x = platform.x + 8; x < platform.x + platform.w - 8; x += 20) {
      context.beginPath();
      context.moveTo(x, platform.y + 4);
      context.lineTo(x + 6 * direction, platform.y + 7);
      context.lineTo(x, platform.y + 10);
      context.fill();
    }
  }
  if (platform.plant) {
    context.fillStyle = '#86c96b';
    context.fillRect(platform.x + 3, platform.y, 3, platform.h);
    context.fillRect(platform.x + 7, platform.y + 4, 3, Math.max(2, platform.h - 4));
  }
  context.restore();
}

function renderTardigrade(context, player, time, alpha = 1) {
  if (player.dead || (player.invulnerable > 0 && Math.floor(time / 3) % 2 === 0)) return;
  const centerX = player.x + player.w / 2;
  const centerY = player.y + player.h / 2;
  const left = centerX - 16;
  const top = centerY - 16;
  context.save();
  context.globalAlpha = alpha * 0.82;
  context.fillStyle = '#38bdf8';
  context.beginPath();
  context.ellipse(centerX, centerY + 2, 14, 12, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#7dd3fc';
  context.beginPath();
  context.ellipse(centerX - 3, centerY - 3, 9, 7, -0.2, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#0369a1';
  context.lineWidth = 2;
  for (let index = 0; index < 4; index += 1) {
    const legY = top + 13 + index * 4;
    const swing = Math.sin(time * 0.18 + index) * 1.5;
    context.beginPath();
    context.moveTo(left + 5, legY);
    context.lineTo(left - 3 + swing, legY + 4);
    context.moveTo(left + 27, legY);
    context.lineTo(left + 35 - swing, legY + 4);
    context.stroke();
  }
  context.fillStyle = '#ffffff';
  context.beginPath();
  context.arc(centerX - 5, centerY - 4, 3.5, 0, Math.PI * 2);
  context.arc(centerX + 5, centerY - 4, 3.5, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#0f172a';
  const look = player.facing * 1.2;
  context.beginPath();
  context.arc(centerX - 5 + look, centerY - 4, 1.5, 0, Math.PI * 2);
  context.arc(centerX + 5 + look, centerY - 4, 1.5, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#e0f2fe90';
  context.fillRect(left + 6, top + 5, 5, 2);
  context.fillRect(left + 13, top + 3, 3, 2);
  if (player.stun > 0) {
    context.fillStyle = '#fde68a';
    for (let index = 0; index < 3; index += 1) {
      const angle = time * 0.15 + index * Math.PI * 2 / 3;
      context.fillRect(centerX + Math.cos(angle) * 12 - 1, top - 4 + Math.sin(angle) * 3, 3, 3);
    }
  }
  context.restore();
}

function renderEnemy(context, world, enemy, time) {
  if (enemy.dead || enemy.buried || enemy.hidden) return;
  const type = getEnemyType(enemy.type);
  const centerX = enemy.x + enemy.w / 2;
  const centerY = enemy.y + enemy.h / 2;
  context.save();
  if (enemy.phased && Math.floor(time / 4) % 2 === 0) context.globalAlpha = 0.25;
  context.fillStyle = type.color;
  context.strokeStyle = type.accent;
  context.lineWidth = 2;
  if (type.species === 'nematodi') {
    for (let index = 0; index < 5; index += 1) {
      context.beginPath();
      context.arc(centerX - 10 + index * 5, centerY + Math.sin(time * 0.08 + index) * 3, 5 - index * 0.4, 0, Math.PI * 2);
      context.fill();
    }
  } else if (type.species === 'acari') {
    context.beginPath();
    context.arc(centerX, centerY, 10, 0, Math.PI * 2);
    context.fill();
    for (let index = 0; index < 4; index += 1) {
      const y = centerY - 8 + index * 5;
      context.beginPath();
      context.moveTo(centerX - 8, y);
      context.lineTo(centerX - 16, y + 4);
      context.moveTo(centerX + 8, y);
      context.lineTo(centerX + 16, y + 4);
      context.stroke();
    }
  } else if (type.species === 'ragni') {
    context.beginPath();
    context.arc(centerX, centerY, 9, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.arc(centerX, centerY - 8, 5, 0, Math.PI * 2);
    context.fill();
    for (let index = 0; index < 4; index += 1) {
      const y = centerY - 7 + index * 5;
      context.beginPath();
      context.moveTo(centerX - 7, y);
      context.lineTo(centerX - 17, y - 4);
      context.moveTo(centerX + 7, y);
      context.lineTo(centerX + 17, y - 4);
      context.stroke();
    }
  } else if (type.species === 'collemboli') {
    context.beginPath();
    context.ellipse(centerX, centerY, 11, 8, 0, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.moveTo(centerX - 8, centerY + 5);
    context.lineTo(centerX - 15, centerY + 13);
    context.lineTo(centerX - 5, centerY + 10);
    context.stroke();
    context.fillRect(centerX - 5, centerY - 12, 3, 8);
    context.fillRect(centerX + 3, centerY - 12, 3, 8);
  } else if (type.species === 'larve') {
    for (let index = 0; index < 4; index += 1) {
      context.beginPath();
      context.arc(centerX - 9 + index * 6, centerY + Math.sin(index) * 2, 6, 0, Math.PI * 2);
      context.fill();
    }
    if (type.flying) {
      context.fillStyle = '#ffffff90';
      context.beginPath();
      context.ellipse(centerX - 8, centerY - 10, 8, 4, -0.5, 0, Math.PI * 2);
      context.ellipse(centerX + 8, centerY - 10, 8, 4, 0.5, 0, Math.PI * 2);
      context.fill();
    }
  } else if (type.species === 'protozoi') {
    context.beginPath();
    context.ellipse(centerX, centerY, 13 + Math.sin(time * 0.06) * 2, 10, 0, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.arc(centerX - 12, centerY + 4, 5, 0, Math.PI * 2);
    context.arc(centerX + 12, centerY - 3, 4, 0, Math.PI * 2);
    context.fill();
  } else {
    context.fillRect(centerX - 4, centerY - 2, 8, 14);
    context.beginPath();
    context.ellipse(centerX, centerY - 5, 14, 8, 0, Math.PI, 0);
    context.fill();
    context.fillStyle = type.accent;
    context.fillRect(centerX - 9, centerY - 8, 3, 3);
    context.fillRect(centerX + 5, centerY - 10, 3, 3);
  }
  if (enemy.armor > 0) {
    context.fillStyle = '#e5e7eb';
    context.fillRect(centerX - 10, centerY - 12, 20, 3);
    for (let index = 0; index < enemy.armor; index += 1) context.fillRect(centerX - 8 + index * 6, centerY - 15, 4, 3);
  }
  context.fillStyle = '#111827';
  context.fillRect(centerX - 5, centerY - 3, 2, 2);
  context.fillRect(centerX + 4, centerY - 3, 2, 2);
  context.restore();
}

function renderBomb(context, world, bomb, time) {
  if (bomb.exploded) return;
  const centerX = bomb.x + bomb.w / 2;
  const centerY = bomb.y + bomb.h / 2;
  context.save();
  if (bomb.slime) {
    context.fillStyle = '#65a30d';
    context.beginPath();
    context.ellipse(centerX, centerY + 3, 9, 6, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#d9f99d';
    context.fillRect(centerX - 4, centerY, 3, 3);
  } else {
    context.fillStyle = '#27272a';
    context.beginPath();
    context.arc(centerX, centerY, 6, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#a16207';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(centerX + 3, centerY - 5);
    context.quadraticCurveTo(centerX + 8, centerY - 12, centerX + 5, centerY - 15);
    context.stroke();
  }
  if (bomb.fuseStarted) {
    const flash = bomb.fuseTimer < 30 && Math.floor(time / 2) % 2 === 0;
    context.fillStyle = flash ? '#ffffff' : '#fbbf24';
    context.beginPath();
    context.arc(centerX + 5, centerY - 15, 3 + Math.sin(time * 0.4), 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = 0.18;
    context.strokeStyle = '#f87171';
    context.beginPath();
    context.arc(centerX, centerY, 12 + (bomb.fuseDuration * 60 - bomb.fuseTimer) * 0.08, 0, Math.PI * 2);
    context.stroke();
  }
  context.restore();
}

function renderWorldEntities(context, world, time) {
  for (const trap of world.traps) {
    context.fillStyle = '#94a3b8';
    for (let x = trap.x; x < trap.x + trap.w; x += 10) {
      context.beginPath();
      context.moveTo(x, trap.y + trap.h);
      context.lineTo(x + 5, trap.y);
      context.lineTo(x + 10, trap.y + trap.h);
      context.fill();
    }
  }
  for (const zone of world.airless) {
    context.fillStyle = '#7c3aed20';
    context.fillRect(zone.x, zone.y, zone.w, zone.h);
    context.fillStyle = '#c4b5fd60';
    for (let index = 0; index < 5; index += 1) {
      context.beginPath();
      context.arc(zone.x + 10 + index * 13, zone.y + 12 + (index * 17) % 40, 3, 0, Math.PI * 2);
      context.fill();
    }
  }
  for (const platform of world.platforms) renderPlatform(context, world, platform);
  for (const spot of world.plantSpots) {
    if (spot.growth === 0) {
      context.fillStyle = '#65a30d';
      context.fillRect(spot.x - 2, spot.y - 5, 4, 5);
    }
  }
  for (const switchEntity of world.switches) {
    context.fillStyle = '#334155';
    context.fillRect(switchEntity.x - 6, switchEntity.y, 12, 16);
    context.fillStyle = switchEntity.on ? '#66e0d4' : '#f87171';
    context.fillRect(switchEntity.x - 4, switchEntity.y + (switchEntity.on ? 2 : 8), 8, 5);
  }
  for (const candle of world.candles) {
    context.fillStyle = '#f5e6c8';
    context.fillRect(candle.x - 2, candle.y - 12, 4, 12);
    context.fillStyle = '#ffc857';
    context.beginPath();
    context.arc(candle.x, candle.y - 15 + Math.sin(time * 0.2) * 1.5, 3, 0, Math.PI * 2);
    context.fill();
  }
  for (const item of world.items) {
    const itemData = getItemById(item.itemId);
    const bob = item.hidden ? Math.sin(time * 0.05 + item.bob) : 0;
    drawItemIcon(context, itemData, item.x + item.w / 2, item.y + item.h / 2 + bob, time);
  }
  for (const enemy of world.enemies) renderEnemy(context, world, enemy, time);
  for (const blanket of world.blankets) {
    context.fillStyle = '#c4b5fd90';
    context.fillRect(blanket.x, blanket.y, blanket.w, blanket.h);
    context.fillStyle = '#ffffff40';
    for (let x = blanket.x + 4; x < blanket.x + blanket.w; x += 12) context.fillRect(x, blanket.y + 3, 6, 2);
  }
  for (const bomb of world.bombs) renderBomb(context, world, bomb, time);
  for (const projectile of world.projectiles) {
    const centerX = projectile.x + projectile.w / 2;
    const centerY = projectile.y + projectile.h / 2;
    if (projectile.kind === 'web') {
      context.strokeStyle = '#f8fafc';
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(centerX - 5, centerY - 5);
      context.lineTo(centerX + 5, centerY + 5);
      context.moveTo(centerX + 5, centerY - 5);
      context.lineTo(centerX - 5, centerY + 5);
      context.stroke();
    } else {
      context.fillStyle = projectile.poison ? '#84cc16' : '#fb923c';
      context.beginPath();
      context.arc(centerX, centerY, 4, 0, Math.PI * 2);
      context.fill();
    }
  }
  for (const afterimage of world.player.afterimages) renderTardigrade(context, { ...world.player, ...afterimage, dead: false, invulnerable: 0 }, time, afterimage.life / afterimage.maxLife * 0.25);
  renderTardigrade(context, world.player, time);
  for (const cloud of world.poisonClouds) {
    context.fillStyle = '#65a30d35';
    context.beginPath();
    context.arc(cloud.x, cloud.y, cloud.radius, 0, Math.PI * 2);
    context.fill();
  }
  for (const explosion of world.explosions) {
    const progress = 1 - explosion.life / explosion.maxLife;
    context.globalAlpha = 1 - progress;
    context.fillStyle = '#fb923c';
    context.beginPath();
    context.arc(explosion.x, explosion.y, explosion.radius * progress, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#fef08a';
    context.lineWidth = 3;
    context.stroke();
    context.globalAlpha = 1;
  }
  for (const debris of world.debris) {
    context.fillStyle = '#806445';
    context.fillRect(debris.x, debris.y, debris.w, debris.h);
  }
  for (const particle of world.particles) {
    context.globalAlpha = clamp(particle.life / particle.maxLife, 0, 1);
    context.fillStyle = particle.color;
    context.fillRect(particle.x, particle.y, particle.size, particle.size);
  }
  context.globalAlpha = 1;
  const exit = world.level.exit;
  context.fillStyle = world.exitActive ? '#22c55e' : '#64748b';
  context.fillRect(exit.x, exit.y, exit.w, exit.h);
  context.fillStyle = '#0f172a';
  context.fillRect(exit.x + 4, exit.y + 4, exit.w - 8, exit.h - 4);
  if (world.exitActive) {
    context.fillStyle = '#bbf7d0';
    context.beginPath();
    context.moveTo(exit.x + 6, exit.y + 8);
    context.lineTo(exit.x + 14, exit.y + 12);
    context.lineTo(exit.x + 6, exit.y + 16);
    context.fill();
  }
}

function renderDarkness(context, world, time) {
  if (!world.theme.dark) return;
  const player = world.player;
  const x = player.x + player.w / 2 - world.camera.x;
  const y = player.y + player.h / 2;
  const gradient = context.createRadialGradient(x, y, 24, x, y, 130);
  gradient.addColorStop(0, 'rgba(0,0,0,0)');
  gradient.addColorStop(0.65, 'rgba(0,0,0,0.35)');
  gradient.addColorStop(1, 'rgba(0,0,0,0.82)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  context.save();
  context.globalCompositeOperation = 'lighter';
  for (const candle of world.candles) {
    const candleX = candle.x - world.camera.x;
    const candleY = candle.y - 15;
    const glow = context.createRadialGradient(candleX, candleY, 2, candleX, candleY, 52);
    glow.addColorStop(0, 'rgba(255,200,87,0.42)');
    glow.addColorStop(1, 'rgba(255,200,87,0)');
    context.fillStyle = glow;
    context.fillRect(candleX - 52, candleY - 52, 104, 104);
  }
  context.restore();
}

export function renderWorld(context, world, time, settings = {}) {
  context.save();
  renderBackground(context, world, time);
  const shakeX = settings.shake && world.shake > 0 ? Math.sin(time * 1.7) * world.shake * 0.35 : 0;
  const shakeY = settings.shake && world.shake > 0 ? Math.cos(time * 1.3) * world.shake * 0.25 : 0;
  context.save();
  context.translate(-Math.floor(world.camera.x) + shakeX, shakeY);
  renderWorldEntities(context, world, time);
  context.restore();
  renderDarkness(context, world, time);
  if (settings.crt) {
    context.fillStyle = 'rgba(0,0,0,0.13)';
    for (let y = 0; y < VIEW_HEIGHT; y += 2) context.fillRect(0, y, VIEW_WIDTH, 1);
  }
  context.restore();
}
