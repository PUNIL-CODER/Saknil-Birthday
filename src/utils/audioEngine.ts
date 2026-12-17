// Soft Web Audio API music & SFX engine with optional local MP3 playback and graceful fallback

class SaknilAudioEngine {
  private ctx: AudioContext | null = null;
  private musicEnabled = false;
  private sfxEnabled = true;
  private musicInterval: number | null = null;
  private customAudioEl: HTMLAudioElement | null = null;
  private customTrackName: string | null = null;
  private customObjectUrl: string | null = null;
  private stepIndex = 0;

  // Soft Fmaj7 -> Dm7 -> Bbmaj7 -> Csus4 emotional arpeggio frequencies (Hz)
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 440.0], // Fmaj7
    [146.83, 220.0, 261.63, 349.23, 440.0], // Dm7
    [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
    [130.81, 196.0, 261.63, 329.63, 392.0], // C6/9
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isMusicPlaying(): boolean {
    return this.musicEnabled;
  }

  public isSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public getCustomTrackName(): string | null {
    return this.customTrackName;
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  public async toggleMusic(): Promise<boolean> {
    if (this.musicEnabled) {
      this.stopMusic();
      return false;
    }
    await this.startMusic();
    return true;
  }

  public async startMusic(): Promise<void> {
    this.musicEnabled = true;

    // If user loaded a local audio/MP3 file, play it first
    if (this.customAudioEl) {
      try {
        this.customAudioEl.loop = true;
        this.customAudioEl.volume = 0.45;
        await this.customAudioEl.play();
        return;
      } catch {
        // Fallback to ambient synth if playback is blocked
      }
    }

    // Attempt optional local /music/theme.mp3 if bundled by user later; fallback silently to synth
    this.startAmbientSynth();
  }

  public stopMusic(): void {
    this.musicEnabled = false;
    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
    if (this.musicInterval !== null) {
      window.clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  public async loadLocalAudioFile(file: File): Promise<string> {
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
    }
    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
    this.stopAmbientSynthOnly();

    const url = URL.createObjectURL(file);
    this.customObjectUrl = url;
    this.customTrackName = file.name;
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = 0.45;
    this.customAudioEl = audio;

    if (this.musicEnabled) {
      try {
        await audio.play();
      } catch {
        this.startAmbientSynth();
      }
    }
    return file.name;
  }

  public clearCustomAudio(): void {
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      this.customAudioEl = null;
    }
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
      this.customObjectUrl = null;
    }
    this.customTrackName = null;
    if (this.musicEnabled) {
      this.startAmbientSynth();
    }
  }

  private stopAmbientSynthOnly(): void {
    if (this.musicInterval !== null) {
      window.clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  private startAmbientSynth(): void {
    this.stopAmbientSynthOnly();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const playNextNote = () => {
      if (!this.musicEnabled || this.customAudioEl) return;
      const context = this.ensureContext();
      if (!context) return;

      const chordIdx = Math.floor(this.stepIndex / 6) % this.chords.length;
      const chord = this.chords[chordIdx];
      const noteIdx = this.stepIndex % chord.length;
      const freq = chord[noteIdx];

      // Gentle warm bell-pad tone
      this.playSoftTone(context, freq, 2.6, 0.045, 'sine');
      // Soft octave harmonic on chord root change
      if (this.stepIndex % 6 === 0) {
        this.playSoftTone(context, chord[0] * 0.5, 4.2, 0.055, 'triangle');
      }
      this.stepIndex += 1;
    };

    playNextNote();
    this.musicInterval = window.setInterval(playNextNote, 760);
  }

  private playSoftTone(
    ctx: AudioContext,
    freq: number,
    duration: number,
    peakGain: number,
    type: OscillatorType
  ): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public playChime(pitchOffset = 0): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const base = 523.25 * Math.pow(1.05946, pitchOffset);
    this.playSoftTone(ctx, base, 0.9, 0.07, 'sine');
    window.setTimeout(() => {
      if (this.ctx) this.playSoftTone(this.ctx, base * 1.5, 1.1, 0.045, 'sine');
    }, 85);
  }

  public playPop(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.12);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playSparkle(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    [659.25, 783.99, 1046.5].forEach((f, idx) => {
      window.setTimeout(() => {
        if (this.ctx) this.playSoftTone(this.ctx, f, 0.55, 0.045, 'sine');
      }, idx * 65);
    });
  }

  public playCelebration(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    [349.23, 440.0, 523.25, 659.25, 880.0].forEach((f, idx) => {
      window.setTimeout(() => {
        if (this.ctx) this.playSoftTone(this.ctx, f, 1.8, 0.06, 'triangle');
      }, idx * 110);
    });
  }
}

export const audioEngine = new SaknilAudioEngine();
