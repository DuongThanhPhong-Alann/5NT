/**
 * Mobile-Bulletproof Web Audio Synthesizer Engine (iOS Safari, Android Chrome & Desktop):
 * - Auto-unlocks AudioContext on the very first touchstart / touchend / pointerdown / click / keydown gesture
 * - Plays a 1-sample silent buffer inside the gesture to unlock iOS/Android hardware audio routing
 * - Automatically starts/resumes pending background ambience once unlocked & recovers from tab switch ('interrupted')
 * - Uses a gentle DynamicsCompressorNode so phone speakers sound loud, warm, and crystal-clear!
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.compressor = null;
    this.muted = false;
    this.unlocked = false;
    this.ambienceNodes = [];
    this.ambienceTimer = null;
    this.currentMode = null;
    this.pendingMode = null;
    this._unlockBound = false;
    this._bindMobileUnlockListeners();
  }

  _bindMobileUnlockListeners() {
    if (this._unlockBound || typeof window === 'undefined') return;
    this._unlockBound = true;

    const unlockNow = () => {
      this._ensureContextAndUnlock();
    };

    // Listen to EVERY mobile gesture event synchronously (capture phase ensures unlock runs before UI handlers!)
    ['touchstart', 'touchend', 'pointerdown', 'mousedown', 'click', 'keydown'].forEach((evt) => {
      window.addEventListener(evt, unlockNow, { capture: true, passive: true });
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && this.ctx && !this.muted) {
        if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
          this.ctx.resume().catch(() => {});
        }
      }
    });
  }

  _ensureContextAndUnlock() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -16;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 4;
      this.compressor.attack.value = 0.005;
      this.compressor.release.value = 0.15;

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.62;
      this.master.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
      this.ctx.resume().then(() => {
        this._markUnlocked();
      }).catch(() => {});
    }

    // Play a 1-sample silent buffer synchronously inside gesture (CRITICAL for iOS Safari & Android WebView!)
    if (!this.unlocked) {
      try {
        const silentBuf = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = silentBuf;
        src.connect(this.ctx.destination);
        src.start(0);
      } catch {}
      if (this.ctx.state === 'running') {
        this._markUnlocked();
      }
    }
    return true;
  }

  _markUnlocked() {
    this.unlocked = true;
    if (this.pendingMode && !this.muted) {
      const mode = this.pendingMode;
      this.pendingMode = null;
      this._beginAmbienceLoop(mode);
    }
  }

  init() {
    this._ensureContextAndUnlock();
  }

  toggleMute() {
    this._ensureContextAndUnlock();
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.62, this.ctx.currentTime, 0.06);
    }
    if (!this.muted && this.pendingMode) {
      const m = this.pendingMode;
      this.pendingMode = null;
      this._beginAmbienceLoop(m);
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
    if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
      this.ctx.resume().catch(() => {});
    }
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
    if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
      this.ctx.resume().catch(() => {});
    }
    const t = this.ctx.currentTime + delay;
    const bufferSize = Math.max(128, Math.floor(this.ctx.sampleRate * duration));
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
    this.playTone({ freq: 660, endFreq: 880, type: 'triangle', duration: 0.11, gain: 0.15, attack: 0.008 });
  }

  playMagicBeamSFX(elementId = 'kim') {
    this.init();
    this.playNoiseBurst({ duration: 0.9, gain: 0.22, filterFreq: 1600, filterType: 'bandpass' });
    const base = { kim: 523, moc: 440, thuy: 392, hoa: 330, tho: 262 }[elementId] || 440;
    [1, 1.25, 1.5, 2.0].forEach((m, i) => {
      this.playTone({ freq: base * m, endFreq: base * m * 1.45, type: 'sine', duration: 0.95, gain: 0.13, attack: 0.04, delay: i * 0.06 });
    });
  }

  playTeleportChargeSFX(elementId = 'kim') {
    this.init();
    const base = { kim: 261.63, moc: 293.66, thuy: 329.63, hoa: 246.94, tho: 220 }[elementId] || 261.63;
    // 3-second ascending magical teleport circle harmonic build!
    [1, 1.25, 1.5, 2.0, 2.5, 3.0].forEach((m, i) => {
      this.playTone({
        freq: base * m,
        endFreq: base * m * 1.22,
        type: i % 2 === 0 ? 'sine' : 'triangle',
        duration: 1.05,
        gain: 0.10 + i * 0.012,
        attack: 0.08,
        delay: i * 0.42
      });
    });
    this.playNoiseBurst({ duration: 0.9, gain: 0.18, filterFreq: 2100, filterType: 'bandpass', delay: 2.2 });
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
        gain: 0.12,
        attack: 0.03,
        delay: idx * 0.055
      });
    });
  }

  playIntroCue(actId) {
    this.init();
    if (actId === 'chaos') {
      this.playTone({ freq: 72, endFreq: 48, type: 'sawtooth', duration: 2.2, gain: 0.18, attack: 0.4 });
      this.playNoiseBurst({ duration: 1.4, gain: 0.16, filterFreq: 260 });
    } else if (actId === 'stones') {
      [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this.playTone({ freq: f, type: 'sine', duration: 1.4, gain: 0.14, attack: 0.06, delay: i * 0.18 });
      });
    } else if (actId === 'clash') {
      this.playNoiseBurst({ duration: 1.2, gain: 0.30, filterFreq: 1400 });
      this.playTone({ freq: 140, endFreq: 38, type: 'triangle', duration: 1.6, gain: 0.28, attack: 0.02 });
      this.playTone({ freq: 880, endFreq: 1320, type: 'sine', duration: 1.1, gain: 0.15, attack: 0.05, delay: 0.12 });
    } else if (actId === 'scatter') {
      [440, 523.25, 659.25, 783.99, 987.77].forEach((f, i) => {
        this.playTone({ freq: f, endFreq: f * 1.35, type: 'triangle', duration: 0.85, gain: 0.13, attack: 0.04, delay: i * 0.25 });
      });
    } else if (actId === 'capital') {
      [261.63, 329.63, 392.0, 523.25, 659.25].forEach((f, i) => {
        this.playTone({ freq: f, type: 'sine', duration: 2.4, gain: 0.12, attack: 0.35, delay: i * 0.09 });
      });
    } else if (actId === 'awakening') {
      this.playTone({ freq: 110, type: 'triangle', duration: 2.0, gain: 0.15, attack: 0.25 });
      this.playTone({ freq: 659.25, type: 'sine', duration: 1.6, gain: 0.13, attack: 0.15, delay: 0.4 });
    }
  }

  playSkillSFX(elementId, tier = 1) {
    this.init();
    const boost = tier === 3 ? 1.5 : tier === 2 ? 1.2 : 1.0;
    if (elementId === 'kim') {
      this.playTone({ freq: 1200, endFreq: 420, type: 'sawtooth', duration: 0.24 * boost, gain: 0.15 * boost, attack: 0.005 });
      this.playTone({ freq: 1760, endFreq: 980, type: 'triangle', duration: 0.35 * boost, gain: 0.13, attack: 0.01, delay: 0.04 });
    } else if (elementId === 'moc') {
      [523.25, 659.25, 783.99, 1046.5].slice(0, tier + 1).forEach((f, i) => {
        this.playTone({ freq: f, type: 'sine', duration: 0.55 * boost, gain: 0.13, attack: 0.03, delay: i * 0.06 });
      });
    } else if (elementId === 'thuy') {
      this.playNoiseBurst({ duration: 0.5 * boost, gain: 0.22, filterFreq: 1800, filterType: 'bandpass' });
      this.playTone({ freq: 420, endFreq: 760, type: 'sine', duration: 0.4 * boost, gain: 0.13, attack: 0.02 });
    } else if (elementId === 'hoa') {
      this.playNoiseBurst({ duration: 0.45 * boost, gain: 0.26, filterFreq: 950, filterType: 'lowpass' });
      this.playTone({ freq: 520, endFreq: 180, type: 'sawtooth', duration: 0.35 * boost, gain: 0.14, attack: 0.01 });
    } else if (elementId === 'tho') {
      this.playTone({ freq: 135, endFreq: 42, type: 'triangle', duration: 0.5 * boost, gain: 0.28, attack: 0.008 });
      this.playNoiseBurst({ duration: 0.4 * boost, gain: 0.24, filterFreq: 380, filterType: 'lowpass' });
    }
  }

  startAmbience(mode) {
    this.init();
    this.pendingMode = mode;
    if (!this.ctx || this.ctx.state !== 'running') {
      // Mobile browser hasn't unlocked audio yet: pendingMode will launch automatically on very first tap!
      return;
    }
    this._beginAmbienceLoop(mode);
  }

  _beginAmbienceLoop(mode) {
    if (!this.ctx || this.currentMode === mode) return;
    this.stopAmbience();
    this.currentMode = mode;

    const scales = {
      intro: [220, 261.63, 329.63, 392.0, 440, 523.25],
      select: [261.63, 293.66, 329.63, 392.0, 440, 523.25, 659.25],
      capital: [293.66, 329.63, 440, 493.88, 587.33, 659.25, 880],
      kim: [329.63, 392.0, 493.88, 659.25, 783.99, 987.77],
      moc: [261.63, 329.63, 392.0, 440, 523.25, 659.25],
      thuy: [246.94, 293.66, 369.99, 440, 587.33, 739.99],
      hoa: [220, 261.63, 329.63, 349.23, 440, 523.25],
      tho: [196.0, 246.94, 293.66, 392.0, 440, 587.33]
    };
    const scale = scales[mode] || scales.capital;
    let step = 0;

    const playArp = () => {
      if (!this.ctx || this.muted || this.currentMode !== mode) return;
      if (this.ctx.state !== 'running') return;
      const base = scale[step % scale.length];
      step += (mode === 'capital' ? 2 : 1);
      this.playTone({
        freq: base,
        type: mode === 'kim' ? 'triangle' : 'sine',
        duration: mode === 'capital' ? 2.8 : 2.2,
        gain: mode === 'capital' ? 0.055 : 0.048,
        attack: 0.35
      });
      if (step % 3 === 0) {
        this.playTone({
          freq: base * 0.5,
          type: 'triangle',
          duration: 3.4,
          gain: 0.042,
          attack: 0.6
        });
      }
    };

    playArp();
    this.ambienceTimer = setInterval(playArp, mode === 'capital' ? 1950 : 1650);
  }

  // =========================================================================
  // ITEM 15: PROCEDURAL ENVIRONMENTAL SOUNDSCAPE & INTERACTIVE WORLD SFX!
  // =========================================================================
  playFootstep(surface = 'stone') {
    if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
    if (surface === 'water') {
      this.playNoiseBurst({ duration: 0.16, gain: 0.12, filterFreq: 1450, filterType: 'bandpass' });
      this.playTone({ freq: 340, endFreq: 560, type: 'sine', duration: 0.09, gain: 0.05, attack: 0.006 });
    } else if (surface === 'grass') {
      this.playNoiseBurst({ duration: 0.08, gain: 0.075, filterFreq: 2100, filterType: 'bandpass' });
    } else if (surface === 'wood') {
      this.playTone({ freq: 145, endFreq: 78, type: 'triangle', duration: 0.07, gain: 0.10, attack: 0.004 });
      this.playNoiseBurst({ duration: 0.05, gain: 0.05, filterFreq: 650, filterType: 'lowpass' });
    } else {
      // Crisp cobblestone / marble footstep
      this.playNoiseBurst({ duration: 0.055, gain: 0.07, filterFreq: 1200 + Math.random() * 250, filterType: 'bandpass' });
      this.playTone({ freq: 210 + Math.random() * 40, endFreq: 110, type: 'triangle', duration: 0.045, gain: 0.055, attack: 0.003 });
    }
  }

  playDoorSFX(opening = true) {
    this.init();
    this.playTone({ freq: opening ? 160 : 210, endFreq: opening ? 240 : 130, type: 'sawtooth', duration: 0.24, gain: 0.07, attack: 0.02 });
    this.playTone({ freq: 95, endFreq: 55, type: 'triangle', duration: 0.12, gain: 0.11, attack: 0.005, delay: opening ? 0.02 : 0.18 });
  }

  playHarvestSFX() {
    this.init();
    this.playNoiseBurst({ duration: 0.14, gain: 0.12, filterFreq: 2400, filterType: 'bandpass' });
    this.playTone({ freq: 523, endFreq: 784, type: 'sine', duration: 0.18, gain: 0.12, attack: 0.01 });
    this.playTone({ freq: 784, endFreq: 1046, type: 'triangle', duration: 0.22, gain: 0.11, attack: 0.01, delay: 0.09 });
  }

  playCoinSFX() {
    this.init();
    this.playTone({ freq: 1318, type: 'sine', duration: 0.14, gain: 0.12, attack: 0.005 });
    this.playTone({ freq: 1760, type: 'sine', duration: 0.28, gain: 0.13, attack: 0.005, delay: 0.08 });
  }

  playCookSFX() {
    this.init();
    this.playNoiseBurst({ duration: 0.45, gain: 0.14, filterFreq: 2800, filterType: 'bandpass' });
    [523, 659, 784, 1046].forEach((f, i) => {
      this.playTone({ freq: f, type: 'triangle', duration: 0.25, gain: 0.09, attack: 0.01, delay: 0.15 + i * 0.08 });
    });
  }

  playSleepChime() {
    this.init();
    [392, 329.63, 293.66, 261.63, 523.25].forEach((f, i) => {
      this.playTone({ freq: f, type: 'sine', duration: 0.7, gain: 0.10, attack: 0.05, delay: i * 0.14 });
    });
  }

  playWingFlapSFX() {
    if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
    this.playNoiseBurst({ duration: 0.22, gain: 0.10, filterFreq: 620, filterType: 'bandpass' });
    this.playTone({ freq: 240, endFreq: 420, type: 'sine', duration: 0.20, gain: 0.05, attack: 0.02 });
  }

  // Local mechanical and environmental cues. Return the interval until the
  // next pulse so distant props don't allocate Web Audio nodes every frame.
  playTransit(kind, volume) {
    const gain = volume * volume * .09;
    const noise = (filterFreq, duration, delay=0) =>
      this.playNoiseBurst({filterFreq,duration,delay,gain,filterType:'bandpass'});
    const tone = (freq,endFreq,duration,type='sine') =>
      this.playTone({freq,endFreq,duration,type,gain:gain*.64,attack:.018});
    switch (kind) {
      case 'rail': case 'thermal':
        noise(1600,.12); noise(920,.13,.12);
        tone(kind==='rail'?115:71,52,.28,'triangle');
        if(kind==='thermal') noise(355,.49);
        return .38;
      case 'wood': case 'basket':
        tone(kind==='wood'?202:135,94,.26,'triangle'); noise(640,.18);
        return kind==='wood'?1.6:.58;
      case 'water': noise(2600,1.2); noise(1230,.95,.21); return .54;
      case 'bubble': tone(450+Math.random()*160,1210,.17); noise(920,.34); return .48;
      case 'turtle': noise(580,.88); tone(134,89,.63); return 1.05;
      case 'stone': tone(90,43,.47,'triangle'); noise(230,.58); return .37;
      case 'heat': case 'lava':
        noise(204,.99); noise(kind==='heat'?1450:530,.32,.21);
        tone(64,36,.42); return .62;
      case 'forge': noise(3140,.1); tone(987,762,.26,'triangle'); return 1.7;
      case 'bell': tone(1240,1190,.65); return 1;
      case 'crystal': case 'halo':
        tone(kind==='halo'?688:1380,kind==='halo'?936:1190,1.14);
        return kind==='halo'?.77:2.1;
    }
  }

  updateEnvironmentSound({ dt, weatherId, hour, nearWater, inMarket, inNature, flying, regionId }) {
    if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
    if (!this._envTimers) {
      this._envTimers = { wind: 0.5, rain: 0.2, bird: 2.0, water: 0.8, market: 1.4, elem: 3.0 };
    }
    const tm = this._envTimers;

    // 1. Rain patter bed
    if (weatherId === 'rain') {
      tm.rain -= dt;
      if (tm.rain <= 0) {
        tm.rain = 0.26;
        this.playNoiseBurst({ duration: 0.34, gain: 0.085, filterFreq: 2400 + Math.random() * 600, filterType: 'bandpass' });
      }
    }

    // 2. Wind whoosh (stronger in Wind weather or Flying high!)
    tm.wind -= dt;
    if (tm.wind <= 0) {
      const strong = weatherId === 'wind' || flying;
      tm.wind = strong ? 0.65 : 2.6;
      this.playNoiseBurst({
        duration: strong ? 0.95 : 1.3,
        gain: strong ? 0.095 : 0.032,
        filterFreq: strong ? 560 + Math.random() * 280 : 340,
        filterType: 'bandpass'
      });
    }

    // 3. Flowing Water / Ocean Swell
    if (nearWater || regionId === 'thuy') {
      tm.water -= dt;
      if (tm.water <= 0) {
        tm.water = 0.52;
        this.playNoiseBurst({ duration: 0.62, gain: 0.068, filterFreq: 1100 + Math.random() * 350, filterType: 'bandpass' });
      }
    }

    // 4. Morning/Day Birdsong OR Night Crickets!
    if (inNature || regionId === 'moc') {
      tm.bird -= dt;
      if (tm.bird <= 0) {
        const isNight = hour < 5.5 || hour >= 19.5;
        tm.bird = isNight ? 1.8 + Math.random() * 1.4 : 2.4 + Math.random() * 2.6;
        if (!isNight && weatherId !== 'rain') {
          const base = 1750 + Math.random() * 900;
          this.playTone({ freq: base, endFreq: base * 1.28, type: 'sine', duration: 0.11, gain: 0.045, attack: 0.01 });
          this.playTone({ freq: base * 1.15, endFreq: base * 0.92, type: 'sine', duration: 0.13, gain: 0.04, attack: 0.01, delay: 0.13 });
        } else if (isNight) {
          this.playTone({ freq: 3400, endFreq: 3520, type: 'sine', duration: 0.09, gain: 0.022, attack: 0.008 });
          this.playTone({ freq: 3400, endFreq: 3520, type: 'sine', duration: 0.09, gain: 0.022, attack: 0.008, delay: 0.12 });
        }
      }
    }

    // 5. Lively Market Bustle Chimes & Murmur
    if (inMarket) {
      tm.market -= dt;
      if (tm.market <= 0) {
        tm.market = 1.45 + Math.random() * 1.5;
        this.playNoiseBurst({ duration: 0.35, gain: 0.045, filterFreq: 850, filterType: 'bandpass' });
        if (Math.random() > 0.45) {
          this.playTone({ freq: 980 + Math.random() * 420, type: 'triangle', duration: 0.16, gain: 0.032, attack: 0.01 });
        }
      }
    }

    // 6. Signature Elemental Resonance per Kingdom!
    if (regionId && regionId !== 'capital') {
      tm.elem -= dt;
      if (tm.elem <= 0) {
        tm.elem = 3.2 + Math.random() * 2.4;
        if (regionId === 'kim') {
          this.playTone({ freq: 1174, type: 'triangle', duration: 0.7, gain: 0.04, attack: 0.02 });
        } else if (regionId === 'hoa') {
          this.playTone({ freq: 68, endFreq: 50, type: 'sawtooth', duration: 1.1, gain: 0.055, attack: 0.12 });
        } else if (regionId === 'tho') {
          this.playTone({ freq: 392, endFreq: 349, type: 'sine', duration: 0.9, gain: 0.042, attack: 0.12 });
        }
      }
    }
  }
}

export const soundEngine = new SoundEngine();
