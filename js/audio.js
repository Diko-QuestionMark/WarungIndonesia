  // ============================================================
  // 2. COZY WEB AUDIO ENGINE (BGM + SFX, ZERO EXTERNAL FILES)
  // ============================================================
  const AudioEngine = {
    ctx: null,
    muted: false,
    volume: 1,
    bgmTimer: null,
    step: 0,
    init() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      this.startBgm();
    },
    setVolume(v) {
      const clamped = Math.max(0, Math.min(1, Number(v)));
      this.volume = clamped;
      this.muted = clamped === 0;
      if (!this.muted) this.init();
      return this.volume;
    },
    toggle() {
      this.muted = !this.muted;
      if (!this.muted) {
        if (this.volume === 0) this.volume = 0.8;
        this.init();
      }
      return this.muted;
    },
    playTone(freq, dur, type = "sine", vol = 0.08, delay = 0) {
      if (this.muted || this.volume <= 0 || !this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol * this.volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    },
    sfxPick() {
      this.playTone(520, 0.09, "triangle", 0.09);
      this.playTone(680, 0.07, "sine", 0.06, 0.03);
    },
    sfxRemove() {
      this.playTone(380, 0.08, "triangle", 0.07);
      this.playTone(290, 0.08, "sine", 0.05, 0.03);
    },
    sfxCash() {
      this.playTone(880, 0.14, "sine", 0.09, 0);
      this.playTone(1174.66, 0.24, "triangle", 0.1, 0.07);
      this.playTone(1567.98, 0.28, "sine", 0.07, 0.14);
    },
    sfxWrong() {
      this.playTone(240, 0.14, "sawtooth", 0.045, 0);
      this.playTone(195, 0.18, "sawtooth", 0.045, 0.1);
    },
    sfxMeow() {
      if (this.muted || this.volume <= 0 || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.11);
      osc.frequency.exponentialRampToValueAtTime(510, now + 0.34);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09 * this.volume, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    },
    sfxUpgrade() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this.playTone(f, 0.24, "triangle", 0.08, i * 0.08);
      });
    },
    startBgm() {
      if (this.bgmTimer) return;
      // Warm acoustic/kalimba cozy progression (Cmaj7 - Am7 - Fmaj7 - G6)
      const chords = [
        [261.63, 329.63, 392.00, 493.88],
        [220.00, 261.63, 329.63, 392.00],
        [174.61, 220.00, 261.63, 329.63],
        [196.00, 246.94, 329.63, 392.00]
      ];
      this.bgmTimer = setInterval(() => {
        if (this.muted || !this.ctx || !state.running || state.paused) return;
        const chord = chords[Math.floor(this.step / 4) % chords.length];
        const note = chord[this.step % 4];
        this.playTone(note, 0.75, "sine", 0.026, 0);
        if (this.step % 4 === 0) {
          this.playTone(chord[0] / 2, 1.3, "triangle", 0.02, 0);
        }
        this.step++;
      }, 560);
    }
  };

