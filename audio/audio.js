// Web Audio API: SFX e due musiche procedurali, senza file audio esterni.
export function createAudioSystem(storage) {
  let context = null;
  let master = null;
  let sfxBus = null;
  let musicBus = null;
  let noiseBuffer = null;
  let currentTrack = null;
  let nextNoteTime = 0;
  let step = 0;

  const ensureContext = () => {
    if (context) return context;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    context = new AudioContextClass();
    master = context.createGain();
    sfxBus = context.createGain();
    musicBus = context.createGain();
    sfxBus.connect(master);
    musicBus.connect(master);
    master.connect(context.destination);
    noiseBuffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
    const channel = noiseBuffer.getChannelData(0);
    for (let index = 0; index < channel.length; index += 1) channel[index] = Math.random() * 2 - 1;
    return context;
  };

  const applyVolumes = () => {
    if (!context) return;
    const { sfx, music } = storage.data.settings;
    sfxBus.gain.setTargetAtTime(sfx, context.currentTime, 0.02);
    musicBus.gain.setTargetAtTime(music * 0.55, context.currentTime, 0.02);
    master.gain.setTargetAtTime(0.9, context.currentTime, 0.02);
  };

  const tone = (frequency, duration, options = {}) => {
    if (!context) return;
    const {
      type = 'square', volume = 0.18, when = context.currentTime,
      slide = 0, destination = sfxBus,
    } = options;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(Math.max(20, frequency), when);
    if (slide) oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, frequency + slide), when + duration);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume), when + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    oscillator.connect(gain);
    gain.connect(destination);
    oscillator.start(when);
    oscillator.stop(when + duration + 0.02);
  };

  const noise = (duration, options = {}) => {
    if (!context || !noiseBuffer) return;
    const { volume = 0.2, when = context.currentTime, frequency = 1200, destination = sfxBus } = options;
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = noiseBuffer;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(frequency, when);
    gain.gain.setValueAtTime(volume, when);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(destination);
    source.start(when);
    source.stop(when + duration);
  };

  const arpeggio = (notes, options = {}) => {
    if (!context) return;
    const { spacing = 0.055, ...toneOptions } = options;
    notes.forEach((note, index) => tone(note, 0.09, {
      ...toneOptions,
      when: context.currentTime + index * spacing,
    }));
  };

  const effects = {
    jump: () => tone(280, 0.13, { type: 'square', slide: 360 }),
    throw: () => tone(170, 0.16, { type: 'sawtooth', slide: -90 }),
    bounce: () => tone(520, 0.08, { type: 'square', slide: -220 }),
    slime: () => {
      tone(130, 0.2, { type: 'sine', slide: -60 });
      noise(0.12, { volume: 0.08, frequency: 500 });
    },
    fuse: () => noise(0.42, { volume: 0.12, frequency: 4200 }),
    explosion: () => {
      noise(0.5, { volume: 0.42, frequency: 700 });
      tone(90, 0.42, { type: 'sawtooth', slide: -55, volume: 0.28 });
    },
    enemyDie: () => tone(240, 0.2, { type: 'square', slide: -190 }),
    playerDie: () => {
      tone(420, 0.55, { type: 'sawtooth', slide: -370, volume: 0.25 });
      noise(0.35, { volume: 0.18, frequency: 900 });
    },
    itemCommon: () => arpeggio([660, 880], { type: 'sine', volume: 0.16 }),
    itemDiamond: () => arpeggio([1320, 1760, 2640], { type: 'sine', volume: 0.2, spacing: 0.07 }),
    powerup: () => arpeggio([440, 554, 659, 880], { type: 'square', volume: 0.14 }),
    poison: () => tone(95, 0.28, { type: 'sawtooth', slide: -35, volume: 0.16 }),
    hurt: () => tone(150, 0.16, { type: 'square', slide: -70 }),
    ui: () => tone(820, 0.045, { type: 'square', volume: 0.1 }),
    shield: () => arpeggio([520, 780], { type: 'triangle', volume: 0.16 }),
    switch: () => tone(330, 0.1, { type: 'square', slide: 220 }),
    plant: () => tone(220, 0.18, { type: 'sine', slide: 180 }),
    wave: () => arpeggio([330, 440, 550], { type: 'triangle', volume: 0.16 }),
  };

  const tracks = {
    menu: {
      tempo: 104,
      wave: 'triangle',
      melody: [0, 7, 12, 7, 3, 10, 12, 10, 0, 7, 15, 12, 10, 7, 3, 2],
      bass: [0, 0, -5, -5, 3, 3, -2, -2],
      root: 220,
    },
    gameplay: {
      tempo: 144,
      wave: 'square',
      melody: [0, 3, 7, 10, 12, 10, 7, 3, 0, 3, 7, 12, 15, 12, 10, 7],
      bass: [0, 0, 7, 7, 3, 3, 10, 10],
      root: 196,
    },
  };

  return {
    unlock() {
      ensureContext();
      if (context?.state === 'suspended') context.resume();
      applyVolumes();
    },
    play(name) {
      if (!context || context.state !== 'running') return;
      applyVolumes();
      effects[name]?.();
    },
    setMusic(track) {
      if (currentTrack === track) return;
      currentTrack = track;
      step = 0;
      if (context) nextNoteTime = context.currentTime + 0.05;
    },
    update() {
      if (!context || context.state !== 'running' || !currentTrack || !tracks[currentTrack]) return;
      applyVolumes();
      const track = tracks[currentTrack];
      const stepDuration = 60 / track.tempo / 2;
      if (!nextNoteTime) nextNoteTime = context.currentTime + 0.05;
      while (nextNoteTime < context.currentTime + 0.18) {
        const note = track.melody[step % track.melody.length];
        const frequency = track.root * (2 ** (note / 12));
        tone(frequency, stepDuration * 0.72, {
          type: track.wave, volume: 0.075, when: nextNoteTime, destination: musicBus,
        });
        if (step % 2 === 0) {
          const bassNote = track.bass[Math.floor(step / 2) % track.bass.length];
          tone(track.root / 2 * (2 ** (bassNote / 12)), stepDuration * 1.6, {
            type: 'triangle', volume: 0.09, when: nextNoteTime, destination: musicBus,
          });
        }
        nextNoteTime += stepDuration;
        step += 1;
      }
    },
    get ready() {
      return Boolean(context && context.state === 'running');
    },
  };
}
