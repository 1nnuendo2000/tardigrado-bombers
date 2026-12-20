export function drawItemIcon(context, item, centerX, centerY, time = 0, scale = 1) {
  const rows = item.icon.split('/');
  const size = 7 * scale;
  const left = Math.round(centerX - size / 2);
  const top = Math.round(centerY - size / 2);
  // Power-up: alone pulsante; diamante: scintilla; oggetti comuni: opachi.
  const powerup = item.rarity === 'powerup';
  const diamond = item.id === 'diamante';

  context.save();
  if (powerup) {
    const pulse = 0.35 + 0.25 * Math.sin(time * 0.12);
    context.globalAlpha = pulse;
    context.strokeStyle = item.accent;
    context.lineWidth = scale;
    context.strokeRect(left - 2 * scale, top - 2 * scale, size + 4 * scale, size + 4 * scale);
    context.globalAlpha = 1;
  }
  if (diamond) {
    const sparkle = 0.45 + 0.55 * Math.abs(Math.sin(time * 0.09));
    context.globalAlpha = sparkle;
    context.fillStyle = '#ffffff';
    context.fillRect(left + size - 1, top - 2, scale, 3 * scale);
    context.fillRect(left + size - 2, top - 1, 3 * scale, scale);
    context.globalAlpha = 1;
  }
  for (let row = 0; row < rows.length; row += 1) {
    for (let column = 0; column < rows[row].length; column += 1) {
      const pixel = rows[row][column];
      if (pixel === '.') continue;
      if (pixel === 'o') context.fillStyle = item.color;
      else if (pixel === 'a') context.fillStyle = item.accent;
      else if (pixel === 'd') context.fillStyle = '#27221f';
      else if (pixel === 'w') context.fillStyle = '#ffffff';
      else continue;
      context.fillRect(left + column * scale, top + row * scale, scale, scale);
    }
  }
  context.restore();
}
