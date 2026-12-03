export class AudioSystem {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;

  private muted = false;
  private deflectPitchIndex = 0;
  private lastDeflectTime = 0;
  private lastBoltTime = 0;

  // Pentatonic harmonic scale ratios for anime hex-shield parry chimes
  private readonly chimeScale = [1.0, 1.125, 1.25, 1.5, 1.667, 2.0, 2.25];

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.45;
      this.masterGain.connect(this.ctx.destination);

      this.noiseBuffer = this.createNoiseBuffer(this.ctx, 2.0);
      this.setupWindLoop();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.45, this.ctx.currentTime, 0.04);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private createNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.18) * 1.4));
    }
    return buffer;
  }

  private setupWindLoop(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 340;
    filter.Q.value = 1.6;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.0;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start();

    this.windFilter = filter;
    this.windGain = gain;
  }

  public updateWind(speed: number): void {
    if (!this.ctx || !this.windGain || !this.windFilter) return;
    const t = this.ctx.currentTime;
    const norm = Math.max(0, Math.min(1, (speed - 12) / 75));
    this.windGain.gain.setTargetAtTime(norm * 0.22, t, 0.08);
    this.windFilter.frequency.setTargetAtTime(240 + norm * 1450, t, 0.08);
  }

  public playSonicDash(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;

    // Sub punch
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(210, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.22);
    oscGain.gain.setValueAtTime(0.65, t);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    osc.connect(oscGain);
    oscGain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.25);

    // Supersonic air crack
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1800, t);
    filter.frequency.exponentialRampToValueAtTime(260, t + 0.26);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.45, t);
    nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(t);
    noise.stop(t + 0.3);
  }

  public playMagicBolt(isBoss = false): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    if (t - this.lastBoltTime < 0.045) return;
    this.lastBoltTime = t;

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const baseFreq = isBoss ? 620 + Math.random() * 140 : 880 + Math.random() * 180;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(baseFreq, t);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.24, t + 0.14);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(baseFreq * 1.5, t);
    osc2.frequency.exponentialRampToValueAtTime(baseFreq * 0.4, t + 0.12);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isBoss ? 1400 : 2200, t);
    filter.Q.value = 1.4;

    gain.gain.setValueAtTime(isBoss ? 0.15 : 0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc2.start(t);
    osc.stop(t + 0.16);
    osc2.stop(t + 0.16);
  }

  public playHexDeflect(reflected = false): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    if (t - this.lastDeflectTime > 0.7) {
      this.deflectPitchIndex = 0;
    } else {
      this.deflectPitchIndex = (this.deflectPitchIndex + 1) % this.chimeScale.length;
    }
    this.lastDeflectTime = t;

    const ratio = this.chimeScale[this.deflectPitchIndex];
    const freq = (reflected ? 780 : 620) * ratio;

    // Crystalline hex chime
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, t);
    osc1.frequency.exponentialRampToValueAtTime(freq * 1.18, t + 0.06);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2.01, t);
    osc2.frequency.exponentialRampToValueAtTime(freq * 1.45, t + 0.18);

    gain.gain.setValueAtTime(reflected ? 0.34 : 0.24, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + (reflected ? 0.28 : 0.2));

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + 0.3);
    osc2.stop(t + 0.3);
  }

  public playShieldBreak(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;

    // Glass shatter noise
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3400, t);
    filter.frequency.exponentialRampToValueAtTime(700, t + 0.35);
    filter.Q.value = 2.0;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.55, t);
    nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(t);
    noise.stop(t + 0.4);

    // Metallic descending shards
    for (let i = 0; i < 3; i++) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      const startF = 1600 + i * 520;
      osc.frequency.setValueAtTime(startF, t + i * 0.02);
      osc.frequency.exponentialRampToValueAtTime(240 + i * 80, t + 0.32);
      g.gain.setValueAtTime(0.16, t + i * 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t + i * 0.02);
      osc.stop(t + 0.36);
    }
  }

  public playBeamCharge(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, t);
    osc.frequency.exponentialRampToValueAtTime(680, t + 0.85);

    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(240, t);
    osc2.frequency.exponentialRampToValueAtTime(1020, t + 0.85);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, t);
    filter.frequency.exponentialRampToValueAtTime(3200, t + 0.85);

    gain.gain.setValueAtTime(0.02, t);
    gain.gain.linearRampToValueAtTime(0.24, t + 0.78);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.92);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc2.start(t);
    osc.stop(t + 0.94);
    osc2.stop(t + 0.94);
  }

  public playBeamFire(massive = false): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const dur = massive ? 0.95 : 0.55;

    // Bass drop
    const sub = this.ctx.createOscillator();
    const subG = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(massive ? 150 : 190, t);
    sub.frequency.exponentialRampToValueAtTime(28, t + dur);
    subG.gain.setValueAtTime(massive ? 0.8 : 0.55, t);
    subG.gain.exponentialRampToValueAtTime(0.001, t + dur);
    sub.connect(subG);
    subG.connect(this.masterGain);
    sub.start(t);
    sub.stop(t + dur + 0.02);

    // Plasma roar
    const saw = this.ctx.createOscillator();
    const sawG = this.ctx.createGain();
    saw.type = 'sawtooth';
    saw.frequency.setValueAtTime(massive ? 220 : 320, t);
    saw.frequency.exponentialRampToValueAtTime(75, t + dur);
    const lpf = this.ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(2600, t);
    lpf.frequency.exponentialRampToValueAtTime(360, t + dur);
    sawG.gain.setValueAtTime(massive ? 0.34 : 0.22, t);
    sawG.gain.exponentialRampToValueAtTime(0.001, t + dur);
    saw.connect(lpf);
    lpf.connect(sawG);
    sawG.connect(this.masterGain);
    saw.start(t);
    saw.stop(t + dur + 0.02);

    // Noise crackle
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(massive ? 0.5 : 0.3, t);
    nGain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    noise.connect(lpf);
    lpf.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(t);
    noise.stop(t + dur + 0.02);
  }

  public playExplosion(scale = 1.0): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const dur = Math.min(1.6, 0.55 + scale * 0.45);

    // Sub impact boom
    const sub = this.ctx.createOscillator();
    const subG = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(115 + scale * 18, t);
    sub.frequency.exponentialRampToValueAtTime(22, t + dur * 0.85);
    subG.gain.setValueAtTime(Math.min(0.95, 0.45 + scale * 0.25), t);
    subG.gain.exponentialRampToValueAtTime(0.001, t + dur);
    sub.connect(subG);
    subG.connect(this.masterGain);
    sub.start(t);
    sub.stop(t + dur + 0.02);

    // Rock debris rumble
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const lpf = this.ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(1500 + scale * 500, t);
    lpf.frequency.exponentialRampToValueAtTime(120, t + dur);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(Math.min(0.75, 0.35 + scale * 0.2), t);
    nGain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    noise.connect(lpf);
    lpf.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(t);
    noise.stop(t + dur + 0.02);
  }

  public playImpactFrameSnap(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    // Signature anime bass-inverted crisp snap
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(92, t);
    osc.frequency.exponentialRampToValueAtTime(26, t + 0.16);
    g.gain.setValueAtTime(0.55, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.2);
  }
}
