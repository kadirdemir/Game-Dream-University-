// Procedural Web Audio API SoundEngine — 0 KB external audio assets
import type { Season } from "../data/schema";

const PENTATONIC_HZ = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambienceGain: GainNode | null = null;
  private ambienceFilter: BiquadFilterNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private ambienceSource: AudioBufferSourceNode | null = null;
  private muted = false;
  private unlocked = false;
  private ambienceRunning = false;
  private rainGain: GainNode | null = null;
  private rainFilter: BiquadFilterNode | null = null;
  private rainSource: AudioBufferSourceNode | null = null;
  private currentWeather: "acik" | "bulutlu" | "yagmurlu" = "acik";
  private activeVoices = 0;
  private readonly maxVoices = 20;
  // Polish wave: procedural campus leitmotif (BeepBox-inspired), default OFF
  private musicGain: GainNode | null = null;
  private leitmotifEnabled = false;
  private leitmotifTimer = 0;
  private leitmotifStep = 0;
  private crisisDucked = false;

  public attachUnlockListeners(): void {
    const unlock = () => {
      if (this.unlocked) return;
      this.initContext();
      if (this.ctx && this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      this.unlocked = true;
      this.startAmbience();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      if (document.hidden) {
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.04);
        window.setTimeout(() => {
          if (document.hidden && this.ctx?.state === "running") {
            void this.ctx.suspend();
          }
        }, 90);
      } else {
        if (this.ctx.state === "suspended") {
          void this.ctx.resume();
        }
        this.masterGain.gain.setTargetAtTime(this.muted ? 0.0001 : 0.72, now, 0.06);
      }
    });
  }

  private initContext(): void {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();

    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.ratio.value = 3.5;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0.0001 : 0.72;

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.85;

    this.ambienceGain = this.ctx.createGain();
    this.ambienceGain.gain.value = 0.055;

    this.ambienceFilter = this.ctx.createBiquadFilter();
    this.ambienceFilter.type = "lowpass";
    this.ambienceFilter.frequency.value = 1400;

    this.sfxGain.connect(this.masterGain);
    this.ambienceGain.connect(this.ambienceFilter);
    this.ambienceFilter.connect(this.masterGain);

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.0001;
    this.rainFilter = this.ctx.createBiquadFilter();
    this.rainFilter.type = "bandpass";
    this.rainFilter.frequency.value = 1850;
    this.rainFilter.Q.value = 0.65;
    this.rainGain.connect(this.rainFilter);
    this.rainFilter.connect(this.masterGain);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.0001;
    const musicFilter = this.ctx.createBiquadFilter();
    musicFilter.type = "lowpass";
    musicFilter.frequency.value = 2200;
    this.musicGain.connect(musicFilter);
    musicFilter.connect(this.masterGain);

    this.masterGain.connect(compressor);
    compressor.connect(this.ctx.destination);

    // Pre-generate 2s pink-ish noise buffer
    const len = this.ctx.sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.02) * 1.4;
    }
  }

  private startAmbience(): void {
    if (this.ambienceRunning || !this.ctx || !this.noiseBuffer || !this.ambienceGain) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    src.connect(this.ambienceGain);
    src.start();
    this.ambienceSource = src;
    this.ambienceRunning = true;
    if (this.ctx && this.rainGain && this.noiseBuffer && !this.rainSource) {
      const rSrc = this.ctx.createBufferSource();
      rSrc.buffer = this.noiseBuffer;
      rSrc.loop = true;
      rSrc.connect(this.rainGain);
      rSrc.start();
      this.rainSource = rSrc;
      this.setWeatherAudio(this.currentWeather);
    }
  }

  /** Kademe 4: Smoothly fades procedural rain ambiance in/out; respects mute & autoplay unlock. */
  public setWeatherAudio(weather: "acik" | "bulutlu" | "yagmurlu"): void {
    this.currentWeather = weather;
    if (!this.ctx || !this.rainGain || this.ctx.state !== "running") return;
    const target = this.muted ? 0.0001 : weather === "yagmurlu" ? 0.075 : weather === "bulutlu" ? 0.01 : 0.0001;
    this.rainGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.35);
  }

  public syncAtmosphere(season: Season, dayFraction: number, cameraAltitude: number): void {
    if (!this.ctx || !this.ambienceFilter || !this.ambienceGain) return;
    const isNight = dayFraction > 0.72 || dayFraction < 0.2;
    const altNorm = Math.min(1, Math.max(0, (cameraAltitude - 12) / 40));
    const baseFreq = isNight ? 900 : season === "bahar" ? 2100 : season === "guz" ? 1500 : 1850;
    const targetFreq = Math.max(650, baseFreq * (1 - altNorm * 0.45));
    const now = this.ctx.currentTime;
    this.ambienceFilter.frequency.setTargetAtTime(targetFreq, now, 0.25);
    this.ambienceGain.gain.setTargetAtTime(isNight ? 0.03 : 0.052, now, 0.25);
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(mute ? 0.0001 : 0.72, this.ctx.currentTime, 0.04);
    }
    // Weather may have changed while muted (rain gain was forced to silence); restore it.
    if (!mute) this.setWeatherAudio(this.currentWeather);
    this.syncLeitmotif();
  }

  // ---------------------------------------------------------------- polish wave: leitmotif
  public isLeitmotifEnabled(): boolean {
    return this.leitmotifEnabled;
  }

  public setLeitmotifEnabled(on: boolean): boolean {
    this.leitmotifEnabled = on;
    this.syncLeitmotif();
    return this.leitmotifEnabled;
  }

  public toggleLeitmotif(): boolean {
    return this.setLeitmotifEnabled(!this.leitmotifEnabled);
  }

  public setCrisisDuck(active: boolean): void {
    if (this.crisisDucked === active) return;
    this.crisisDucked = active;
    this.syncLeitmotif();
  }

  private syncLeitmotif(): void {
    const shouldRun = this.leitmotifEnabled && !this.muted && !this.crisisDucked;
    if (this.ctx && this.musicGain) {
      this.musicGain.gain.setTargetAtTime(shouldRun ? 1 : 0.0001, this.ctx.currentTime, 0.06);
    }
    if (shouldRun && !this.leitmotifTimer) {
      this.leitmotifStep = 0;
      this.playLeitmotifStep();
      this.leitmotifTimer = window.setInterval(() => this.playLeitmotifStep(), 790);
    } else if (!shouldRun && this.leitmotifTimer) {
      window.clearInterval(this.leitmotifTimer);
      this.leitmotifTimer = 0;
    }
  }

  private playLeitmotifStep(): void {
    const MOTIF = [261.63, 329.63, 392.0, 0, 523.25, 440.0, 329.63, 0];
    const freq = MOTIF[this.leitmotifStep % MOTIF.length];
    this.leitmotifStep = (this.leitmotifStep + 1) % MOTIF.length;
    if (!freq || !this.ctx || !this.musicGain || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const mk = (type: OscillatorType, f: number, peak: number, attack: number, decay: number) => {
      const o = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak, now + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, now + attack + decay);
      o.connect(g);
      g.connect(this.musicGain!);
      o.start(now);
      o.stop(now + attack + decay + 0.02);
    };
    mk("triangle", freq, 0.045, 0.006, 0.34);
    mk("sine", freq * 2, 0.016, 0.004, 0.18);
  }

  // ---------------------------------------------------------------- polish wave: micro SFX
  private tone(
    type: OscillatorType,
    f0: number,
    f1: number,
    start: number,
    attack: number,
    decay: number,
    peak: number,
    filter?: { type: BiquadFilterType; freq: number },
  ): void {
    if (!this.ctx || !this.sfxGain) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, start);
    o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), start + attack + decay);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(peak, start + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, start + attack + decay);
    if (filter) {
      const bq = this.ctx.createBiquadFilter();
      bq.type = filter.type;
      bq.frequency.value = filter.freq;
      o.connect(bq);
      bq.connect(g);
    } else {
      o.connect(g);
    }
    g.connect(this.sfxGain);
    o.start(start);
    o.stop(start + attack + decay + 0.02);
    this.trackVoice(attack + decay);
  }

  /** Touch preview lock tick: square 1180 -> 760 Hz through highpass 600 Hz. */
  public playPreviewLock(): void {
    if (!this.canPlay() || !this.ctx) return;
    this.tone("square", 1180, 760, this.ctx.currentTime, 0.002, 0.038, 0.09, { type: "highpass", freq: 600 });
  }

  /** Reverse two-step chime for Undo. */
  public playUndo(): void {
    if (!this.canPlay() || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.tone("triangle", 523, 330, now, 0.045, 0.025, 0.15);
    this.tone("sine", 392, 247, now + 0.045, 0.005, 0.09, 0.11);
  }

  /** 4-note pentatonic arpeggio for synergy / role combos. */
  public playComboArp(step = 1): void {
    if (!this.canPlay() || !this.ctx) return;
    const now = this.ctx.currentTime;
    const idx = [0, 2, 4, 5];
    const shift = Math.max(0, Math.min(3, Math.round(step) - 1));
    for (let i = 0; i < 4; i++) {
      const f = PENTATONIC_HZ[Math.min(PENTATONIC_HZ.length - 1, idx[i] + shift)];
      const t = now + i * 0.042;
      this.tone("triangle", f, f, t, 0.006, 0.24, 0.13);
      if (i === 3) this.tone("sine", f * 2, f * 2, t, 0.006, 0.24, 0.07);
    }
  }

  /** Soft filtered-noise slide + sine whisper for mobile bottom sheet open/close. */
  public playDrawerSlide(open: boolean): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 2.2;
    bp.frequency.setValueAtTime(open ? 420 : 1250, now);
    bp.frequency.exponentialRampToValueAtTime(open ? 1350 : 380, now + 0.11);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.06, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.sfxGain);
    src.start(now);
    src.stop(now + 0.13);
    this.trackVoice(0.13);
    this.tone("sine", open ? 294 : 440, open ? 440 : 294, now, 0.01, 0.085, 0.055);
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  private canPlay(): boolean {
    if (this.muted || !this.ctx || !this.sfxGain || this.ctx.state !== "running") return false;
    return this.activeVoices < this.maxVoices;
  }

  private trackVoice(durationSec: number): void {
    this.activeVoices++;
    window.setTimeout(() => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    }, Math.ceil(durationSec * 1000) + 30);
  }

  public playPlace(comboIndex = 0): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const freq = PENTATONIC_HZ[Math.abs(comboIndex) % PENTATONIC_HZ.length];

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq * 1.12, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.055);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.24);
    this.trackVoice(0.24);
    // Polish wave: low thump + harmonic chime layer
    this.tone("sine", 135, 58, now, 0.004, 0.055, 0.22);
    this.tone("sine", freq * 2, freq * 2, now, 0.008, 0.26, 0.07);
  }

  public playDelete(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.16);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.19);
    this.trackVoice(0.19);
  }

  public playSynergy(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    // C Maj9 Lydian shimmer chord: C4, E4, G4, B4, D5, F#5
    const notes = [261.63, 329.63, 392.0, 493.88, 587.33, 739.99];
    notes.forEach((hz, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const start = now + idx * 0.055;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx < 3 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(hz, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.95);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + 1.0);
    });
    this.trackVoice(1.3);
  }

  public playBell(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    // 5 inharmonic bell partials
    const partials = [
      { ratio: 1.0, amp: 0.14, decay: 1.4 },
      { ratio: 2.0, amp: 0.09, decay: 1.1 },
      { ratio: 2.4, amp: 0.07, decay: 0.85 },
      { ratio: 3.0, amp: 0.05, decay: 0.65 },
      { ratio: 4.2, amp: 0.03, decay: 0.45 },
    ];
    const base = 523.25;
    for (const p of partials) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(base * p.ratio, now);
      gain.gain.setValueAtTime(p.amp, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + p.decay);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    }
    this.trackVoice(1.5);
  }

  public playRoleSwitch(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    [392.0, 523.25].forEach((hz, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(hz, now + i * 0.045);
      gain.gain.setValueAtTime(0.001, now + i * 0.045);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.045 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.16);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.18);
    });
    this.trackVoice(0.25);
  }

  public playSenateApprove(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    // Soft wooden gavel thump + warm 5th harmony
    const thump = this.ctx.createOscillator();
    const thumpGain = this.ctx.createGain();
    thump.type = "sine";
    thump.frequency.setValueAtTime(155, now);
    thump.frequency.exponentialRampToValueAtTime(58, now + 0.09);
    thumpGain.gain.setValueAtTime(0.25, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    thump.connect(thumpGain);
    thumpGain.connect(this.sfxGain);
    thump.start(now);
    thump.stop(now + 0.13);

    [329.63, 493.88, 659.25].forEach((hz, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const start = now + 0.07 + i * 0.04;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(hz, start);
      gain.gain.setValueAtTime(0.09, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + 0.48);
    });
    this.trackVoice(0.65);
  }

  public playCelebration(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const fanfare = [523.25, 659.25, 783.99, 1046.5];
    fanfare.forEach((hz, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = now + i * 0.09;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(hz, t);
      gain.gain.setValueAtTime(0.13, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.7);
    });
    // Brief filtered applause burst
    if (this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1800;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + 0.1);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      src.start(now + 0.1);
      src.stop(now + 1.45);
    }
    this.trackVoice(1.5);
  }

  /** Kademe 2: Sprint start/finish whistle cue */
  public playSprintWhistle(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1480, now);
    osc.frequency.exponentialRampToValueAtTime(1920, now + 0.08);
    osc.frequency.setValueAtTime(1880, now + 0.16);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.3);
    this.trackVoice(0.32);
  }

  /** Kademe 2: Rank up ascending chime */
  public playRankUp(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + i * 0.065);
      gain.gain.setValueAtTime(0.001, now + i * 0.065);
      gain.gain.linearRampToValueAtTime(0.11, now + i * 0.065 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.24);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.26);
    });
    this.trackVoice(0.5);
  }

  /** Kademe 2: Sprint medal / challenge victory fanfare */
  public playMedalFanfare(tier: "none" | "bronze" | "silver" | "gold" | "platinum"): void {
    if (tier === "none" || !this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const chord =
      tier === "platinum"
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
        : tier === "gold"
          ? [523.25, 659.25, 783.99, 1046.5]
          : tier === "silver"
            ? [440, 554.37, 659.25, 880]
            : [392, 493.88, 587.33];
    chord.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = i === chord.length - 1 ? "triangle" : "sine";
      const t0 = now + i * 0.08;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.12, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.55);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t0);
      osc.stop(t0 + 0.58);
    });
    this.trackVoice(0.9);
  }

  /** Kademe 2: Combo harmonic chime */
  public playComboStep(step: 2 | 3 = 2): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const freqs = step >= 3 ? [587.33, 739.99, 880, 1174.66] : [523.25, 659.25, 783.99];
    freqs.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      const t0 = now + i * 0.055;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.1, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t0);
      osc.stop(t0 + 0.3);
    });
    this.trackVoice(0.45);
  }

  public dispose(): void {
    if (this.leitmotifTimer) {
      window.clearInterval(this.leitmotifTimer);
      this.leitmotifTimer = 0;
    }
    if (this.ambienceSource) {
      try {
        this.ambienceSource.stop();
      } catch {
        // ignore
      }
    }
    if (this.ctx) {
      void this.ctx.close();
    }
  }

  /** Kademe 3: Smooth filtered noise whoosh for camera mode transitions */
  public playCameraWhoosh(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.28);
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.exponentialRampToValueAtTime(1200, now + 0.14);
    filter.Q.value = 1.8;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.29);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.31);
    this.trackVoice(0.32);
  }

  /** Kademe 3: Soft warm pop when clicking/inspecting a 3D campus sim */
  public playSimClick(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.075);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.12);
    this.trackVoice(0.14);
  }

  /** Kademe 3: Crisp mechanical camera shutter click for Diorama Postcard PNG */
  public playShutter(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    [0, 0.065].forEach((offset, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(idx === 0 ? 1100 : 820, now + offset);
      osc.frequency.exponentialRampToValueAtTime(220, now + offset + 0.045);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.09, now + offset + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.05);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.055);
    });
    this.trackVoice(0.16);
  }

  /** Kademe 3: Celebratory harp/chime arpeggio when an Achievement Garden monument unlocks */
  public playGardenUnlock(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77, 1318.5];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      const t0 = now + i * 0.06;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.1, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.42);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t0);
      osc.stop(t0 + 0.45);
    });
    this.trackVoice(0.75);
  }

  /** Kademe 3: Encyclopedia Quiz correct answer chime */
  public playQuizCorrect(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    [587.33, 880].forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      const t0 = now + i * 0.075;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.11, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.25);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t0);
      osc.stop(t0 + 0.27);
    });
    this.trackVoice(0.36);
  }

  /** Kademe 3: Encyclopedia Quiz wrong answer gentle thud */
  public playQuizWrong(): void {
    if (!this.canPlay() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(145, now + 0.2);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.24);
    this.trackVoice(0.26);
  }
}
