export const PIXEL_GLYPHS = {
  A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30],
  C: [14, 17, 16, 16, 16, 17, 14], D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31], F: [31, 16, 16, 30, 16, 16, 16],
  G: [14, 17, 16, 23, 17, 17, 15], H: [17, 17, 17, 31, 17, 17, 17],
  I: [14, 4, 4, 4, 4, 4, 14], J: [7, 2, 2, 2, 18, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17], N: [17, 25, 21, 19, 17, 17, 17],
  O: [14, 17, 17, 17, 17, 17, 14], P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4],
  W: [17, 17, 17, 21, 21, 21, 10], X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4], Z: [31, 1, 2, 4, 8, 16, 31],
  0: [14, 17, 19, 21, 25, 17, 14], 1: [4, 12, 4, 4, 4, 4, 14],
  2: [14, 17, 1, 2, 4, 8, 31], 3: [30, 1, 1, 14, 1, 1, 30],
  4: [2, 6, 10, 18, 31, 2, 2], 5: [31, 16, 16, 30, 1, 1, 30],
  6: [14, 16, 16, 30, 17, 17, 14], 7: [31, 1, 2, 4, 8, 8, 8],
  8: [14, 17, 17, 14, 17, 17, 14], 9: [14, 17, 17, 15, 1, 1, 14],
  ' ': [0, 0, 0, 0, 0, 0, 0], '.': [0, 0, 0, 0, 0, 12, 12],
  ',': [0, 0, 0, 0, 12, 4, 8], ':': [0, 12, 12, 0, 12, 12, 0],
  ';': [0, 12, 12, 0, 12, 4, 8], '!': [4, 4, 4, 4, 4, 0, 4],
  '?': [14, 17, 1, 2, 4, 0, 4], "'": [4, 4, 8, 0, 0, 0, 0],
  '"': [10, 10, 0, 0, 0, 0, 0], '-': [0, 0, 0, 31, 0, 0, 0],
  '+': [0, 4, 4, 31, 4, 4, 0], '/': [1, 2, 2, 4, 8, 8, 16],
  '\\': [16, 8, 8, 4, 2, 2, 1], '(': [2, 4, 8, 8, 8, 4, 2],
  ')': [8, 4, 2, 2, 2, 4, 8], '[': [14, 8, 8, 8, 8, 8, 14],
  ']': [14, 2, 2, 2, 2, 2, 14], '<': [2, 4, 8, 16, 8, 4, 2],
  '>': [8, 4, 2, 1, 2, 4, 8], '=': [0, 0, 31, 0, 31, 0, 0],
  '*': [0, 21, 14, 31, 14, 21, 0], '%': [17, 1, 2, 4, 8, 16, 17],
  '#': [10, 31, 10, 10, 31, 10, 0], '&': [12, 18, 20, 8, 21, 18, 13],
  '@': [14, 17, 23, 21, 23, 16, 14], _: [0, 0, 0, 0, 0, 0, 31],
  '|': [4, 4, 4, 4, 4, 4, 4], '^': [4, 10, 17, 0, 0, 0, 0],
  '~': [0, 0, 9, 22, 0, 0, 0, 0],
};

const PIXEL_ACCENTS = { À: 'A', È: 'E', É: 'E', Ì: 'I', Ò: 'O', Ù: 'U' };

export function measurePixelText(text, scale = 1) {
  const length = String(text).length;
  return length ? (length * 6 - 1) * scale : 0;
}

export function drawPixelText(context, text, x, y, options = {}) {
  const { color = '#ffffff', scale = 1, align = 'left', shadow = null } = options;
  const value = String(text).toUpperCase();
  const width = measurePixelText(value, scale);
  let startX = x;
  if (align === 'center') startX -= Math.floor(width / 2);
  if (align === 'right') startX -= width;
  if (shadow) drawPixelText(context, value, startX + scale, y + scale, { color: shadow, scale, align: 'left' });
  context.fillStyle = color;
  let cursor = startX;
  for (const rawCharacter of value) {
    const accented = PIXEL_ACCENTS[rawCharacter];
    const character = accented || rawCharacter;
    const glyph = PIXEL_GLYPHS[character] || PIXEL_GLYPHS['?'];
    for (let row = 0; row < 7; row += 1) {
      const bits = glyph[row];
      for (let column = 0; column < 5; column += 1) {
        if (bits & (1 << (4 - column))) {
          context.fillRect(cursor + column * scale, y + row * scale, scale, scale);
        }
      }
    }
    if (accented) {
      context.fillRect(cursor + scale, y - scale, scale, scale);
      context.fillRect(cursor + 3 * scale, y - scale, scale, scale);
    }
    cursor += 6 * scale;
  }
}
