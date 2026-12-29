import type { ZoneId } from '../types/cafe';

/**
 * Synthesized Web Audio API ambient soundscape & tactile interaction SFX.
 * Zero external audio files required — runs purely in-browser and fades smoothly by zone.
 */
class BlissSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private breezeGain: GainNode | null = null;
  private waterGain: GainNode | null = null;
  private sizzleGain: GainNode | null = null;
  private muted = false;
  private initialized = false;
  private activeZone: ZoneId = 'zone-1';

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
      this.ctx.resume().catch(() => {
        /* autoplay policy — will resume on next gesture */
      });
    }
    if (!this.initialized && this.ctx) {
      this.setupAmbience(this.ctx);
      this.initialized = true;
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext, type: 'pink' | 'white'): AudioBuffer {
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    if (type === 'white') {
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    } else {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
        b6 = white * 0.115926;
      }
    }
    return buffer;
  }

  private setupAmbience(ctx: AudioContext) {
    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.42;
    this.masterGain.connect(ctx.destination);

    // 1. Forest Breeze (slowly sweeping lowpass pink noise)
    const breezeSrc = ctx.createBufferSource();
    breezeSrc.buffer = this.createNoiseBuffer(ctx, 'pink');
    breezeSrc.loop = true;

    const breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = 'lowpass';
    breezeFilter.frequency.value = 380;
    breezeFilter.Q.value = 1.2;

    const breezeLfo = ctx.createOscillator();
    const breezeLfoGain = ctx.createGain();
    breezeLfo.frequency.value = 0.14;
    breezeLfoGain.gain.value = 160;
    breezeLfo.connect(breezeLfoGain);
    breezeLfoGain.connect(breezeFilter.frequency);
    breezeLfo.start();

    this.breezeGain = ctx.createGain();
    this.breezeGain.gain.value = 0.18;
    breezeSrc.connect(breezeFilter);
    breezeFilter.connect(this.breezeGain);
    this.breezeGain.connect(this.masterGain);
    breezeSrc.start();

    // 2. Waterfall Trickle (bandpass pink noise with shimmer LFO)
    const waterSrc = ctx.createBufferSource();
    waterSrc.buffer = this.createNoiseBuffer(ctx, 'pink');
    waterSrc.loop = true;

    const waterFilter = ctx.createBiquadFilter();
    waterFilter.type = 'bandpass';
    waterFilter.frequency.value = 1150;
    waterFilter.Q.value = 0.7;

    this.waterGain = ctx.createGain();
    this.waterGain.gain.value = 0.04;
    waterSrc.connect(waterFilter);
    waterFilter.connect(this.waterGain);
    this.waterGain.connect(this.masterGain);
    waterSrc.start();

    // 3. Smoker Sizzle / Warm Hearth (highpass white noise crackle)
    const sizzleSrc = ctx.createBufferSource();
    sizzleSrc.buffer = this.createNoiseBuffer(ctx, 'white');
    sizzleSrc.loop = true;

    const sizzleFilter = ctx.createBiquadFilter();
    sizzleFilter.type = 'bandpass';
    sizzleFilter.frequency.value = 3400;
    sizzleFilter.Q.value = 2.0;

    this.sizzleGain = ctx.createGain();
    this.sizzleGain.gain.value = 0.0;
    sizzleSrc.connect(sizzleFilter);
    sizzleFilter.connect(this.sizzleGain);
    this.sizzleGain.connect(this.masterGain);
    sizzleSrc.start();

    this.applyZoneMix(this.activeZone);
  }

  public unlock() {
    this.ensureContext();
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.42, now, 0.08);
    }
  }

  public setZone(zoneId: ZoneId) {
    this.activeZone = zoneId;
    this.applyZoneMix(zoneId);
  }

  private applyZoneMix(zoneId: ZoneId) {
    if (!this.ctx || !this.breezeGain || !this.waterGain || !this.sizzleGain) return;
    const now = this.ctx.currentTime;

    const waterLevel =
      zoneId === 'zone-3' ? 0.24 : zoneId === 'zone-5' ? 0.16 : zoneId === 'zone-4' ? 0.07 : 0.03;
    const sizzleLevel = zoneId === 'zone-2' ? 0.045 : 0.0;
    const breezeLevel = zoneId === 'zone-6' ? 0.1 : 0.2;

    this.waterGain.gain.setTargetAtTime(waterLevel, now, 0.45);
    this.sizzleGain.gain.setTargetAtTime(sizzleLevel, now, 0.45);
    this.breezeGain.gain.setTargetAtTime(breezeLevel, now, 0.45);
  }

  /** Soft brass welcome bell (Zone 1) */
  public playBell() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    [880, 1760, 2637].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.14 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4 - idx * 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.5);
    });
  }

  /** Tactile soft chime */
  public playChime(pitch = 659.25) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.02, now + 0.15);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  /** Celebratory Collagen Glow Star unlock arpeggio */
  public playStarCollect() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + i * 0.08;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.7);
    });
  }

  /** Water droplet / duck ripple plink */
  public playRipple() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const base = 420 + Math.random() * 140;
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.9, now + 0.14);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  /** Firewood pop / smoker sizzle burst */
  public playSizzleBurst(duration = 0.5) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(ctx, 'white');
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2800, now);
    filter.frequency.exponentialRampToValueAtTime(4800, now + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + duration + 0.05);
  }
}

export const soundEngine = new BlissSoundEngine();
