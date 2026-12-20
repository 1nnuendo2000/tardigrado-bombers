// Simulazione fixed-step: fisica, bombe, AI, item, camera e meccaniche di zona.
import {
  BOMB_RULES, PHYSICS, SCORING, VIEW_WIDTH,
} from './config.js';
import {
  approach, clamp, createRng, distanceBetween, pointInRect, rectsOverlap, sign,
} from '../engine/utils.js';
import {
  createAfterimage, createBomb, createEnemy, createExplosion, createItemEntity,
  createParticle, createPlayer, createPoisonCloud, createProjectile,
} from './entities.js';
import { getEnemyType, getSurvivalEnemyOrder } from './enemies.js';
import { getItemById, getItemDropTable } from './items.js';
import { getAreaTheme, SURVIVAL_ARENA } from './levels.js';

const worldCenter = (body) => ({ x: body.x + body.w / 2, y: body.y + body.h / 2 });

const worldActivePlatforms = (world) => world.platforms.filter((platform) => platform.active && !platform.destroyed);

function worldMoveBody(world, body, options = {}) {
  const platforms = worldActivePlatforms(world);
  const previousX = body.x;
  const previousY = body.y;
  body.x += body.vx;
  for (const platform of platforms) {
    if (platform.oneWay) continue;
    if (!rectsOverlap(body, platform)) continue;
    if (body.vx > 0 && previousX + body.w <= platform.x + 3) {
      body.x = platform.x - body.w;
      body.vx = 0;
    } else if (body.vx < 0 && previousX >= platform.x + platform.w - 3) {
      body.x = platform.x + platform.w;
      body.vx = 0;
    }
  }
  body.x = clamp(body.x, 0, world.level.width - body.w);

  const previousBottom = body.y + body.h;
  body.y += body.vy;
  body.onGround = false;
  body.groundPlatform = null;
  for (const platform of platforms) {
    if (options.dropTimer > 0 && platform.oneWay) continue;
    const horizontal = body.x + body.w > platform.x + 1 && body.x < platform.x + platform.w - 1;
    if (!horizontal) continue;
    if (platform.oneWay) {
      if (body.vy >= 0 && previousBottom <= platform.y + 2 && body.y + body.h >= platform.y) {
        body.y = platform.y - body.h;
        body.vy = 0;
        body.onGround = true;
        body.groundPlatform = platform;
      }
      continue;
    }
    if (!rectsOverlap(body, platform)) continue;
    if (body.vy >= 0 && previousBottom <= platform.y + 4) {
      body.y = platform.y - body.h;
      body.vy = 0;
      body.onGround = true;
      body.groundPlatform = platform;
    } else if (body.vy < 0 && previousY >= platform.y + platform.h - 4) {
      body.y = platform.y + platform.h;
      body.vy = 0;
    }
  }
  if (body.onGround && body.groundPlatform?.conveyor) body.x += body.groundPlatform.conveyor;
  return body.groundPlatform;
}

function worldAddScore(world, points, useChain = false) {
  const chainMultiplier = useChain ? world.multiplier : 1;
  const itemMultiplier = !useChain && world.player.powerups.multiplier > 0 ? 2 : 1;
  world.score += Math.round(points * chainMultiplier * itemMultiplier);
}

function worldSpawnParticles(world, x, y, color, count = 8, speed = 2) {
  for (let index = 0; index < count; index += 1) {
    const angle = world.rng() * Math.PI * 2;
    const velocity = speed * (0.4 + world.rng());
    world.particles.push(createParticle(
      x, y, Math.cos(angle) * velocity, Math.sin(angle) * velocity - 0.5,
      color, 20 + Math.floor(world.rng() * 20), 1 + Math.floor(world.rng() * 2),
    ));
  }
}

function worldRespawnPlayer(world) {
  const player = world.player;
  player.dead = false;
  player.x = world.level.spawn.x;
  player.y = world.level.spawn.y;
  player.vx = 0;
  player.vy = 0;
  player.stun = 0;
  player.poison = 0;
  player.suffocation = 0;
  player.deathCause = null;
  const speedBonus = player.powerups.speed > 0 ? 1 : 0;
  player.powerups = {};
  player.afterimages = [];
  player.invulnerable = PHYSICS.respawnInvulnerability + speedBonus;
  player.onGround = false;
  player.groundPlatform = null;
  world.bombs = [];
  world.projectiles = [];
  world.camera.x = 0;
}

// Il contatto nemico non chiama questa funzione: solo le cause di morte consentite.
function worldDamagePlayer(world, cause, audio) {
  const player = world.player;
  if (player.dead || world.status !== 'playing') return false;
  if (player.powerups.immunity > 0) {
    if (cause === 'caduta' || cause === 'vuoto') {
      player.x = world.level.spawn.x;
      player.y = world.level.spawn.y;
      player.vy = 0;
    }
    audio.play('shield');
    return false;
  }
  if (player.powerups.shield > 0) {
    player.powerups.shield = 0;
    player.invulnerable = 30;
    audio.play('shield');
    return false;
  }
  if (player.invulnerable > 0 && cause !== 'avvelenamento' && cause !== 'soffocamento') return false;

  player.dead = true;
  player.deathCause = cause;
  player.lives -= 1;
  player.respawnTimer = 90;
  player.vx = 0;
  player.vy = 0;
  world.bombs = [];
  world.projectiles = [];
  const center = worldCenter(player);
  worldSpawnParticles(world, center.x, center.y, '#67e8f9', 18, 3);
  audio.play(cause === 'avvelenamento' ? 'poison' : 'playerDie');
  if (cause === 'ferimento') audio.play('hurt');
  if (player.lives <= 0) world.status = 'gameover';
  return true;
}

function worldApplyPoison(world, amount, audio) {
  const player = world.player;
  if (player.dead || player.powerups.immunity > 0) return;
  player.poison = clamp(player.poison + amount, 0, 100);
  audio.play('poison');
  if (player.poison >= 100) worldDamagePlayer(world, 'avvelenamento', audio);
}

function worldKillEnemy(world, enemy, audio) {
  if (enemy.dead) return;
  enemy.dead = true;
  if (world.mode === 'survival' || world.mode === 'chain') world.survival.kills += 1;
  const type = getEnemyType(enemy.type);
  const center = worldCenter(enemy);
  world.chainCount = world.chainTimer > 0 ? world.chainCount + 1 : 1;
  world.chainTimer = world.chainWindow;
  world.multiplier = Math.min(SCORING.maxMultiplier, 1 + Math.floor((world.chainCount - 1) / 2));
  worldAddScore(world, type.points, true);
  audio.play('enemyDie');
  worldSpawnParticles(world, center.x, center.y, type.color, 12, 2.4);

  if (world.rng() < 0.72) {
    const dropId = type.drop || getItemDropTable()[Math.floor(world.rng() * getItemDropTable().length)];
    world.items.push(createItemEntity(dropId, center.x, center.y, {
      vx: (world.rng() - 0.5) * 2.4, vy: -2.2,
    }));
  }
  if (type.poisonOnDeath) world.poisonClouds.push(createPoisonCloud(center.x, center.y, 18, 180));
  if (type.splitOnDeath && !enemy.noSplit) {
    for (const offset of [-12, 12]) {
      const minion = createEnemy('protozo_t1', center.x + offset, enemy.y + enemy.h, { noSplit: true });
      minion.hp = 1;
      minion.maxHp = 1;
      minion.vx = offset > 0 ? 1 : -1;
      world.enemies.push(minion);
    }
  }
}

function worldToggleSwitch(world, switchEntity, audio) {
  if (switchEntity.cooldown > 0) return;
  switchEntity.cooldown = 30;
  switchEntity.on = !switchEntity.on;
  for (const platform of world.platforms) {
    if (platform.group === switchEntity.target) platform.active = !platform.active;
  }
  audio.play('switch');
}

function worldExplodeBomb(world, bomb, audio) {
  if (bomb.exploded) return;
  bomb.exploded = true;
  const center = worldCenter(bomb);
  const radius = BOMB_RULES.explosionRadius
    * (world.player.powerups.radius > 0 ? 1.25 : 1)
    * (bomb.chain ? 1.15 : 1);
  world.explosions.push(createExplosion(center.x, center.y, radius));
  world.shake = 8;
  audio.play('explosion');

  const playerCenter = worldCenter(world.player);
  if (bomb.ownerGrace <= 0 && distanceBetween(playerCenter, center) < radius + 10) worldDamagePlayer(world, 'esplosione', audio);

  for (const enemy of world.enemies) {
    if (enemy.dead || enemy.buried || enemy.phased) continue;
    const enemyCenter = worldCenter(enemy);
    if (distanceBetween(enemyCenter, center) > radius + 12) continue;
    if (enemy.armor > 0) {
      enemy.armor -= 1;
      worldSpawnParticles(world, enemyCenter.x, enemyCenter.y, '#e5e7eb', 5, 1.5);
      continue;
    }
    enemy.hp -= 1 + (world.player.powerups.damage > 0 ? 1 : 0);
    if (enemy.hp <= 0) worldKillEnemy(world, enemy, audio);
  }

  for (const platform of world.platforms) {
    if (!platform.active || platform.destroyed || platform.plant) continue;
    const closestX = clamp(center.x, platform.x, platform.x + platform.w);
    const closestY = clamp(center.y, platform.y, platform.y + platform.h);
    if (Math.hypot(center.x - closestX, center.y - closestY) > radius) continue;
    if (platform.breakable) {
      platform.hp -= 1;
      if (platform.hp <= 0) platform.collapseTimer = 30;
    }
    if (platform.fragile) platform.collapseTimer = Math.min(platform.collapseTimer || 20, 20);
  }

  for (const switchEntity of world.switches) {
    if (distanceBetween(center, { x: switchEntity.x, y: switchEntity.y }) < radius + 12) worldToggleSwitch(world, switchEntity, audio);
  }
  for (const spot of world.plantSpots) {
    if (distanceBetween(center, spot) < radius + 24) spot.timer = 60;
  }
  for (const enemy of world.enemies) enemy.revealTimer = 120;

  for (const other of world.bombs) {
    if (other === bomb || other.exploded) continue;
    const otherCenter = worldCenter(other);
    if (distanceBetween(otherCenter, center) > radius + 16) continue;
    if (other.slime) {
      if (!other.fuseStarted) {
        other.fuseStarted = true;
        other.fuseTimer = 12;
      } else {
        other.fuseTimer = Math.min(other.fuseTimer, Math.max(6, 18 * (1 - other.slimeBoost)));
      }
      audio.play('fuse');
    } else if (bomb.chain || world.player.powerups.chain > 0) {
      worldExplodeBomb(world, other, audio);
    }
  }
}

function worldThrowBomb(world, audio) {
  const player = world.player;
  const activeBombs = world.bombs.filter((bomb) => !bomb.exploded).length;
  const maxActive = BOMB_RULES.maxActive + (player.powerups.bombCapacity > 0 ? 1 : 0);
  if (activeBombs >= maxActive || player.throwCooldown > 0) return;
  const center = worldCenter(player);
  const bomb = createBomb(center.x + player.facing * 8, center.y - 2,
    player.facing * BOMB_RULES.throwSpeedX + player.vx * 0.25,
    BOMB_RULES.throwSpeedY, {
      maxBounces: BOMB_RULES.maxBounces + (player.powerups.bounce > 0 ? BOMB_RULES.bounceBoost : 0),
      fuseDelay: BOMB_RULES.fuseDelaySeconds + (player.powerups.fuse > 0 ? 0.5 : 0),
      slimeBoost: player.powerups.slime > 0 ? 0.5 : 0.25,
      chain: player.powerups.chain > 0,
    });
  world.bombs.push(bomb);
  player.throwCooldown = Math.max(3, Math.round(BOMB_RULES.throwCooldownFrames * (player.powerups.cooldown > 0 ? 0.5 : 1)));
  audio.play('throw');
}

function worldUpdatePlayer(world, input, audio) {
  const player = world.player;
  if (input.wasPressed('jump')) player.jumpBuffer = PHYSICS.inputBufferFrames;
  if (input.wasPressed('bomb')) player.bombBuffer = PHYSICS.inputBufferFrames;
  player.jumpBuffer = Math.max(0, player.jumpBuffer - 1);
  player.bombBuffer = Math.max(0, player.bombBuffer - 1);
  player.throwCooldown = Math.max(0, player.throwCooldown - 1);
  player.invulnerable = Math.max(0, player.invulnerable - 1);
  player.dropTimer = Math.max(0, player.dropTimer - 1);

  if (player.stun > 0) {
    player.stun -= 1;
    player.vx = approach(player.vx, 0, 0.08);
  } else {
    const direction = (input.isDown('right') ? 1 : 0) - (input.isDown('left') ? 1 : 0);
    const slippery = player.onGround && player.groundPlatform?.slippery;
    const acceleration = slippery ? PHYSICS.slipperyAcceleration
      : player.onGround ? PHYSICS.playerAcceleration : PHYSICS.playerAirAcceleration;
    if (direction) {
      player.vx = approach(player.vx, direction * PHYSICS.playerSpeed, acceleration);
      player.facing = direction;
    } else {
      player.vx = approach(player.vx, 0, slippery ? PHYSICS.slipperyFriction : PHYSICS.playerFriction);
    }
    if (!player.onGround) {
      if (input.isDown('up')) player.vy -= 0.035;
      if (input.isDown('down')) player.vy += 0.055;
    }
  }

  if (player.onGround) player.coyote = PHYSICS.coyoteFrames;
  else player.coyote = Math.max(0, player.coyote - 1);

  if (player.jumpBuffer > 0) {
    if (player.onGround || player.coyote > 0) {
      if (input.isDown('down') && player.groundPlatform?.oneWay) {
        player.dropTimer = 10;
        player.y += 2;
        player.onGround = false;
        player.groundPlatform = null;
      } else {
        const jumpMultiplier = player.powerups.jump > 0 ? 1.25 : 1;
        player.vy = PHYSICS.jumpVelocity * jumpMultiplier;
        player.onGround = false;
        player.groundPlatform = null;
        player.coyote = 0;
        player.diveUsed = false;
        audio.play('jump');
      }
      player.jumpBuffer = 0;
    } else if (input.isDown('down') && !player.diveUsed) {
      player.vy = PHYSICS.diveVelocity;
      player.diveUsed = true;
      player.jumpBuffer = 0;
      audio.play('jump');
    }
  }

  player.vy = Math.min(PHYSICS.maxFallSpeed, player.vy + PHYSICS.gravity);
  worldMoveBody(world, player, { dropTimer: player.dropTimer });
  if (player.onGround && !player.dead) player.lastSafe = { x: player.x, y: player.y };
  if (player.onGround) player.diveUsed = false;

  if (player.bombBuffer > 0) {
    worldThrowBomb(world, audio);
    player.bombBuffer = 0;
  }

  if (player.powerups.speed > 0 && world.time % 3 === 0) player.afterimages.push(createAfterimage(player));
  if (player.y > world.level.height + 24) worldDamagePlayer(world, 'caduta', audio);
}

function worldUpdateBomb(world, bomb, audio) {
  if (bomb.exploded) return;
  bomb.age += 1;
  bomb.ownerGrace = Math.max(0, bomb.ownerGrace - 1);
  const center = worldCenter(bomb);

  if (!bomb.slime) {
    bomb.vy += BOMB_RULES.gravity;
    for (const gear of world.gears) {
      if (distanceBetween(center, gear) < gear.r + 12) bomb.vx += gear.dir * 0.08;
    }
    const previousX = bomb.x;
    const previousY = bomb.y;
    bomb.x += bomb.vx;
    bomb.y += bomb.vy;
    let collision = null;
    let vertical = false;
    if (bomb.x < 0 || bomb.x + bomb.w > world.level.width) {
      collision = { x: clamp(bomb.x, 0, world.level.width - bomb.w), y: bomb.y, w: 1, h: bomb.h };
      vertical = false;
    } else {
      for (const platform of worldActivePlatforms(world)) {
        if (!rectsOverlap(bomb, platform)) continue;
        if (platform.oneWay && !(bomb.vy >= 0 && previousY + bomb.h <= platform.y + 3)) continue;
        collision = platform;
        vertical = previousY + bomb.h <= platform.y + 3 || previousY >= platform.y + platform.h - 3;
        break;
      }
    }
    if (collision) {
      if (vertical) bomb.y = collision.y - bomb.h;
      else if (bomb.vx > 0) bomb.x = collision.x - bomb.w;
      else bomb.x = collision.x + collision.w;
      bomb.bounces += 1;
      if (bomb.bounces >= bomb.maxBounces) {
        bomb.slime = true;
        bomb.vx = 0;
        bomb.vy = 0;
        bomb.stuckTo = collision;
        audio.play('slime');
      } else {
        if (collision.metal) {
          if (vertical) bomb.vy = -Math.abs(bomb.vy) * 0.82;
          else bomb.vx = -bomb.vx * 0.9;
        } else if (collision.absorb) {
          bomb.vx *= 0.35;
          bomb.vy = vertical ? 0 : bomb.vy * 0.35;
        } else if (collision.bouncy) {
          bomb.vx += (center.x - (collision.x + collision.w / 2)) * 0.08;
          if (vertical) bomb.vy = -Math.abs(bomb.vy) * 0.8;
          else bomb.vx = -bomb.vx * 0.8;
        } else if (vertical) {
          bomb.vy = -Math.abs(bomb.vy) * BOMB_RULES.bounceDamping;
        } else {
          bomb.vx = -bomb.vx * 0.76;
        }
        audio.play('bounce');
      }
    }
    const conveyorSupport = worldActivePlatforms(world).find((platform) => (
      platform.conveyor &&
      bomb.x + bomb.w > platform.x &&
      bomb.x < platform.x + platform.w &&
      Math.abs(bomb.y + bomb.h - platform.y) <= 2
    ));
    if (conveyorSupport) bomb.x += conveyorSupport.conveyor;
  } else if (bomb.stuckTo?.conveyor) {
    bomb.x += bomb.stuckTo.conveyor;
  }

  for (const other of world.bombs) {
    if (other === bomb || !other.slime || other.exploded) continue;
    if (distanceBetween(worldCenter(other), center) < 16) {
      if (!other.fuseStarted) {
        other.fuseStarted = true;
        other.fuseTimer = 12;
      } else {
        other.fuseTimer = Math.min(other.fuseTimer, Math.max(6, 18 * (1 - other.slimeBoost)));
      }
    }
  }

  const seconds = bomb.age / 60;
  if (!bomb.fuseStarted && seconds >= bomb.fuseDelay) {
    bomb.fuseStarted = true;
    bomb.fuseTimer = bomb.fuseDuration * 60;
    audio.play('fuse');
  }
  if (bomb.fuseStarted) {
    bomb.fuseTimer -= 1;
    if (bomb.fuseTimer <= 0) worldExplodeBomb(world, bomb, audio);
  }
}

function worldShootEnemy(world, enemy, type, audio) {
  if (enemy.timer > 0 || enemy.buried) return;
  const center = worldCenter(enemy);
  const playerCenter = worldCenter(world.player);
  const distance = distanceBetween(center, playerCenter);
  const direction = sign(playerCenter.x - center.x) || 1;
  const shoot = (kind, vx, vy) => {
    const projectile = createProjectile(center.x, center.y, vx, vy, kind);
    if (kind === 'acid' || kind === 'poison') projectile.gravity = 0.08;
    world.projectiles.push(projectile);
  };
  if (type.attack === 'web' && distance < 190) {
    shoot('web', direction * 2.2, -0.4);
    enemy.timer = 150;
  } else if (type.attack === 'webVolley' && distance < 210) {
    shoot('web', direction * 2.4, -1.1);
    shoot('web', direction * 2.4, 0);
    shoot('web', direction * 2.4, 1.1);
    enemy.timer = 180;
  } else if (type.attack === 'acid' && distance < 220) {
    shoot('acid', direction * 1.8, -1.6);
    enemy.timer = 150;
  } else if (type.attack === 'spore' && distance < 200) {
    shoot('spore', direction * 1.4, -2.2);
    enemy.timer = 170;
  } else if (type.attack === 'sporeVolley' && distance < 220) {
    shoot('spore', direction * 1.2, -2.5);
    shoot('spore', direction * 1.8, -1.8);
    shoot('spore', direction * 2.2, -1.1);
    enemy.timer = 210;
  } else if (type.attack === 'poisonSpit' && distance < 180) {
    shoot('poison', direction * 1.7, -1.3);
    enemy.timer = 160;
  } else if (type.behavior === 'ambush' && distance < 56) {
    world.poisonClouds.push(createPoisonCloud(center.x, center.y, 16, 150));
    enemy.timer = 180;
  } else if (['web', 'webVolley', 'acid', 'spore', 'sporeVolley', 'poisonSpit'].includes(type.attack)) {
    enemy.timer = 30;
  }
  if (enemy.timer === 0 && !['web', 'webVolley', 'acid', 'spore', 'sporeVolley', 'poisonSpit'].includes(type.attack)) enemy.timer = 60;
  if (type.attack !== 'none') audio.play('ui');
}

function worldUpdateEnemy(world, enemy, audio) {
  if (enemy.dead) return;
  const type = getEnemyType(enemy.type);
  const player = world.player;
  const speedFactor = player.powerups.speed > 0 ? 0.5 : 1;
  const speed = type.speed * speedFactor;
  enemy.timer -= 1;
  enemy.dropTimer = Math.max(0, (enemy.dropTimer || 0) - 1);
  enemy.revealTimer = Math.max(0, (enemy.revealTimer || 0) - 1);

  if (type.phased) {
    enemy.phaseTimer -= 1;
    if (enemy.phaseTimer <= 0) {
      enemy.phased = !enemy.phased;
      enemy.phaseTimer = enemy.phased ? 120 : 90;
    }
  }
  const center = worldCenter(enemy);
  enemy.hidden = !enemy.revealTimer && world.blankets.some((blanket) => pointInRect(center.x, center.y, blanket))
    && distanceBetween(center, worldCenter(player)) > 42;

  if (type.behavior === 'burrow') {
    if (enemy.buried) {
      if (enemy.timer <= 0) {
        enemy.buried = false;
        enemy.x = player.x;
        enemy.y = player.y - enemy.h;
        enemy.vy = -2;
        enemy.timer = 180;
      }
      return;
    }
    if (enemy.timer <= 0) {
      enemy.buried = true;
      enemy.timer = 90;
      return;
    }
  }

  if (type.flying) {
    const playerCenter = worldCenter(player);
    enemy.vx = approach(enemy.vx, sign(playerCenter.x - center.x) * speed, 0.05);
    enemy.vy = approach(enemy.vy, clamp((playerCenter.y - center.y) * 0.02, -0.8, 0.8) + Math.sin(world.time * 0.05) * 0.3, 0.05);
    enemy.x += enemy.vx;
    enemy.y += enemy.vy;
    enemy.x = clamp(enemy.x, 0, world.level.width - enemy.w);
    enemy.y = clamp(enemy.y, 16, 176);
  } else {
    if (!type.stationary) {
      if (['hop', 'fastHop', 'powerHop', 'toxicHop', 'phaseHop'].includes(type.behavior)) {
        if (enemy.onGround && enemy.timer <= 0) {
          const power = type.behavior === 'powerHop' || type.behavior === 'toxicHop' ? -5.8 : -4.6;
          enemy.vy = power;
          enemy.vx = sign(worldCenter(player).x - center.x) * Math.max(0.8, speed);
          enemy.timer = type.behavior === 'fastHop' ? 45 : 70;
          enemy.onGround = false;
        }
      } else if (type.behavior === 'spiderDrop' && worldCenter(player).y > center.y + 20 && enemy.timer <= 0) {
        enemy.dropTimer = 10;
        enemy.y += 2;
        enemy.onGround = false;
        enemy.vy = 2.2;
        enemy.timer = 90;
      } else if (!['webShot', 'webVolley', 'sporeShot', 'venomSpores'].includes(type.behavior)) {
        const directionToPlayer = sign(worldCenter(player).x - center.x) || enemy.dir;
        if (type.behavior === 'ooze' || type.behavior === 'bigOoze' || type.behavior === 'splitPoison') enemy.dir = directionToPlayer;
        enemy.vx = enemy.dir * speed;
        if (enemy.onGround) {
          const aheadX = enemy.dir > 0 ? enemy.x + enemy.w + 4 : enemy.x - 4;
          const aheadY = enemy.y + enemy.h + 4;
          const groundAhead = worldActivePlatforms(world).some((platform) => pointInRect(aheadX, aheadY, platform));
          if (!groundAhead) enemy.dir *= -1;
        }
      } else {
        enemy.vx = 0;
      }
    } else {
      enemy.vx = 0;
    }
    if (!type.stationary) enemy.vy = Math.min(PHYSICS.maxFallSpeed, enemy.vy + PHYSICS.gravity);
    worldMoveBody(world, enemy, { dropTimer: enemy.dropTimer || 0 });
  }

  if (type.behavior === 'toxicHop' && !enemy.onGround && world.time % 12 === 0) {
    world.poisonClouds.push(createPoisonCloud(center.x, center.y + 8, 8, 60));
  }
  worldShootEnemy(world, enemy, type, audio);
  if (enemy.y > world.level.height + 24) worldKillEnemy(world, enemy, audio);
}

function worldUpdateProjectile(world, projectile, audio) {
  if (projectile.dead) return;
  projectile.life -= 1;
  projectile.vy += projectile.gravity;
  projectile.x += projectile.vx;
  projectile.y += projectile.vy;
  if (projectile.life <= 0 || projectile.y > world.level.height + 20) {
    projectile.dead = true;
    return;
  }
  if (worldActivePlatforms(world).some((platform) => rectsOverlap(projectile, platform))) {
    projectile.dead = true;
    return;
  }
  if (rectsOverlap(projectile, world.player)) {
    projectile.dead = true;
    if (projectile.poison) worldApplyPoison(world, 34, audio);
    else worldDamagePlayer(world, 'ferimento', audio);
  }
}

function worldApplyItem(world, entity, audio) {
  if (entity.collected) return;
  const item = getItemById(entity.itemId);
  const player = world.player;
  const effect = item.effect;
  entity.collected = true;
  if (entity.hidden) world.hiddenCollected = true;
  if (effect.type === 'score') worldAddScore(world, effect.points);
  else if (effect.type === 'shield') player.powerups.shield = Math.max(player.powerups.shield || 0, effect.duration);
  else if (effect.type === 'multiplier') player.powerups.multiplier = Math.max(player.powerups.multiplier || 0, effect.duration);
  else if (effect.type === 'mixed') {
    worldAddScore(world, effect.points || 250);
    player.powerups.immunity = Math.max(player.powerups.immunity || 0, 120);
    player.powerups.shield = Math.max(player.powerups.shield || 0, effect.duration);
  } else {
    player.powerups[effect.type] = Math.max(player.powerups[effect.type] || 0, effect.duration);
  }
  if (item.points && effect.type !== 'score') worldAddScore(world, item.points);
  audio.play(item.rarity === 'prezioso' ? 'itemDiamond' : item.rarity === 'powerup' ? 'powerup' : 'itemCommon');
  const center = worldCenter(entity);
  worldSpawnParticles(world, center.x, center.y, item.accent, item.rarity === 'prezioso' ? 18 : 8, 1.8);
}

function worldUpdateItem(world, entity) {
  if (entity.collected) return;
  if (!entity.hidden) {
    entity.life -= 1;
    entity.vy = Math.min(PHYSICS.maxFallSpeed, entity.vy + PHYSICS.gravity);
    worldMoveBody(world, entity);
    if (entity.life <= 0) entity.collected = true;
  }
  if (!entity.collected && rectsOverlap(entity, world.player)) worldApplyItem(world, entity, world.audio);
}

// Dead-zone orizzontale: la camera si ferma quando il giocatore e al centro.
function worldUpdateCamera(world) {
  const player = world.player;
  const centerX = player.x + player.w / 2;
  const screenX = centerX - world.camera.x;
  const deadLeft = 96;
  const deadRight = VIEW_WIDTH - 96;
  let target = world.camera.x;
  if (screenX < deadLeft) target = centerX - deadLeft;
  else if (screenX > deadRight) target = centerX - deadRight;
  world.camera.x = clamp(target, 0, world.level.width - VIEW_WIDTH);
}

function worldUpdateSurvival(world, audio) {
  if (world.mode !== 'survival' && world.mode !== 'chain') return;
  const survival = world.survival;
  survival.spawnTimer -= 1;
  const alive = world.enemies.filter((enemy) => !enemy.dead).length;
  const maximum = world.mode === 'chain' ? 8 : 10;
  if (survival.spawnTimer <= 0 && alive < maximum) {
    const order = getSurvivalEnemyOrder();
    const typeId = order[survival.spawned % order.length];
    const x = survival.spawned % 2 === 0 ? 70 + (survival.spawned * 37) % 360 : 470 - (survival.spawned * 29) % 360;
    const enemy = createEnemy(typeId, x, 200);
    world.enemies.push(enemy);
    survival.spawned += 1;
    survival.spawnTimer = Math.max(45, 150 - survival.wave * 6);
  }
  const nextWave = Math.floor(survival.kills / 5) + 1;
  if (nextWave > survival.wave) {
    survival.wave = nextWave;
    audio.play('wave');
  }
}

export function createWorld(level, mode = 'campaign') {
  const source = mode === 'survival' || mode === 'chain' ? SURVIVAL_ARENA : level;
  const world = {
    level: source,
    mode,
    theme: getAreaTheme(source.area),
    player: createPlayer(source.spawn.x, source.spawn.y),
    platforms: source.platforms.map((platform) => ({
      ...platform, active: !platform.inactive, destroyed: false, collapseTimer: 0, hp: platform.hp || 2,
    })),
    enemies: source.enemies.map((enemy) => createEnemy(enemy.type, enemy.x, enemy.feetY)),
    bombs: [], projectiles: [], particles: [], explosions: [], poisonClouds: [], debris: [],
    items: source.hidden ? [createItemEntity(source.hidden.item, source.hidden.x, source.hidden.y, { hidden: true })] : [],
    traps: source.traps.map((trap) => ({ ...trap })),
    airless: source.airless.map((zone) => ({ ...zone })),
    candles: source.candles.map((candle) => ({ ...candle })),
    blankets: source.blankets.map((blanket) => ({ ...blanket })),
    gears: source.gears.map((gear) => ({ ...gear })),
    switches: source.switches.map((switchEntity) => ({ w: 12, h: 16, cooldown: 0, on: false, ...switchEntity })),
    plantSpots: [],
    camera: { x: 0 },
    score: 0, chainCount: 0, chainTimer: 0, multiplier: 1,
    chainWindow: mode === 'chain' ? 90 : SCORING.chainWindowFrames,
    time: 0, status: 'playing', exitActive: false, hiddenCollected: false,
    shake: 0, rng: createRng((source.id || 1) * 997 + 17),
    survival: { wave: 1, spawnTimer: 90, spawned: 0, kills: 0 },
    audio: null,
  };
  const plantPlatforms = source.plantSpots.map((spot) => ({
    x: spot.x - 6, y: spot.y, w: 12, h: 0, oneWay: true, plant: true, active: false, destroyed: false,
  }));
  world.platforms.push(...plantPlatforms);
  world.plantSpots = source.plantSpots.map((spot, index) => ({
    ...spot, growth: 0, timer: 0, platform: plantPlatforms[index],
  }));
  return world;
}

export function continueWorld(world) {
  world.player.lives = PHYSICS.startingLives;
  world.player.dead = false;
  world.status = 'playing';
  worldRespawnPlayer(world);
}

export function updateWorld(world, input, audio) {
  if (world.status !== 'playing') return;
  world.audio = audio;
  world.time += 1;
  world.shake = Math.max(0, world.shake - 0.5);
  world.chainTimer = Math.max(0, world.chainTimer - 1);
  if (world.chainTimer === 0) {
    world.chainCount = 0;
    world.multiplier = 1;
  }
  for (const [effect, frames] of Object.entries(world.player.powerups)) {
    if (frames <= 1) delete world.player.powerups[effect];
    else world.player.powerups[effect] = frames - 1;
  }
  for (const afterimage of world.player.afterimages) afterimage.life -= 1;
  world.player.afterimages = world.player.afterimages.filter((afterimage) => afterimage.life > 0);

  if (world.player.dead) {
    world.player.respawnTimer -= 1;
    if (world.player.respawnTimer <= 0 && world.status === 'playing') worldRespawnPlayer(world);
  } else {
    worldUpdatePlayer(world, input, audio);
  }

  for (const platform of world.platforms) {
    if (platform.collapseTimer > 0) {
      platform.collapseTimer -= 1;
      if (platform.collapseTimer === 0) {
        platform.destroyed = true;
        platform.active = false;
        world.debris.push({ x: platform.x, y: platform.y, w: platform.w, h: Math.min(platform.h, 12), vy: 1.5, life: 150 });
      }
    }
  }
  for (const debris of world.debris) {
    debris.life -= 1;
    debris.vy += PHYSICS.gravity;
    debris.y += debris.vy;
    if (debris.vy > 0 && rectsOverlap(debris, world.player)) worldDamagePlayer(world, 'schiacciamento', audio);
  }
  world.debris = world.debris.filter((debris) => debris.life > 0 && debris.y < world.level.height + 30);

  for (const spot of world.plantSpots) {
    if (spot.timer > 0) {
      spot.timer -= 1;
      if (spot.timer === 0 && spot.growth < 3) {
        spot.growth += 1;
        spot.platform.active = true;
        spot.platform.h = spot.growth * 12;
        spot.platform.y = spot.y - spot.platform.h;
        audio.play('plant');
      }
    }
  }
  for (const switchEntity of world.switches) switchEntity.cooldown = Math.max(0, switchEntity.cooldown - 1);

  for (const bomb of world.bombs) worldUpdateBomb(world, bomb, audio);
  world.bombs = world.bombs.filter((bomb) => !bomb.exploded);
  for (const enemy of world.enemies) worldUpdateEnemy(world, enemy, audio);
  for (const projectile of world.projectiles) worldUpdateProjectile(world, projectile, audio);
  world.projectiles = world.projectiles.filter((projectile) => !projectile.dead);
  for (const item of world.items) worldUpdateItem(world, item);
  world.items = world.items.filter((item) => !item.collected);

  for (const cloud of world.poisonClouds) {
    cloud.life -= 1;
    cloud.tick = (cloud.tick || 0) + 1;
    if (cloud.tick % 20 === 0 && distanceBetween(worldCenter(cloud), worldCenter(world.player)) < cloud.radius + 8) {
      worldApplyPoison(world, 12, audio);
    }
  }
  world.poisonClouds = world.poisonClouds.filter((cloud) => cloud.life > 0);
  for (const particle of world.particles) {
    particle.life -= 1;
    particle.vy += particle.gravity;
    particle.x += particle.vx;
    particle.y += particle.vy;
  }
  world.particles = world.particles.filter((particle) => particle.life > 0);
  for (const explosion of world.explosions) explosion.life -= 1;
  world.explosions = world.explosions.filter((explosion) => explosion.life > 0);

  if (!world.player.dead) {
    for (const enemy of world.enemies) {
      if (enemy.dead || enemy.buried) continue;
      if (!rectsOverlap(world.player, enemy) || world.player.stun > 0) continue;
      const direction = sign(worldCenter(world.player).x - worldCenter(enemy).x) || 1;
      world.player.vx = direction * 3;
      world.player.vy = -2;
      world.player.stun = PHYSICS.contactStunFrames;
      audio.play('hurt');
    }
    for (const switchEntity of world.switches) {
      const touching = rectsOverlap(world.player, switchEntity);
      if (touching && !switchEntity.playerInside) worldToggleSwitch(world, switchEntity, audio);
      switchEntity.playerInside = touching;
    }
    for (const trap of world.traps) {
      if (rectsOverlap(world.player, trap)) worldDamagePlayer(world, 'trappola', audio);
    }
    const inAirless = world.airless.some((zone) => rectsOverlap(world.player, zone));
    if (inAirless && world.player.powerups.immunity <= 0) {
      world.player.suffocation += 1;
      if (world.player.suffocation >= 180) worldDamagePlayer(world, 'soffocamento', audio);
    } else {
      world.player.suffocation = Math.max(0, world.player.suffocation - 2);
    }
    if (world.player.poison > 0) world.player.poison = Math.max(0, world.player.poison - 0.5);
  }

  for (const gear of world.gears) {
    for (const body of [...world.enemies, ...world.bombs]) {
      if (body.dead || body.exploded || body.buried) continue;
      if (distanceBetween(worldCenter(body), gear) < gear.r + 12) body.vx += gear.dir * 0.06;
    }
  }

  worldUpdateSurvival(world, audio);
  if (world.level.winCondition === 'eliminazione') world.exitActive = world.enemies.every((enemy) => enemy.dead);
  if (world.level.winCondition === 'raccolta') world.exitActive = world.hiddenCollected;
  if (world.level.winCondition === 'sopravvivenza' && (world.mode === 'campaign' || world.mode === 'timeAttack')) world.exitActive = world.time >= world.level.targetTime;
  if (!world.player.dead && world.exitActive && rectsOverlap(world.player, world.level.exit)) {
    world.status = 'won';
    audio.play('wave');
  }
  worldUpdateCamera(world);
}
