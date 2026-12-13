class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.ambienceNodes = [];
    this.ambienceTimer = null;
    this.currentMode = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.42;
    this.master.connect(this.ctx.destination);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.42, this.ctx.currentTime, 0.08);
    }
    return this.muted;
  }

  stopAmbience() {
    if (this.ambienceTimer) {
      clearInterval(this.ambienceTimer);
      this.ambienceTimer = null;
    }
    this.ambienceNodes.forEach((n) => {
      try {
        n.stop?.();
        n.disconnect?.();
      } catch {}
    });
    this.ambienceNodes = [];
    this.currentMode = null;
  }

  playTone({ freq = 440, type = 'sine', duration = 0.4, gain = 0.18, attack = 0.02, endFreq = null, delay = 0 }) {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + duration);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + duration + 0.05);
  }

  playNoiseBurst({ duration = 0.35, gain = 0.16, filterFreq = 800, filterType = 'lowpass', delay = 0 }) {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.ctx.currentTime + delay;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, t);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    noise.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    noise.start(t);
  }

  playUIClick() {
    this.init();
    this.playTone({ freq: 660, endFreq: 880, type: 'triangle', duration: 0.11, gain: 0.11, attack: 0.008 });
  }

  playElementSelect(elementId) {
    this.init();
    const chords = {
      kim: [523.25, 659.25, 783.99, 1046.5],
      moc: [440, 554.37, 659.25, 880],
      thuy: [392, 493.88, 587.33, 783.99],
      hoa: [329.63, 440, 523.25, 659.25],
      tho: [261.63, 329.63, 392, 523.25]
    };
    const notes = chords[elementId] || chords.kim;
    notes.forEach((f, idx) => {
      this.playTone({
        freq: f,
        type: elementId === 'tho' ? 'triangle' : 'sine',
        duration: 0.65,
        gain: 0.09,
        attack: 0.03,
        delay: idx * 0.055
      });
    });
  }

  playIntroCue(actId) {
    this.init();
    if (actId === 'chaos') {
      this.playTone({ freq: 72, endFreq: 48, type: 'sawtooth', duration: 2.2, gain: 0.14, attack: 0.4 });
      this.playNoiseBurst({ duration: 1.4, gain: 0.12, filterFreq: 260 });
    } else if (actId === 'stones') {
      [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this.playTone({ freq: f, type: 'sine', duration: 1.4, gain: 0.11, attack: 0.06, delay: i * 0.18 });
      });
    } else if (actId === 'clash') {
      this.playNoiseBurst({ duration: 1.2, gain: 0.28, filterFreq: 1400 });
      this.playTone({ freq: 140, endFreq: 38, type: 'triangle', duration: 1.6, gain: 0.25, attack: 0.02 });
      this.playTone({ freq: 880, endFreq: 1320, type: 'sine', duration: 1.1, gain: 0.12, attack: 0.05, delay: 0.12 });
    } else if (actId === 'scatter') {
      [440, 523.25, 659.25, 783.99, 987.77].forEach((f, i) => {
        this.playTone({ freq: f, endFreq: f * 1.35, type: 'triangle', duration: 0.85, gain: 0.1, attack: 0.04, delay: i * 0.25 });
      });
    } else if (actId === 'capital') {
      [261.63, 329.63, 392.0, 523.25, 659.25].forEach((f, i) => {
        this.playTone({ freq: f, type: 'sine', duration: 2.4, gain: 0.09, attack: 0.35, delay: i * 0.09 });
      });
    } else if (actId === 'awakening') {
      this.playTone({ freq: 110, type: 'triangle', duration: 2.0, gain: 0.12, attack: 0.25 });
      this.playTone({ freq: 659.25, type: 'sine', duration: 1.6, gain: 0.1, attack: 0.15, delay: 0.4 });
    }
  }

  playSkillSFX(elementId, tier = 1) {
    this.init();
    const boost = tier === 3 ? 1.5 : tier === 2 ? 1.2 : 1.0;
    if (elementId === 'kim') {
      this.playTone({ freq: 1200, endFreq: 420, type: 'sawtooth', duration: 0.24 * boost, gain: 0.12 * boost, attack: 0.005 });
      this.playTone({ freq: 1760, endFreq: 980, type: 'triangle', duration: 0.35 * boost, gain: 0.1, attack: 0.01, delay: 0.04 });
    } else if (elementId === 'moc') {
      [523.25, 659.25, 783.99, 1046.5].slice(0, tier + 1).forEach((f, i) => {
        this.playTone({ freq: f, type: 'sine', duration: 0.55 * boost, gain: 0.1, attack: 0.03, delay: i * 0.06 });
      });
    } else if (elementId === 'thuy') {
      this.playNoiseBurst({ duration: 0.5 * boost, gain: 0.18, filterFreq: 1800, filterType: 'bandpass' });
      this.playTone({ freq: 420, endFreq: 760, type: 'sine', duration: 0.4 * boost, gain: 0.1, attack: 0.02 });
    } else if (elementId === 'hoa') {
      this.playNoiseBurst({ duration: 0.45 * boost, gain: 0.22, filterFreq: 950, filterType: 'lowpass' });
      this.playTone({ freq: 520, endFreq: 180, type: 'sawtooth', duration: 0.35 * boost, gain: 0.11, attack: 0.01 });
    } else if (elementId === 'tho') {
      this.playTone({ freq: 135, endFreq: 42, type: 'triangle', duration: 0.5 * boost, gain: 0.24, attack: 0.008 });
      this.playNoiseBurst({ duration: 0.4 * boost, gain: 0.2, filterFreq: 380, filterType: 'lowpass' });
    }
  }

  startAmbience(mode) {
    this.init();
    if (!this.ctx || this.currentMode === mode) return;
    this.stopAmbience();
    this.currentMode = mode;

    const scales = {
      intro: [220, 261.63, 329.63, 392.0, 440, 523.25],
      select: [261.63, 293.66, 329.63, 392.0, 440, 523.25, 659.25],
      capital: [293.66, 329.63, 440, 493.88, 587.33, 659.25, 880]
    };
    const scale = scales[mode] || scales.capital;
    let step = 0;

    const playArp = () => {
      if (!this.ctx || this.muted || this.currentMode !== mode) return;
      const base = scale[step % scale.length];
      step += (mode === 'capital' ? 2 : 1);
      this.playTone({
        freq: base,
        type: 'sine',
        duration: mode === 'capital' ? 2.8 : 2.1,
        gain: mode === 'capital' ? 0.048 : 0.04,
        attack: 0.35
      });
      if (step % 3 === 0) {
        this.playTone({
          freq: base * 0.5,
          type: 'triangle',
          duration: 3.4,
          gain: 0.032,
          attack: 0.6
        });
      }
    };

    playArp();
    this.ambienceTimer = setInterval(playArp, mode === 'capital' ? 1900 : 1550);
  }
}

export const soundEngine = new SoundEngine();
