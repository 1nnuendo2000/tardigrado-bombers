// Loop a timestep fisso: update a 60 Hz, render con requestAnimationFrame.
export function createFixedLoop(update, render, framesPerSecond = 60) {
  const stepMilliseconds = 1000 / framesPerSecond;
  let previousTime = 0;
  let accumulator = 0;
  let animationFrame = 0;
  let running = false;

  const frame = (time) => {
    if (!running) return;
    if (!previousTime) previousTime = time;
    const elapsed = Math.min(250, time - previousTime);
    previousTime = time;
    accumulator += elapsed;
    while (accumulator >= stepMilliseconds) {
      update(stepMilliseconds / 1000);
      accumulator -= stepMilliseconds;
    }
    render(accumulator / stepMilliseconds);
    animationFrame = requestAnimationFrame(frame);
  };

  return {
    start() {
      if (running) return;
      running = true;
      previousTime = 0;
      accumulator = 0;
      animationFrame = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(animationFrame);
    },
    get running() {
      return running;
    },
  };
}
