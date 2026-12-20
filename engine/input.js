// Input tastiera/gamepad con stati edge-triggered e remapping persistito.
export const DEFAULT_BINDINGS = {
  left: ['ArrowLeft', 'KeyA'],
  right: ['ArrowRight', 'KeyD'],
  up: ['ArrowUp', 'KeyW'],
  down: ['ArrowDown', 'KeyS'],
  jump: ['KeyZ', 'KeyJ'],
  bomb: ['KeyX', 'KeyK'],
  pause: ['Escape', 'KeyP'],
  confirm: ['Enter', 'KeyZ', 'KeyJ'],
  cancel: ['Escape', 'KeyX', 'KeyK'],
};

export function formatKeyCode(code) {
  const names = {
    ArrowLeft: 'FRECCIA SX', ArrowRight: 'FRECCIA D', ArrowUp: 'FRECCIA SU', ArrowDown: 'FRECCIA GIÙ',
    Escape: 'ESC', Enter: 'INVIO', Space: 'SPAZIO', ShiftLeft: 'MAIUSC', ControlLeft: 'CTRL',
  };
  if (names[code]) return names[code];
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  return code.toUpperCase();
}

export function createInputManager(storage) {
  const bindings = storageMergeBindings(DEFAULT_BINDINGS, storage.data.bindings);
  const keyboardDown = new Set();
  const keyboardPressed = new Set();
  const keyboardReleased = new Set();
  const down = new Set();
  const pressed = new Set();
  const released = new Set();
  const previousGamepad = new Set();
  let remapAction = null;

  function storageMergeBindings(defaults, saved) {
    const result = {};
    for (const [action, codes] of Object.entries(defaults)) {
      result[action] = Array.isArray(saved?.[action]) && saved[action].length ? [...saved[action]] : [...codes];
    }
    return result;
  }

  function actionsForCode(code) {
    return Object.entries(bindings).filter(([, codes]) => codes.includes(code)).map(([action]) => action);
  }

  function onKeyDown(event) {
    if (remapAction) {
      event.preventDefault();
      bindings[remapAction] = [event.code];
      storage.update((data) => {
        data.bindings = JSON.parse(JSON.stringify(bindings));
      });
      remapAction = null;
      return;
    }
    const actions = actionsForCode(event.code);
    if (!actions.length) return;
    event.preventDefault();
    for (const action of actions) {
      if (!keyboardDown.has(action)) keyboardPressed.add(action);
      keyboardDown.add(action);
    }
  }

  function onKeyUp(event) {
    const actions = actionsForCode(event.code);
    for (const action of actions) {
      keyboardDown.delete(action);
      keyboardReleased.add(action);
    }
  }

  function pollGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && Array.from(pads).find((candidate) => candidate && candidate.connected);
    const current = new Set();
    if (pad) {
      const button = (index) => Boolean(pad.buttons[index]?.pressed);
      const axisX = pad.axes[0] || 0;
      const axisY = pad.axes[1] || 0;
      if (axisX < -0.45 || button(14)) current.add('left');
      if (axisX > 0.45 || button(15)) current.add('right');
      if (axisY < -0.45 || button(12)) current.add('up');
      if (axisY > 0.45 || button(13)) current.add('down');
      if (button(0)) {
        current.add('jump');
        current.add('confirm');
      }
      if (button(1) || button(2)) {
        current.add('bomb');
        current.add('cancel');
      }
      if (button(8)) current.add('cancel');
      if (button(9)) {
        current.add('pause');
        current.add('confirm');
      }
    }
    for (const action of current) {
      if (!previousGamepad.has(action)) pressed.add(action);
      down.add(action);
    }
    for (const action of previousGamepad) {
      if (!current.has(action)) released.add(action);
    }
    for (const action of current) down.add(action);
    for (const action of keyboardDown) down.add(action);
    for (const action of keyboardPressed) pressed.add(action);
    for (const action of keyboardReleased) released.add(action);
    for (const action of previousGamepad) {
      if (!current.has(action) && !keyboardDown.has(action)) down.delete(action);
    }
    previousGamepad.clear();
    for (const action of current) previousGamepad.add(action);
  }

  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => {
    keyboardDown.clear();
    down.clear();
  });

  return {
    update() {
      down.clear();
      pressed.clear();
      released.clear();
      pollGamepad();
    },
    endFrame() {
      keyboardPressed.clear();
      keyboardReleased.clear();
      pressed.clear();
      released.clear();
    },
    isDown(action) {
      return down.has(action);
    },
    wasPressed(action) {
      return pressed.has(action);
    },
    wasReleased(action) {
      return released.has(action);
    },
    anyPressed() {
      return pressed.size > 0;
    },
    beginRemap(action) {
      remapAction = action;
    },
    cancelRemap() {
      remapAction = null;
    },
    get remapAction() {
      return remapAction;
    },
    get bindings() {
      return bindings;
    },
  };
}
