/* ==========================================================================
   SinHoLab v2.0 — Real CC0 Sample Audio Engine + Warm Procedural Fallback
   Uses local CC0 Freesound MP3s in assets/sfx/ decoded once into AudioBuffers
   for crisp, natural, low-latency playback with zero main-thread stutter.
   ========================================================================== */

const LabAudio = {
  ctx: null,
  enabled: true,
  bgmEnabled: false,
  bgmVolume: 0.03,
  bgmAudio: null,
  bgmIndex: 0,
  bgmTracks: [
    { title: 'Border of a Wood', artist: 'Daniel · Lo-fi không lời', src: 'assets/bgm/border_of_a_wood.mp3' },
    { title: 'Time Flies', artist: 'Daniel · Lo-fi không lời', src: 'assets/bgm/time_flies.mp3' }
  ],
  onBgmChange: null,
  onBgmTime: null,
  buffers: {},
  loadingStarted: false,
  preloadBusy: false,
  preloadAttempts: 0,
  sharedNoiseBuf: null,

  // Active loops with smooth gain envelopes
  loops: {
    flame: { src: null, gain: null, active: false },
    fizz:  { src: null, gain: null, active: false },
    pour:  { src: null, gain: null, active: false }
  },

  lastDropAt: 0,
  lastClickAt: 0,

  manifest: {
    click:       'assets/sfx/click.mp3',
    lighter:     'assets/sfx/lighter.mp3',
    ignite:      'assets/sfx/ignite.mp3',
    drop:        'assets/sfx/drop.mp3',
    pour:        'assets/sfx/pour.mp3',
    fizz:        'assets/sfx/fizz.mp3',
    flame:       'assets/sfx/flame.mp3',
    clink:       'assets/sfx/clink.mp3',
    pop:         'assets/sfx/pop.mp3',
    boom:        'assets/sfx/boom.mp3',
    glass_break: 'assets/sfx/glass_break.mp3',
    correct:     'assets/sfx/correct.mp3'
  },

  init() {
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        // Pre-build ONE lightweight noise buffer once (never re-allocate per sound)
        const sr = this.ctx.sampleRate;
        const buf = this.ctx.createBuffer(1, sr * 2, sr);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
        this.sharedNoiseBuf = buf;
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (!this.loadingStarted || (!this.preloadBusy && this.preloadAttempts < 2 && Object.keys(this.buffers).length === 0)) {
        this.loadingStarted = true;
        this.preloadAll();
      }
    } catch (e) {}
  },

  preloadAll() {
    if (!this.ctx || this.preloadBusy) return;
    const entries = Object.entries(this.manifest);
    this.preloadBusy = true;
    this.preloadAttempts++;
    let remaining = entries.length;
    entries.forEach(([key, url]) => {
      if (this.buffers[key]) {
        if (--remaining === 0) this.preloadBusy = false;
        return;
      }
      fetch(url)
        .then(res => (res.ok ? res.arrayBuffer() : null))
        .then(ab => (ab && this.ctx ? this.ctx.decodeAudioData(ab) : null))
        .then(audioBuf => {
          if (audioBuf) this.buffers[key] = audioBuf;
        })
        .catch(() => {})
        .finally(() => {
          if (--remaining === 0) this.preloadBusy = false;
        });
    });
  },

  playSample(key, vol = 0.5, rateMin = 0.96, rateMax = 1.04, offset = 0, maxDur = 0) {
    if (!this.enabled) return false;
    this.init();
    if (!this.ctx) return false;
    const buf = this.buffers[key];
    if (!buf) return false;
    try {
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = rateMin + Math.random() * (rateMax - rateMin);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol, now);
      src.connect(gain);
      gain.connect(this.ctx.destination);
      src.onended = () => {
        try { src.disconnect(); gain.disconnect(); } catch (e) {}
      };
      if (maxDur > 0 && buf.duration > offset + maxDur) {
        gain.gain.setValueAtTime(vol, now + maxDur * 0.72);
        gain.gain.exponentialRampToValueAtTime(0.001, now + maxDur);
        src.start(now, offset, maxDur + 0.02);
      } else {
        src.start(now, offset);
      }
      return true;
    } catch (e) {
      return false;
    }
  },

  // --- One-shot lab & UI effects ---
  playGlassClick() {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastClickAt < 45) return;
    this.lastClickAt = nowMs;
    if (this.playSample('click', 0.34, 0.95, 1.06)) return;
    // Soft fallback
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(860, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.035);
      g.gain.setValueAtTime(0.04, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(g); g.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.045);
    } catch (e) {}
  },

  playLighter() {
    if (!this.enabled) return;
    if (this.playSample('lighter', 0.55, 0.96, 1.05)) return;
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.05);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(g); g.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.06);
    } catch (e) {}
  },

  playIgnite() {
    if (!this.enabled) return;
    if (this.playSample('ignite', 0.48, 0.95, 1.05)) return;
    this.playLighter();
  },

  playDrop() {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastDropAt < 110) return;
    this.lastDropAt = nowMs;
    if (this.playSample('drop', 0.46, 0.92, 1.12)) return;
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      const f = 520 + Math.random() * 180;
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.48, now + 0.06);
      g.gain.setValueAtTime(0.045, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(g); g.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.075);
    } catch (e) {}
  },

  playPop() {
    if (!this.enabled) return;
    if (this.playSample('pop', 0.72, 0.96, 1.06)) return;
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.14);
      g.gain.setValueAtTime(0.32, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(g); g.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.16);
    } catch (e) {}
  },

  playBoom(intensity = 1.0) {
    if (!this.enabled) return;
    if (this.playSample('boom', Math.min(0.85, 0.6 * intensity), 0.9, 1.04)) return;
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(135, now);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.34);
      g.gain.setValueAtTime(Math.max(0.001, 0.38 * intensity), now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(g); g.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.4);
    } catch (e) {}
  },

  playGlassShatter() {
    if (!this.enabled) return;
    if (this.playSample('glass_break', 0.65, 0.95, 1.05)) return;
    this.playMetalClink();
  },

  playMetalClink() {
    if (!this.enabled) return;
    if (this.playSample('clink', 0.38, 0.94, 1.08, 0, 0.75)) return;
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1750, now);
      osc.frequency.exponentialRampToValueAtTime(1260, now + 0.11);
      g.gain.setValueAtTime(0.07, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(g); g.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.14);
    } catch (e) {}
  },

  playLockBump() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(170, now);
      osc.frequency.exponentialRampToValueAtTime(92, now + 0.085);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(g); g.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.1);
    } catch (e) {}
  },

  playQuizChime(correct = true) {
    if (!this.enabled) return;
    if (correct && this.playSample('correct', 0.42, 0.98, 1.02)) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const notes = correct ? [523.25, 659.25, 783.99] : [311.13, 261.63];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.085);
        g.gain.setValueAtTime(0.065, now + idx * 0.085);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.085 + 0.24);
        osc.connect(g); g.connect(this.ctx.destination);
        osc.start(now + idx * 0.085);
        osc.stop(now + idx * 0.085 + 0.26);
      });
    } catch (e) {}
  },

  // --- Smooth continuous loops (flame, fizz, pouring) ---
  _setLoop(name, active, targetVol, filterType, filterFreq) {
    const slot = this.loops[name];
    if (!slot) return;
    if (!this.enabled || !active) {
      if (slot.active && slot.src && this.ctx) {
        slot.active = false;
        const oldSrc = slot.src;
        const oldGain = slot.gain;
        const oldFilter = slot.filter;
        slot.src = null;
        slot.gain = null;
        slot.filter = null;
        try {
          const now = this.ctx.currentTime;
          oldGain.gain.cancelScheduledValues(now);
          oldGain.gain.setValueAtTime(Math.max(0.001, oldGain.gain.value), now);
          oldGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          setTimeout(() => {
            try { oldSrc.stop(); } catch (e) {}
            try { oldSrc.disconnect(); oldGain.disconnect(); if (oldFilter) oldFilter.disconnect(); } catch (e) {}
          }, 190);
        } catch (e) {
          try { oldSrc.stop(); } catch (e2) {}
          try { oldSrc.disconnect(); oldGain.disconnect(); if (oldFilter) oldFilter.disconnect(); } catch (e2) {}
        }
      }
      return;
    }

    this.init();
    if (!this.ctx) return;
    if (slot.active && slot.gain) {
      try {
        const now = this.ctx.currentTime;
        slot.gain.gain.setTargetAtTime(targetVol, now, 0.08);
        if (slot.filter && filterFreq) {
          slot.filter.frequency.setTargetAtTime(filterFreq, now, 0.05);
        }
      } catch (e) {}
      return;
    }

    const buf = this.buffers[name] || this.sharedNoiseBuf;
    if (!buf) return;
    try {
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      // Avoid tiny silence gaps at start/end of MP3 previews
      if (this.buffers[name] && buf.duration > 1.2) {
        src.loopStart = 0.25;
        src.loopEnd = buf.duration - 0.35;
      }
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(targetVol, now + 0.14);

      let flt = null;
      if (!this.buffers[name] && filterType) {
        flt = this.ctx.createBiquadFilter();
        flt.type = filterType;
        flt.frequency.value = filterFreq;
        src.connect(flt);
        flt.connect(g);
      } else {
        src.connect(g);
      }
      g.connect(this.ctx.destination);
      src.start(now, this.buffers[name] ? 0.25 : 0);
      slot.src = src;
      slot.gain = g;
      slot.filter = flt;
      slot.active = true;
    } catch (e) {}
  },

  setFlame(active, loud = false) {
    this._setLoop('flame', active, loud ? 0.34 : 0.16, 'lowpass', loud ? 520 : 280);
  },

  setFizz(active, strong = false) {
    this._setLoop('fizz', active, strong ? 0.28 : 0.16, 'bandpass', 3200);
  },

  setPour(active) {
    this._setLoop('pour', active, 0.24, 'bandpass', 950);
  },

  stopLoops() {
    this.setFlame(false);
    this.setFizz(false);
    this.setPour(false);
  },

  // --- Gentle Background Music Playlist (streamed HTMLAudioElement, zero RAM overhead) ---
  getCurrentTrack() {
    return this.bgmTracks[this.bgmIndex] || this.bgmTracks[0];
  },

  _notifyBgmChange() {
    if (typeof this.onBgmChange === 'function') {
      try { this.onBgmChange(this.getCurrentTrack(), this.bgmIndex, this.bgmTracks.length); } catch (e) {}
    }
  },

  _ensureBgmEl() {
    if (!this.bgmAudio) {
      const a = new Audio(this.getCurrentTrack().src);
      a.loop = false;
      a.preload = 'none';
      a.volume = Math.max(0, Math.min(1, this.bgmVolume));
      a.addEventListener('ended', () => {
        if (this.bgmEnabled) this.nextTrack(true);
      });
      a.addEventListener('play', () => this._notifyBgmChange());
      a.addEventListener('pause', () => this._notifyBgmChange());
      a.addEventListener('timeupdate', () => {
        if (typeof this.onBgmTime === 'function') {
          try { this.onBgmTime(a.currentTime || 0, a.duration || 0); } catch (e) {}
        }
      });
      this.bgmAudio = a;
    }
    return this.bgmAudio;
  },

  isBgmPlaying() {
    return !!(this.bgmEnabled && this.bgmAudio && !this.bgmAudio.paused);
  },

  ensureBgmStarted() {
    if (!this.bgmEnabled) return;
    try {
      const a = this._ensureBgmEl();
      const targetSrc = this.getCurrentTrack().src;
      if (a.error || a.networkState === 3) {
        a.src = targetSrc;
        a.load();
      }
      a.volume = Math.max(0, Math.min(1, this.bgmVolume));
      if (a.paused) {
        const p = a.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } catch (e) {}
  },

  playTrack(idx, autoPlay = true) {
    const len = this.bgmTracks.length;
    if (!len) return;
    this.bgmIndex = ((idx % len) + len) % len;
    const track = this.getCurrentTrack();
    try {
      const a = this._ensureBgmEl();
      a.src = track.src;
      a.volume = Math.max(0, Math.min(1, this.bgmVolume));
      if (autoPlay && this.bgmEnabled) {
        const p = a.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    } catch (e) {}
    this._notifyBgmChange();
  },

  nextTrack(autoPlay = true) {
    this.playTrack(this.bgmIndex + 1, autoPlay);
  },

  seekBgm(sec) {
    try {
      const a = this._ensureBgmEl();
      if (Number.isFinite(sec)) a.currentTime = Math.max(0, sec);
    } catch (e) {}
  },

  prevTrack(autoPlay = true) {
    this.playTrack(this.bgmIndex - 1, autoPlay);
  },

  setBgmEnabled(on) {
    this.bgmEnabled = !!on;
    try {
      if (this.bgmEnabled) {
        this.ensureBgmStarted();
      } else if (this.bgmAudio && !this.bgmAudio.paused) {
        this.bgmAudio.pause();
      }
    } catch (e) {}
    this._notifyBgmChange();
  },

  setBgmVolume(vol) {
    const v = Math.max(0, Math.min(1, Number(vol) || 0));
    this.bgmVolume = v;
    if (this.bgmAudio) {
      this.bgmAudio.volume = v;
    }
  }
};
