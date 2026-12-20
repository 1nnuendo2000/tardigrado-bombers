export function createCanvasScaler(canvas, width = 384, height = 224) {
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { alpha: false });
  context.imageSmoothingEnabled = false;

  const resize = () => {
    const scale = Math.min(window.innerWidth / width, window.innerHeight / height);
    canvas.style.width = `${Math.max(1, Math.floor(width * scale))}px`;
    canvas.style.height = `${Math.max(1, Math.floor(height * scale))}px`;
    context.imageSmoothingEnabled = false;
  };

  window.addEventListener('resize', resize);
  resize();
  return { context, resize };
}
