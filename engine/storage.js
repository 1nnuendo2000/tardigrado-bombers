const STORAGE_DEFAULTS = {
  highScore: 0,
  settings: {
    sfx: 0.8,
    music: 0.45,
    shake: true,
    crt: false,
  },
  progress: {
    unlocked: 1,
    completed: [],
  },
  records: {
    timeAttack: {},
    survival: 0,
    chain: 0,
  },
  bindings: {},
};

const storageClone = (value) => JSON.parse(JSON.stringify(value));

const storageMerge = (base, saved) => {
  if (!saved || typeof saved !== 'object') return storageClone(base);
  const result = Array.isArray(base) ? [...base] : { ...base };
  for (const [key, value] of Object.entries(saved)) {
    if (value && typeof value === 'object' && !Array.isArray(value) && base[key] && typeof base[key] === 'object') {
      result[key] = storageMerge(base[key], value);
    } else {
      result[key] = value;
    }
  }
  return result;
};

export function createStorage(key = 'tardigrado-bombers-v1') {
  let memory = null;
  let available = true;
  try {
    const probe = `${key}-probe`;
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
  } catch {
    available = false;
  }

  const read = () => {
    try {
      const raw = available ? localStorage.getItem(key) : memory;
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  let data = storageMerge(STORAGE_DEFAULTS, read());

  const save = () => {
    const raw = JSON.stringify(data);
    if (available) {
      try {
        localStorage.setItem(key, raw);
      } catch {
        available = false;
        memory = raw;
      }
    } else {
      memory = raw;
    }
  };

  return {
    get data() {
      return data;
    },
    save,
    update(mutator) {
      mutator(data);
      save();
    },
    reset() {
      data = storageClone(STORAGE_DEFAULTS);
      save();
    },
  };
}
