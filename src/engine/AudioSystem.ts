import { DELUGE_FINALE } from '../spells/gateOfBabylon/RoyalDelugePlan.ts';
import type { DelugeRelic, DelugeSurface, DelugeWave } from '../spells/gateOfBabylon/RoyalDelugePlan';
import type { RoyalWeaponVariant } from '../spells/gateOfBabylon/GateOfBabylonConfig';
import type { EnkiduCue } from '../combat/Enkidu';
import type { EnkiduRank } from '../spells/EnkiduConfig';
import type { SpeechCommand } from '../spells/CursedSpeechConfig';

type GateAudioTrack = 'armory' | 'deluge';
type EaCue = 'summon' | 'hover' | 'unseal' | 'recall' | 'forge' | 'charge' | 'spark' | 'star' | 'focus' | 'release' | 'dissolve' | 'rubble';
type EaLoop = 'lattice' | 'forge' | 'rotor' | 'beam';
type SpeechCue = 'breath' | 'word' | 'bind' | 'surface' | 'wake' | 'pulse' | 'land' | 'slam' | 'fracture' | 'redirect' | 'erase' | 'chronos_thaw';
const SPEECH_PITCH: Record<SpeechCommand, readonly [number, number, number]> = {
  dont_move: [142, 166, 109], stop: [151, 116, 104], sleep: [128, 112, 95], run_away: [177, 142, 165],
  silence: [162, 102, 81], weaken: [156, 124, 88], launch: [117, 171, 238], come_here: [183, 131, 114],
  blast_away: [132, 168, 101], crush: [148, 111, 77], die: [112, 74, 49], erase: [192, 138, 64],
  break: [171, 111, 87], return: [121, 188, 142], scatter: [178, 218, 258], freeze_time: [164, 206, 148],
};

export class AudioSystem {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delugeGain: GainNode | null = null;
  private delugeSwordGain: GainNode | null = null;
  private delugeSwordPan: StereoPannerNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;

  private eaLoop: {
    wind: AudioBufferSourceNode; rotor: OscillatorNode; sub: OscillatorNode; fifth: OscillatorNode;
    gain: GainNode; motor: GainNode; bass: GainNode; chorus: GainNode; filter: BiquadFilterNode;
  } | null = null;
  private lastEaRubble = -Infinity;
  private limitlessBlueLoop: { src: AudioBufferSourceNode; filter: BiquadFilterNode; gain: GainNode } | null = null;

  private muted = false;
  private deflectPitchIndex = 0;
  private lastGateOpenTime = -Infinity;
  private readonly lastGateGlintTime = { armory: -Infinity, deluge: -Infinity };
  private lastDeflectTime = 0;
  private lastBoltTime = 0;
  private readonly lastGateLaunchTime = { armory: -Infinity, deluge: -Infinity };
  private lastGateImpactTime = -Infinity;
  private lastDelugeTickTime = -Infinity;
  private lastDelugeThudTime = -Infinity;
  private lastDelugeRippleTime = -Infinity;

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
    if (muted) {
      this.stopEaLoop();
      this.setLimitlessBlueLoop(false, 0);
    }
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

  private delugeOutput(): GainNode {
    if (!this.delugeGain) {
      this.delugeGain = this.ctx!.createGain();
      this.delugeGain.connect(this.masterGain!);
    }
    return this.delugeGain;
  }

  private gatePan(pan: number, track: GateAudioTrack = 'armory'): StereoPannerNode {
    const panner = this.ctx!.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    panner.connect(track === 'deluge' ? this.delugeOutput() : this.masterGain!);
    return panner;
  }

  /** The sustained score is simulation-driven. It cannot finish a queued
   * crescendo while on the pause screen or after an interrupted cast. */
  public setEaLoop(mode: EaLoop | null, strength = 0, speed = 0): void {
    if (!mode || this.muted) { this.stopEaLoop(); return; }
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const ctx = this.ctx, t = ctx.currentTime;
    if (!this.eaLoop) {
      const wind = ctx.createBufferSource(), rotor = ctx.createOscillator(), sub = ctx.createOscillator(), fifth = ctx.createOscillator();
      const gain = ctx.createGain(), filter = ctx.createBiquadFilter(), motor = ctx.createGain(), bass = ctx.createGain(), chorus = ctx.createGain();
      wind.buffer = this.noiseBuffer;
      wind.loop = true;
      rotor.type = 'triangle'; sub.type = 'sine';
      fifth.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(6), new Float32Array([0, 1, .18, .32, .096, .051])));
      filter.type = 'bandpass';
      gain.gain.value = motor.gain.value = bass.gain.value = chorus.gain.value = 0;
      wind.connect(filter).connect(gain);
      rotor.connect(motor).connect(gain);
      sub.connect(bass).connect(gain);
      fifth.connect(chorus).connect(gain);
      gain.connect(this.masterGain);
      wind.start(); rotor.start(); sub.start(); fifth.start();
      this.eaLoop = { wind, rotor, sub, fifth, gain, filter, motor, bass, chorus };
    }
    const { gain, filter, rotor, sub, fifth, motor, bass, chorus } = this.eaLoop;
    const blast = mode === 'beam', tracing = mode === 'lattice', casting = mode === 'forge';
    const harmonic = tracing || casting;
    gain.gain.setTargetAtTime(strength * (blast ? .63 : harmonic ? .29 : .44), t, .044);
    filter.Q.setTargetAtTime(blast ? .62 : 1.41, t, .055);
    filter.frequency.setTargetAtTime(blast ? 119 + strength * 640 : harmonic ? 320 + 1030 * strength : 195 + 2030 * speed, t, .061);
    rotor.frequency.setTargetAtTime(harmonic ? 98 + 32 * strength : 31 + 100 * speed, t, .057);
    sub.frequency.setTargetAtTime(blast ? 31 + 15 * speed : harmonic ? 49 + 16 * strength : 46 + 12 * speed, t, .065);
    fifth.frequency.setTargetAtTime(harmonic ? 146.8 + 48 * strength : blast ? 55 + 17 * speed : 77 + 116 * speed, t, .090);
    motor.gain.setTargetAtTime(harmonic ? .17 : blast ? .19 : .24 + .12 * speed, t, .059);
    bass.gain.setTargetAtTime(blast ? .49 : harmonic ? .27 : .19, t, .059);
    chorus.gain.setTargetAtTime(harmonic ? .30 + .13 * strength : blast ? .075 : .042, t, .085);
  }

  private stopEaLoop(): void {
    if (!this.eaLoop || !this.ctx) return;
    const { wind, rotor, sub, fifth, filter, gain, motor, bass, chorus } = this.eaLoop;
    this.eaLoop = null;
    const t = this.ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setTargetAtTime(0, t, .017);
    for (const node of [wind, rotor, sub, fifth]) node.stop(t + .105);
    wind.onended = () => { wind.disconnect(); filter.disconnect(); gain.disconnect(); };
    rotor.onended = () => { rotor.disconnect(); motor.disconnect(); };
    sub.onended = () => { sub.disconnect(); bass.disconnect(); };
    fifth.onended = () => { fifth.disconnect(); chorus.disconnect(); };
  }

  public playEa(cue: EaCue, pan = 0, level = 1): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const ctx = this.ctx, t = ctx.currentTime;
    if (cue === 'rubble') {
      if (t - this.lastEaRubble < .13) return;
      this.lastEaRubble = t;
    }
    const out = this.gatePan(pan * .85);
    let active = 0;
    const send = (node: AudioScheduledSourceNode, conduit: AudioNode, peak: number, seconds: number, offset = 0, attack = .014): void => {
      const at = t + offset, g = ctx.createGain();
      g.gain.setValueAtTime(.0001, at);
      g.gain.exponentialRampToValueAtTime(Math.max(.001, peak * level), at + attack);
      g.gain.exponentialRampToValueAtTime(.0001, at + seconds);
      conduit.connect(g).connect(out);
      active++;
      node.onended = () => {
        node.disconnect(); if (conduit !== node) conduit.disconnect(); g.disconnect();
        if (--active === 0) out.disconnect();
      };
      node.start(at);
      node.stop(at + seconds + .01);
    };
    const tone = (start: number, end: number, peak: number, seconds: number, offset = 0, type: OscillatorType = 'sine'): void => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(start, t + offset);
      osc.frequency.exponentialRampToValueAtTime(end, t + offset + seconds);
      send(osc, osc, peak, seconds, offset);
    };
    const noise = (start: number, end: number, peak: number, seconds: number, attack = .012): void => {
      const src = ctx.createBufferSource(), bp = ctx.createBiquadFilter();
      src.buffer = this.noiseBuffer; bp.type = 'bandpass'; bp.Q.value = .82;
      bp.frequency.setValueAtTime(start, t);
      bp.frequency.exponentialRampToValueAtTime(end, t + seconds);
      src.connect(bp);
      send(src, bp, peak, seconds, 0, attack);
    };
    switch (cue) {
      case 'summon':
        tone(205, 312, .22, .47, 0, 'triangle'); tone(739, 941, .15, .71, .06);
        tone(1647, 1792, .087, .54, .128); noise(390, 1630, .23, .53, .135); break;
      case 'hover':
        tone(622, 587, .16, .36, 0, 'triangle'); tone(1174, 1172, .13, .54, .026);
        tone(1760, 1768, .080, .60, .08); noise(3551, 448, .17, .29, .067); break;
      case 'unseal':
        tone(131, 194, .28, .94, 0, 'triangle'); tone(392, 492, .122, .88, .06);
        tone(720, 781, .142, .73, .183); tone(1759, 1992, .10, .72, .37);
        noise(375, 1750, .31, .86, .13); break;
      case 'recall':
        tone(804, 139, .17, 1.28); tone(1065, 1523, .080, .68, .08);
        tone(439, 110, .16, 1.37, .16); noise(2310, 163, .36, 1.3, .14); break;
      case 'forge':
        tone(196, 73, .27, .62); tone(587, 523, .15, .58, .098, 'triangle');
        tone(1174, 1152, .155, .81, .148); tone(2293, 2220, .091, .65, .19); noise(2700, 740, .40, .56, .076); break;
      case 'charge':
        tone(83, 226, .19, .56, 0, 'triangle'); noise(352, 1980, .25, .69, .18); break;
      case 'spark':
        tone(719, 185, .12, .17, 0, 'triangle'); noise(6150, 514, .33, .225, .0035); break;
      case 'star':
        tone(1687, 1694, .22, .38); tone(2274, 2253, .11, .50, .029);
        tone(3377, 3351, .077, .56, .055); break;
      case 'focus':
        tone(220, 50, .34, .28); noise(2350, 291, .31, .27, .11); break;
      case 'release':
        tone(92, 29, .72, .92); tone(311, 59, .33, .69, .014, 'triangle');
        tone(51, 31, .41, 1.42, .035); tone(757, 141, .10, .72, .17);
        noise(6470, 199, .76, 1.38, .0055); break;
      case 'dissolve':
        tone(1138, 1031, .105, .42, .14); tone(1654, 1569, .089, .41, .25);
        tone(2743, 2447, .056, .62, .41); noise(2580, 628, .166, .71, .17); break;
      case 'rubble':
        tone(172, 43, .28, .32, 0, 'triangle'); noise(1410, 111, .38, .41); break;
    }
  }

  /** Original synthetic breath/formants and pressure, never sampled dialogue. */
  public playCursedSpeech(cue: SpeechCue, command: SpeechCommand, pan: number, level = 1): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const ctx = this.ctx, time = ctx.currentTime, out = this.gatePan(pan * .86);
    let active = 0;
    const play = (node: AudioScheduledSourceNode, pipe: AudioNode, delay: number, dur: number, gain: number, attack: number): void => {
      const at = time + delay, env = ctx.createGain();
      env.gain.setValueAtTime(.0001, at);
      env.gain.exponentialRampToValueAtTime(Math.max(.0002, gain * level), at + attack);
      env.gain.exponentialRampToValueAtTime(.0001, at + dur);
      pipe.connect(env).connect(out);
      active++;
      node.onended = () => {
        node.disconnect();
        if (node !== pipe) pipe.disconnect();
        env.disconnect();
        if (--active === 0) out.disconnect();
      };
      node.start(at);
      node.stop(at + dur + .008);
    };
    const tone = (freq: number, tail: number, gain: number, dur: number, delay = 0, type: OscillatorType = 'sine'): void => {
      const osc = ctx.createOscillator(), at = time + delay;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, at);
      osc.frequency.exponentialRampToValueAtTime(tail, at + dur);
      play(osc, osc, delay, dur, gain, .012);
    };
    const breath = (freq: number, tail: number, gain: number, dur: number, attack: number, delay = 0): void => {
      const node = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), at = time + delay;
      node.buffer = this.noiseBuffer; bp.type = 'bandpass'; bp.Q.value = 1.8;
      bp.frequency.setValueAtTime(freq, at);
      bp.frequency.exponentialRampToValueAtTime(tail, at + dur);
      node.connect(bp);
      play(node, bp, delay, dur, gain, attack);
    };
    if (cue === 'breath') {
      breath(488, 2760, .31, .216, .121);
      tone(82, 194, .095, .196, 0, 'triangle');
    } else if (cue === 'word') {
      SPEECH_PITCH[command].forEach((f, i) => {
        const delay = i * .068, dur = i === 2 ? .208 : .125, at = time + delay;
        const osc = ctx.createOscillator(), formant = ctx.createBiquadFilter();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, at);
        osc.frequency.exponentialRampToValueAtTime(f * (command === 'launch' ? 1.23 : command === 'crush' ? .65 : .78), at + dur);
        formant.type = 'bandpass';
        formant.Q.value = 4.8;
        formant.frequency.setValueAtTime(720 + i * 195, at);
        formant.frequency.exponentialRampToValueAtTime(i % 2 ? 1530 : 494, at + dur * .57);
        osc.connect(formant);
        play(osc, formant, delay, dur, .45, .019);
      });
      breath(2680, 218, .54, .42, .032);
      tone(109, 36, .54, .56);
      tone(74, 42, .27, .45, .067, 'triangle');
    } else if (cue === 'bind') {
      // A short cut, a rise, an intake, a crack, and a collapsing register.
      // No sustained voices or samples; each cue releases its own audio nodes.
      switch (command) {
        case 'silence':
          breath(2460, 490, .26, .17, .008);
          tone(340, 86, .34, .15, 0, 'triangle');
          tone(1220, 690, .18, .082, .082);
          return;
        case 'launch':
          tone(146, 39, .56, .28);
          tone(118, 1050, .32, .49, .023, 'triangle');
          tone(418, 2030, .17, .31, .091);
          breath(4100, 435, .50, .26, .009);
          breath(615, 3780, .44, .46, .076, .039);
          return;
        case 'come_here':
          breath(480, 2980, .42, .28, .15);
          tone(372, 106, .37, .33, .055, 'triangle');
          tone(615, 239, .21, .27, .073);
          return;
        case 'blast_away':
          tone(126, 30, .74, .71);
          tone(234, 49, .32, .32, .018, 'triangle');
          breath(5370, 621, .78, .28, .005);
          breath(1210, 191, .58, .58, .027, .039);
          return;
        case 'crush':
          tone(158, 56, .42, .47, 0, 'triangle');
          tone(842, 131, .29, .37, .048);
          breath(1150, 172, .35, .44, .032);
          return;
        case 'weaken':
          tone(392, 118, .36, .34, 0, 'triangle');
          tone(216, 74, .28, .42, .045);
          breath(1840, 290, .30, .28, .016);
          return;
        case 'die':
          tone(98, 26, .82, .78);
          tone(196, 41, .48, .54, .014, 'sawtooth');
          tone(880, 110, .32, .38, .022, 'triangle');
          breath(4850, 180, .72, .44, .006);
          return;
        case 'erase':
          breath(260, 4200, .48, .24, .18);
          tone(640, 48, .52, .36, .04, 'sine');
          tone(142, 32, .44, .42, .08, 'triangle');
          return;
        case 'freeze_time':
          tone(1320, 660, .34, .18, 0, 'triangle');
          tone(880, 440, .28, .22, .055, 'sine');
          tone(196, 38, .66, .62, .03);
          breath(3600, 190, .54, .35, .008);
          return;
      }
      const stop = command === 'stop', sleep = command === 'sleep';
      tone(stop ? 234 : sleep ? 420 : 187, stop ? 59 : 75, .38, sleep ? .48 : .29);
      tone(stop ? 1410 : sleep ? 712 : 926, sleep ? 517 : 616, .125, sleep ? .41 : .23, .033, 'triangle');
      breath(stop ? 3130 : 1380, 207, .38, .32, .009);
    } else if (cue === 'erase') {
      breath(310, 4600, .44, .22, .16);
      tone(520, 44, .46, .34, .03, 'sine');
    } else if (cue === 'chronos_thaw') {
      tone(440, 1320, .36, .28, 0, 'triangle');
      tone(660, 1760, .26, .32, .045, 'sine');
      breath(420, 3200, .38, .28, .04);
    } else if (cue === 'fracture') {
      // Splinter first, then the weight and grain of the collapsing pillar.
      breath(4920, 730, .64, .20, .006);
      tone(117, 34, .64, .60, .009);
      breath(870, 175, .48, .63, .048, .03);
      breath(2240, 530, .16, .31, .009, .119);
    } else if (cue === 'redirect') {
      if (command === 'return') {
        breath(380, 2840, .24, .20, .09);
        tone(245, 71, .38, .29, .07, 'triangle');
        tone(832, 316, .18, .24, .064);
      } else {
        breath(2840, 711, .29, .25, .008);
        tone(382, 801, .24, .22, 0, 'triangle');
        tone(682, 1480, .15, .27, .045);
        tone(1120, 468, .13, .23, .093, 'triangle');
      }
    } else if (cue === 'surface') {
      breath(1490, 211, .39, .31, .021);
      tone(94, 42, .23, .297);
    } else if (cue === 'pulse') {
      tone(102, 47, .30, .18, 0, 'triangle');
      breath(728, 238, .15, .14, .009);
    } else if (cue === 'slam') {
      const crush = command === 'crush';
      // A dry crack at contact, then a lower concrete rumble and a rubble tail.
      breath(crush ? 5160 : 4260, 344, .70, .24, .005);
      tone(crush ? 104 : 128, crush ? 29 : 38, .77, crush ? .77 : .55);
      tone(164, 55, .30, .35, .023, 'triangle');
      breath(610, 117, .55, .63, .044, .037);
      breath(1520, 234, .25, .46, .074, .105);
    } else if (cue === 'land') {
      tone(76, 38, .30, .27, 0, 'triangle');
      breath(1060, 220, .24, .28, .018);
    } else {
      tone(369, 523, .108, .42);
      tone(513, 923, .059, .49, .074);
      breath(428, 1372, .14, .33, .067);
    }
  }

  /** Gold ripples, a speeding ratchet of links, then a pitched metal snap.
   * These are short local cues rather than a loop or a clash-sized explosion. */
  public playEnkidu(cue: EnkiduCue, pan: number, level: number, rank: EnkiduRank): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const out = this.gatePan(pan * .84);
    let voices = 0;
    const track = (node: AudioScheduledSourceNode): void => {
      voices++;
      node.onended = () => { if (--voices === 0) out.disconnect(); };
    };
    const note = (freq: number, end: number, amount: number, duration: number, delay = 0, type: OscillatorType = 'sine'): void => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const from = t + delay;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, from);
      osc.frequency.exponentialRampToValueAtTime(end, from + duration);
      gain.gain.setValueAtTime(.0001, from);
      gain.gain.linearRampToValueAtTime(Math.max(.0002, amount * level), from + (cue === 'open' ? .024 : .004));
      gain.gain.exponentialRampToValueAtTime(.0001, from + duration);
      osc.connect(gain).connect(out);
      track(osc);
      osc.start(from);
      osc.stop(from + duration + .01);
    };
    if (cue === 'open') {
      note(286, 468, .19, .30, 0, 'triangle');
      note(721, 1011, .14, .28, .040);
      note(1404, 1887, .092, .24, .089);
      note(2046, 2660, .041, .22, .145);
    } else if (cue === 'lock') {
      const weight = 1 - (rank - 1) * .075;
      note(304 * weight, 97, .34, .25, 0, 'triangle');
      note(988 * weight, 857 * weight, .23, .25);
      note(1571 * weight, 1385 * weight, .18, .19, .015, 'triangle');
      note(2461 * weight, 2025 * weight, .09, .21, .028);
    } else if (cue === 'shatter') {
      note(430, 108, .32, .20, 0, 'triangle');
      note(1820, 770, .29, .27, 0, 'triangle');
      note(2764, 1980, .16, .25, .009);
      for (let i = 0; i < 5; i++) note(2532 - i * 287, 1420 - i * 133, .082 / (1 + i * .38), .125, .041 + i * .035);
    } else if (cue === 'retract') {
      note(633, 357, .14, .28, 0, 'triangle');
      for (let i = 0; i < 5; i++) note(2043 - i * 181, 1212 - i * 118, .095 / (1 + i * .22), .09, .052 + i * .045, 'triangle');
      note(1092, 439, .105, .21, .46);
      note(1953, 850, .050, .22, .53);
    } else {
      const flying = cue === 'lash';
      const peak = flying ? 2320 : 1150;
      for (let i = 0; i < 4; i++) note(peak + i * 291, peak * .73 + i * 341, (flying ? .132 : .071) / (1 + i * .19), .060, i * .027, 'triangle');
    }
    if (cue === 'open' || !this.noiseBuffer) return;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const cut = cue === 'shatter';
    const reel = cue === 'retract';
    const tail = reel ? .37 : cut ? .245 : .195;
    filter.Q.value = cue === 'lock' || cut ? 1.7 : .92;
    filter.frequency.setValueAtTime(cue === 'lash' ? 1200 : cut ? 4550 : 3200, t);
    filter.frequency.exponentialRampToValueAtTime(cue === 'lash' ? 3800 : reel ? 585 : 420, t + tail * .83);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.0001, t);
    gain.gain.linearRampToValueAtTime(Math.max(.0002, (cut ? .41 : cue === 'lash' ? .32 : cue === 'lock' ? .30 : .17) * level), t + (cut ? .007 : .015));
    gain.gain.exponentialRampToValueAtTime(.0001, t + tail);
    noise.connect(filter).connect(gain).connect(out);
    track(noise);
    noise.start(t, .32);
    noise.stop(t + tail + .008);
  }

  /** Chord on the leading gate; short, panned answering notes on the other apertures. */
  public playGateOfBabylonOpen(seed = 0, pan = 0, accent = false): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    if (t - this.lastGateOpenTime < 0.012) return;
    this.lastGateOpenTime = t;
    const out = this.gatePan(pan * 0.87);
    const pitch = 1 + (((seed % 7) - 3) / 3) * 0.07;
    const freqs = accent ? [1180] : [688, 1032, 95];
    for (const [i, freq] of freqs.entries()) {
      const osc = this.ctx.createOscillator();
      const amp = this.ctx.createGain();
      const duration = accent ? 0.112 : i === 2 ? 0.26 : 0.22;
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq * pitch, t);
      osc.frequency.exponentialRampToValueAtTime(freq * pitch * (i === 2 ? 0.49 : 0.82), t + duration);
      amp.gain.setValueAtTime(0.0001, t);
      amp.gain.linearRampToValueAtTime(accent ? 0.080 : [0.11, 0.058, 0.105][i], t + (accent ? 0.008 : 0.016));
      amp.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(amp);
      amp.connect(out);
      osc.start(t);
      osc.stop(t + duration + 0.01);
    }
  }

  /**
   * Small metallic glint when the full relic clears the gate. Keep it quiet
   * enough to mark the display beat without competing with the launch.
   */
  public playGateOfBabylonGlint(variant: 'sword' | 'spear' | 'axe' | 'royal', pan = 0, track: GateAudioTrack = 'armory'): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    if (t - this.lastGateGlintTime[track] < 0.05) return;
    this.lastGateGlintTime[track] = t;

    const base = variant === 'spear' ? 2480 : variant === 'axe' ? 1520 : variant === 'royal' ? 3120 : 1980;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 0.72, t + 0.11);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.036, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
    osc.connect(gain);
    gain.connect(this.gatePan(pan * 0.78, track));
    osc.start(t);
    osc.stop(t + 0.14);
  }

  /** Individually pitched steel launch for each sword, spear, and crescent axe leaving the Gate. */
  public playGateOfBabylonLaunch(
    variant: 'sword' | 'spear' | 'axe' | 'royal', pan = 0, level = 1, track: GateAudioTrack = 'armory', pitch = 1,
  ): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const t = this.ctx.currentTime;
    // Each bank keeps its own transient when Primary fires during the barrage.
    if (t - this.lastGateLaunchTime[track] < .025) return;
    this.lastGateLaunchTime[track] = t;
    const out = this.gatePan(pan * 0.66, track);

    const base = (variant === 'spear' ? 1320 : variant === 'axe' ? 760 : variant === 'royal' ? 1480 : 1010) * pitch;
    const metal = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const metalGain = this.ctx.createGain();
    const resonator = this.ctx.createBiquadFilter();
    resonator.type = 'bandpass';
    resonator.frequency.setValueAtTime(base * 1.7, t);
    resonator.frequency.exponentialRampToValueAtTime(base * 0.72, t + 0.12);
    resonator.Q.value = 2.2;
    metal.type = 'triangle';
    metal.frequency.setValueAtTime(base, t);
    metal.frequency.exponentialRampToValueAtTime(base * 0.32, t + 0.14);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(base * 2.42, t);
    overtone.frequency.exponentialRampToValueAtTime(base * 1.14, t + 0.105);
    metalGain.gain.setValueAtTime(0.001, t);
    metalGain.gain.linearRampToValueAtTime(0.092 * level, t + 0.006);
    metalGain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    metal.connect(resonator);
    overtone.connect(resonator);
    resonator.connect(metalGain);
    metalGain.connect(out);
    metal.start(t);
    overtone.start(t);
    metal.stop(t + 0.17);
    overtone.stop(t + 0.17);

    const launchBody = this.ctx.createOscillator();
    const bodyGain = this.ctx.createGain();
    launchBody.type = 'sine';
    launchBody.frequency.setValueAtTime(138, t);
    launchBody.frequency.exponentialRampToValueAtTime(48, t + 0.13);
    bodyGain.gain.setValueAtTime(0.001, t);
    bodyGain.gain.linearRampToValueAtTime((variant === 'axe' || variant === 'royal' ? 0.12 : 0.077) * level, t + 0.008);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    launchBody.connect(bodyGain);
    bodyGain.connect(out);
    launchBody.start(t);
    launchBody.stop(t + 0.16);

    const rush = this.ctx.createBufferSource();
    rush.buffer = this.noiseBuffer;
    const highpass = this.ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(1850, t);
    highpass.frequency.exponentialRampToValueAtTime(460, t + 0.14);
    const rushGain = this.ctx.createGain();
    rushGain.gain.setValueAtTime(0.088 * level, t);
    rushGain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    rush.connect(highpass);
    highpass.connect(rushGain);
    rushGain.connect(out);
    rush.start(t);
    rush.stop(t + 0.16);
  }

  /** One grounded chord before the high answering notes travel across the curtain. */
  public playRoyalDelugeSeal(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    const notes = [86, 344, 688, 1032];
    const pans = [0, -.73, .73, .12];
    notes.forEach((note, i) => {
      const end = note * (i === 0 ? .53 : .86);
      this.delugeTone(t, note, end, i === 0 ? .36 : .25, i === 0 ? .154 : .071,
        this.gatePan(pans[i], 'deluge'), i === 0 ? 'sine' : 'triangle');
    });
  }

  /** A few ascending, panned accents mark depth instead of sounding every portal. */
  public playRoyalDelugeRipple(progress: number, pan: number): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    if (t - this.lastDelugeRippleTime < .045) return;
    this.lastDelugeRippleTime = t;
    const frequency = 362 * 2 ** (progress * 1.24);
    const out = this.gatePan(pan * .73, 'deluge');
    this.delugeTone(t, frequency, frequency * .82, .172, .067 - progress * .024, out, 'triangle');
    this.delugeTone(t + .014, frequency * 2.41, frequency * 1.76, .142, .029, out, 'sine');
  }

  /** Mirrored cracks, steel rake, rolling thunder and rising brass. */
  public playRoyalDelugeWave(wave: DelugeWave, pan: number): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const t = this.ctx.currentTime;
    const base = [218, 172, 121, 144][wave];
    const duration = [.19, .36, .37, .49][wave];
    const out = this.gatePan(wave === 1 ? -.83 : wave === 3 ? .84 : pan * .61, 'deluge');
    if (wave === 1) {
      out.pan.setValueAtTime(-.83, t);
      out.pan.linearRampToValueAtTime(.81, t + .32);
    } else if (wave === 3) {
      out.pan.setValueAtTime(.84, t);
      out.pan.linearRampToValueAtTime(-.80, t + .44);
    }
    this.delugeTone(t, base, base * .43, duration, .166, out, 'triangle');
    if (wave === 0) {
      this.delugeTone(t + .018, 521, 159, .15, .103, this.gatePan(-pan * .73, 'deluge'), 'triangle');
    } else if (wave === 1) {
      this.delugeTone(t + .031, 789, 413, .31, .142, out, 'triangle');
    } else if (wave === 2) {
      this.delugeTone(t + .088, 162, 52, .323, .17, this.gatePan(-pan * .67, 'deluge'), 'triangle');
      this.delugeTone(t + .163, 173, 57, .32, .115, this.gatePan(.47, 'deluge'), 'sine');
    } else if (wave === 3) {
      this.delugeTone(t + .026, 476, 688, .40, .124, out, 'triangle');
      this.delugeTone(t + .105, 923, 1337, .33, .087, this.gatePan(.35, 'deluge'), 'sine');
      this.delugeTone(t + .170, 171, 56, .39, .15, this.gatePan(0, 'deluge'), 'sine');
    }
    const sheet = this.ctx.createBufferSource();
    sheet.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime([3920, 2840, 1640, 1780][wave], t);
    filter.frequency.exponentialRampToValueAtTime([1250, 820, 340, 3910][wave], t + duration);
    filter.Q.value = wave === 1 ? 1.45 : .80;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(.0001, t);
    gain.gain.linearRampToValueAtTime(.28, t + (wave === 1 ? .058 : .013));
    gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
    sheet.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    sheet.start(t);
    sheet.stop(t + duration + .01);
  }

  /** Light foil ticks share a limiter. An axe's low transient has its own
   * space, so a blade on the same sim beat can't mask it. */
  public playDelugeRelicContact(kind: DelugeRelic, surface: DelugeSurface): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    const axe = kind === 'axe', spear = kind === 'spear';
    if (axe) {
      if (t - this.lastDelugeThudTime < .092) return;
      this.lastDelugeThudTime = t;
    } else {
      if (t - this.lastDelugeTickTime < .056) return;
      this.lastDelugeTickTime = t;
    }
    const stone = surface === 'stone', hex = surface === 'hex';
    const pitch = stone ? .71 : hex ? 1.29 : 1;
    const out = this.delugeOutput();
    if (axe) {
      this.delugeTone(t, (hex ? 245 : 144) * pitch, hex ? 101 : 48, .149, hex ? .081 : .134, out, 'triangle', .004);
      this.delugeNoise(t, 1700 * pitch, 385 * pitch, .128, stone ? .24 : .17, out);
    } else if (spear) {
      this.delugeTone(t, 2445 * pitch, 1440 * pitch, .062, .054, out, 'sine', .002);
      this.delugeNoise(t, 5020 * pitch, 2020 * pitch, .049, .088, out);
    } else {
      this.delugeTone(t, 1570 * pitch, 645 * pitch, .088, .059, out, 'triangle', .003);
      this.delugeNoise(t, 4180 * pitch, 1150 * pitch, .082, .104, out);
    }
  }

  /** One dry crack for the break, not an additional clang on the same hit. */
  public playDelugeBreak(surface: 'body' | 'hex'): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime, hex = surface === 'hex';
    const out = this.delugeOutput();
    this.delugeNoise(t, hex ? 4650 : 2860, hex ? 860 : 460, .168, hex ? .40 : .50, out);
    this.delugeTone(t, hex ? 612 : 173, hex ? 208 : 55, .172, hex ? .14 : .23, out, 'triangle', .002);
    this.delugeTone(t, hex ? 1682 : 838, hex ? 983 : 265, .095, .074, out, 'sine', .002);
  }

  private swordOutput(): StereoPannerNode {
    if (!this.delugeSwordPan) {
      this.delugeSwordGain = this.ctx!.createGain();
      this.delugeSwordPan = this.ctx!.createStereoPanner();
      this.delugeSwordPan.connect(this.delugeSwordGain);
      this.delugeSwordGain.connect(this.masterGain!);
    }
    return this.delugeSwordPan;
  }

  /** Pull only the barrage out of the mix. Armory and the arena stay live. */
  public playDelugeSwordSeal(pan: number): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const bus = this.delugeOutput().gain;
    bus.cancelScheduledValues(t);
    bus.setTargetAtTime(.13, t, .05);
    const out = this.swordOutput();
    out.pan.setValueAtTime(pan, t);
    const cue = this.delugeSwordGain!.gain;
    cue.cancelScheduledValues(t);
    cue.setValueAtTime(1, t);
    if (this.muted) return;
    this.delugeTone(t, 150, 72, .59, .22, out, 'sine', .055);
    this.delugeTone(t + .026, 414, 396, .71, .112, out, 'triangle', .018);
    this.delugeTone(t + .066, 623, 607, .85, .083, out, 'sine', .017);
    this.delugeTone(t + .101, 1248, 1177, .71, .049, out, 'sine', .010);
    this.delugeTone(t + DELUGE_FINALE.gateOpenSeconds * .73, 314, 467, .63, .09, out, 'sine', .16);
  }

  public playDelugeSwordDescent(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    const out = this.swordOutput();
    const length = DELUGE_FINALE.descentSeconds;
    this.delugeNoise(t, 300, 173, length + .11, .23, out, length * .65);
    this.delugeTone(t + .04, 154, 45, length, .151, out, 'triangle', length * .52);
    this.delugeTone(t + .11, 386, 698, length * .67, .073, out, 'sine', .34);
    this.delugeNoise(t + length * .69, 1370, 533, length * .34, .17, out, .47);
  }

  /** A tight metallic body hit. Save the bass and rolling stone for the ground. */
  public playDelugeSwordAirContact(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    const out = this.swordOutput();
    this.delugeNoise(t, 2560, 914, .103, .27, out);
    this.delugeTone(t, 1347, 468, .139, .163, out, 'triangle', .003);
    this.delugeTone(t + .012, 546, 143, .20, .132, out, 'sine', .006);
  }

  /** Called only on terrain contact. Metal snap, sub drop, then stone tail. */
  public playDelugeSwordImpact(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    this.delugeGain?.gain.setTargetAtTime(1, t + .36, .10);
    if (this.muted) return;
    const out = this.swordOutput();
    this.delugeTone(t, 174, 27, 1.02, .87, out, 'sine', .016);
    this.delugeTone(t, 318, 53, .56, .38, out, 'triangle', .009);
    this.delugeTone(t, 1680, 572, .16, .19, out, 'sine', .002);
    this.delugeNoise(t, 3150, 440, .49, .56, out);
    // One continuous pressure tail follows the snap, not a second strike.
    this.delugeNoise(t + .041, 680, 79, 1.38, .67, out, .11);
    this.delugeTone(t + .075, 84, 36, 1.50, .32, out, 'sine', .12);
    this.delugeNoise(t + .13, 193, 51, 1.43, .25, out, .22);
  }

  /** Reset/interruption clears the scheduled cue tails, not other spells. */
  public cancelDelugeSword(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const cue = this.delugeSwordGain?.gain;
    cue?.cancelScheduledValues(t);
    cue?.setTargetAtTime(0, t, .012);
    const bus = this.delugeGain?.gain;
    bus?.cancelScheduledValues(t);
    bus?.setValueAtTime(1, t);
  }

  public resetDelugeContactAudio(): void {
    this.lastDelugeTickTime = this.lastDelugeThudTime = -Infinity;
    this.cancelDelugeSword();
  }

  private delugeNoise(t: number, start: number, end: number, life: number, level: number, out: AudioNode, attack = .002): void {
    if (!this.noiseBuffer) return;
    const ctx = this.ctx!;
    const grit = ctx.createBufferSource();
    grit.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(start, t);
    filter.frequency.exponentialRampToValueAtTime(end, t + life);
    filter.Q.value = 1.1;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.0001, t);
    gain.gain.linearRampToValueAtTime(level, t + attack);
    gain.gain.exponentialRampToValueAtTime(.0001, t + life);
    grit.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    grit.start(t);
    grit.stop(t + life + .01);
  }

  private delugeTone(t: number, start: number, end: number, life: number, level: number, out: AudioNode, type: OscillatorType, attack = .018): void {
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(start, t);
    osc.frequency.exponentialRampToValueAtTime(end, t + life);
    gain.gain.setValueAtTime(.0001, t);
    gain.gain.linearRampToValueAtTime(level, t + attack);
    gain.gain.exponentialRampToValueAtTime(.0001, t + life);
    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + life + .01);
  }

  /** Gold-metal clang with a low body hit, lightly rate-limited for rapid royal tap-spam. */
  public playGateOfBabylonImpact(
    variant: RoyalWeaponVariant, surface: DelugeSurface = 'body', level = 1,
  ): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const t = this.ctx.currentTime;
    if (t - this.lastGateImpactTime < (level < 1 ? .055 : .028) && level <= 1) return;
    this.lastGateImpactTime = t;

    const stone = surface === 'stone';
    const base = (variant === 'spear' ? 1480 : variant === 'axe' ? 680 : variant === 'royal' ? 1260 : 1040) * (stone ? 0.64 : surface === 'hex' ? 1.27 : 1);
    const clang = this.ctx.createOscillator();
    const royalBell = variant === 'royal' && (!stone || level > 1) ? this.ctx.createOscillator() : null;
    const shimmer = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    clang.type = 'triangle';
    clang.frequency.setValueAtTime(base, t);
    clang.frequency.exponentialRampToValueAtTime(base * 0.56, t + 0.19);
    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(base * 2.73, t);
    shimmer.frequency.exponentialRampToValueAtTime(base * 1.55, t + 0.24);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime((stone ? 0.049 : 0.094) * level, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    clang.connect(gain);
    shimmer.connect(gain);
    gain.connect(this.masterGain);
    clang.start(t);
    shimmer.start(t);
    clang.stop(t + 0.29);
    shimmer.stop(t + 0.29);
    if (royalBell) {
      // Jackpot relic: a second octave above the clang marks the royal treasure hit.
      const bellGain = this.ctx.createGain();
      royalBell.type = 'sine';
      royalBell.frequency.setValueAtTime(base * 2.02, t);
      royalBell.frequency.exponentialRampToValueAtTime(base * 1.21, t + 0.42);
      bellGain.gain.setValueAtTime(0.001, t);
      bellGain.gain.linearRampToValueAtTime(0.085, t + 0.01);
      bellGain.gain.exponentialRampToValueAtTime(0.001, t + 0.46);
      royalBell.connect(bellGain);
      bellGain.connect(this.masterGain);
      royalBell.start(t);
      royalBell.stop(t + 0.48);
    }

    const impactBody = this.ctx.createOscillator();
    const bodyGain = this.ctx.createGain();
    impactBody.type = 'triangle';
    impactBody.frequency.setValueAtTime(126, t);
    impactBody.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    bodyGain.gain.setValueAtTime(0.001, t);
    bodyGain.gain.linearRampToValueAtTime((stone ? 0.075 : surface === 'hex' ? 0.054 : 0.107) * level, t + 0.006);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    impactBody.connect(bodyGain);
    bodyGain.connect(this.masterGain);
    impactBody.start(t);
    impactBody.stop(t + 0.21);

    const grit = this.ctx.createBufferSource();
    grit.buffer = this.noiseBuffer;
    const gritFilter = this.ctx.createBiquadFilter();
    gritFilter.type = 'bandpass';
    gritFilter.frequency.setValueAtTime(2400, t);
    gritFilter.frequency.exponentialRampToValueAtTime(520, t + 0.12);
    gritFilter.Q.value = 0.9;
    const gritGain = this.ctx.createGain();
    gritGain.gain.setValueAtTime((stone ? 0.124 : 0.064) * level, t);
    gritGain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    grit.connect(gritFilter);
    gritFilter.connect(gritGain);
    gritGain.connect(this.masterGain);
    grit.start(t);
    grit.stop(t + 0.15);
  }

  /** A resolved chord and a low bloom, reserved for the sixth confirmed hit. */
  public playGateTreasuryDetonation(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, t);
    master.gain.linearRampToValueAtTime(0.15, t + 0.012);
    master.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);
    master.connect(this.masterGain);
    for (const [i, hz] of [88, 440, 660, 880].entries()) {
      const osc = this.ctx.createOscillator();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(hz, t);
      if (i === 0) osc.frequency.exponentialRampToValueAtTime(40, t + 0.24);
      osc.connect(master);
      osc.start(t + i * 0.019);
      osc.stop(t + 0.49);
    }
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

  /**
   * Section 2.1: Iconic anime time-dilation bass drop + shimmering crystalline just-evade chime!
   */
  public playPerfectDodge(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // Smooth time-warp sub dive
    const sub = this.ctx.createOscillator();
    const subG = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(165, t);
    sub.frequency.exponentialRampToValueAtTime(34, t + 0.34);
    subG.gain.setValueAtTime(0.55, t);
    subG.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    sub.connect(subG);
    subG.connect(this.masterGain);
    sub.start(t);
    sub.stop(t + 0.4);

    // Rising crystalline dual-harmonic chime (signals Instant Zoltraak ready!)
    const freqs = [980, 1480, 1975];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = idx === 2 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, t + idx * 0.032);
      osc.frequency.exponentialRampToValueAtTime(f * 1.12, t + 0.38);
      g.gain.setValueAtTime(0.001, t + idx * 0.032);
      g.gain.linearRampToValueAtTime(0.24 - idx * 0.04, t + idx * 0.032 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.44);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t + idx * 0.032);
      osc.stop(t + 0.46);
    });
  }

  /**
   * Section 2.3A: Heavy concrete kick-off punch + crisp supersonic snap!
   */
  public playWallKick(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;

    const thud = this.ctx.createOscillator();
    const thudG = this.ctx.createGain();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(145, t);
    thud.frequency.exponentialRampToValueAtTime(42, t + 0.16);
    thudG.gain.setValueAtTime(0.7, t);
    thudG.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    thud.connect(thudG);
    thudG.connect(this.masterGain);
    thud.start(t);
    thud.stop(t + 0.2);

    const crack = this.ctx.createBufferSource();
    crack.buffer = this.noiseBuffer;
    const bpf = this.ctx.createBiquadFilter();
    bpf.type = 'bandpass';
    bpf.frequency.setValueAtTime(1400, t);
    bpf.frequency.exponentialRampToValueAtTime(420, t + 0.18);
    bpf.Q.value = 1.2;
    const nG = this.ctx.createGain();
    nG.gain.setValueAtTime(0.5, t);
    nG.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    crack.connect(bpf);
    bpf.connect(nG);
    nG.connect(this.masterGain);
    crack.start(t);
    crack.stop(t + 0.22);
  }

  /**
   * Section 2.2: Rhythmic plasma tug-of-war crackle pitched dynamically by clash momentum!
   */
  public playBeamClashPulse(progress: number): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const pitch = 210 + Math.max(0, Math.min(1, progress)) * 340;

    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(pitch, t);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.32, t + 0.11);
    const lpf = this.ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.value = 1900;
    g.gain.setValueAtTime(0.24, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    osc.connect(lpf);
    lpf.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  public playBeamClashFinish(playerWon: boolean): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    this.playExplosion(1.9);

    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = playerWon ? 'triangle' : 'sawtooth';
    osc.frequency.setValueAtTime(playerWon ? 520 : 180, t);
    osc.frequency.exponentialRampToValueAtTime(playerWon ? 1240 : 38, t + 0.36);
    g.gain.setValueAtTime(0.36, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.44);
  }

  /**
   * 2A: Crystalline ascending multi-circle fan chime when summoning Homing Zoltraak Barrage!
   */
  public playSalvoSummon(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const notes = [660, 880, 1100, 1320, 1760];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i % 2 === 0 ? 'triangle' : 'sine';
      const st = t + i * 0.028;
      osc.frequency.setValueAtTime(freq, st);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, st + 0.22);
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.16, st + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(st);
      osc.stop(st + 0.3);
    });
  }

  /**
   * 3A: Menacing 6-point laser cage lock-on harmonic warning!
   */
  public playCageLock(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      const st = t + i * 0.09;
      osc.frequency.setValueAtTime(420 + i * 190, st);
      osc.frequency.exponentialRampToValueAtTime(860 + i * 240, st + 0.16);
      const lpf = this.ctx.createBiquadFilter();
      lpf.type = 'bandpass';
      lpf.frequency.value = 1500;
      lpf.Q.value = 2.0;
      g.gain.setValueAtTime(0.18, st);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.22);
      osc.connect(lpf);
      lpf.connect(g);
      g.connect(this.masterGain);
      osc.start(st);
      osc.stop(st + 0.24);
    }
  }

  /**
   * 3B: Deep celestial skyfall sigil roar when Boss ascends for Skyfall Meteor Rain!
   */
  public playSkyfallSummon(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const sub = this.ctx.createOscillator();
    const subG = this.ctx.createGain();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(115, t);
    sub.frequency.exponentialRampToValueAtTime(42, t + 0.85);
    const lpf = this.ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(680, t);
    lpf.frequency.exponentialRampToValueAtTime(180, t + 0.85);
    subG.gain.setValueAtTime(0.45, t);
    subG.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    sub.connect(lpf);
    lpf.connect(subG);
    subG.connect(this.masterGain);
    sub.start(t);
    sub.stop(t + 0.92);

    // High ominous celestial bell harmonic
    const bell = this.ctx.createOscillator();
    const bellG = this.ctx.createGain();
    bell.type = 'sine';
    bell.frequency.setValueAtTime(740, t);
    bell.frequency.exponentialRampToValueAtTime(520, t + 0.78);
    bellG.gain.setValueAtTime(0.18, t);
    bellG.gain.exponentialRampToValueAtTime(0.001, t + 0.82);
    bell.connect(bellG);
    bellG.connect(this.masterGain);
    bell.start(t);
    bell.stop(t + 0.84);
  }

  /**
   * Stage 10 (C3): Crisp spatial warp snap + ethereal crystalline shimmer for Arcane Blink teleport!
   */
  public playBlinkAimStart(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.exponentialRampToValueAtTime(340, t + 0.16);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.2);
  }

  public playArcaneBlink(mode: 'warp' | 'phase' | 'rooftop' | 'ambush' = 'warp'): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // 1. Reverse-suction vacuum bass implosion (air getting ripped into a fold in space!)
    const vac = this.ctx.createOscillator();
    const vacG = this.ctx.createGain();
    vac.type = 'sine';
    vac.frequency.setValueAtTime(52, t);
    vac.frequency.exponentialRampToValueAtTime(mode === 'ambush' ? 240 : 185, t + 0.045);
    vac.frequency.exponentialRampToValueAtTime(34, t + 0.24);
    vacG.gain.setValueAtTime(0.08, t);
    vacG.gain.linearRampToValueAtTime(0.56, t + 0.048);
    vacG.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    vac.connect(vacG);
    vacG.connect(this.masterGain);
    vac.start(t);
    vac.stop(t + 0.3);

    // 2. Razor dimensional glass-crack burst right at snap frame (t + 0.038s)
    if (this.noiseBuffer) {
      const tear = this.ctx.createBufferSource();
      tear.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(mode === 'phase' ? 5400 : 4200, t + 0.03);
      bp.frequency.exponentialRampToValueAtTime(920, t + 0.22);
      bp.Q.value = 3.6;
      const tG = this.ctx.createGain();
      tG.gain.setValueAtTime(0.38, t + 0.03);
      tG.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      tear.connect(bp);
      bp.connect(tG);
      tG.connect(this.masterGain);
      tear.start(t + 0.03);
      tear.stop(t + 0.25);
    }

    // 3. Ethereal crystalline spatial chime chord tail (unmistakably Arcane Dimensional Magic!)
    const freqs =
      mode === 'ambush'
        ? [880, 1318, 1760, 2637]
        : mode === 'phase'
          ? [740, 1174, 1661, 2217]
          : [659, 987, 1480, 2093];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      const st = t + 0.038 + idx * 0.016;
      osc.frequency.setValueAtTime(f, st);
      osc.frequency.exponentialRampToValueAtTime(f * 1.12, st + 0.22);
      g.gain.setValueAtTime(0.15 - idx * 0.022, st);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(st);
      osc.stop(st + 0.3);
    });
  }

  public playDecoyShatter(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const tones = [1480, 1980, 2640, 3120];
    tones.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      const st = t + idx * 0.02;
      osc.frequency.setValueAtTime(f, st);
      osc.frequency.exponentialRampToValueAtTime(f * 0.78, st + 0.2);
      g.gain.setValueAtTime(0.12, st);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.22);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(st);
      osc.stop(st + 0.24);
    });
  }

  /**
   * Grimoire 3-Deck Quick-Swap SFX: crisp arcane folio flutter + crystalline harmonic shift!
   */
  public playGrimoireSwap(toDeckB: boolean): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // 1. Crisp magical page-turn / rune-circle whoosh (short filtered noise burst)
    if (this.noiseBuffer) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(toDeckB ? 1600 : 1200, t);
      bp.frequency.exponentialRampToValueAtTime(toDeckB ? 2800 : 3400, t + 0.14);
      bp.Q.value = 2.2;
      const nG = this.ctx.createGain();
      nG.gain.setValueAtTime(0.001, t);
      nG.gain.linearRampToValueAtTime(0.18, t + 0.025);
      nG.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      noise.connect(bp);
      bp.connect(nG);
      nG.connect(this.masterGain);
      noise.start(t);
      noise.stop(t + 0.18);
    }

    // 2. Signature 3-note arcane chime chord (Deck A = luminous cyan major-9, Deck B = deep eclipse violet)
    const notes = toDeckB ? [587.3, 739.9, 1174.6] : [523.25, 783.99, 1318.5];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      const st = t + i * 0.032;
      osc.frequency.setValueAtTime(freq, st);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.03, st + 0.24);
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.14 - i * 0.02, st + 0.014);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(st);
      osc.stop(st + 0.3);
    });
  }

  /**
   * Dismantle Charge SFX: high-tension razor metallic resonance rising in pitch!
   */
  public playDismantleCharge(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(340, t);
    osc.frequency.exponentialRampToValueAtTime(1480, t + 0.44);

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1200, t);
    bp.frequency.exponentialRampToValueAtTime(3600, t + 0.44);
    bp.Q.value = 5.5;

    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.48);

    osc.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.5);
  }

  /**
   * Dismantle Release SFX: Razor Spatial Snap + Vacuum Sub-Bass Implosion + Concrete Shear!
   */
  public playDismantleRelease(slicedBuildings: number): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // 1. Ultra-sharp metallic razor slash snap
    if (this.noiseBuffer) {
      const slash = this.ctx.createBufferSource();
      slash.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(5200, t);
      hp.frequency.exponentialRampToValueAtTime(1100, t + 0.22);
      hp.Q.value = 1.6;
      const sG = this.ctx.createGain();
      sG.gain.setValueAtTime(0.52, t);
      sG.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      slash.connect(hp);
      hp.connect(sG);
      sG.connect(this.masterGain);
      slash.start(t);
      slash.stop(t + 0.28);
    }

    // 2. High crystalline blade ring overtone
    const ring = this.ctx.createOscillator();
    const rG = this.ctx.createGain();
    ring.type = 'triangle';
    ring.frequency.setValueAtTime(2480, t);
    ring.frequency.exponentialRampToValueAtTime(1320, t + 0.34);
    rG.gain.setValueAtTime(0.24, t);
    rG.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
    ring.connect(rG);
    rG.connect(this.masterGain);
    ring.start(t);
    ring.stop(t + 0.38);

    // 3. Vacuum sub-bass implosion right on the pitch-black impact frame!
    const sub = this.ctx.createOscillator();
    const subG = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(145, t + 0.04);
    sub.frequency.exponentialRampToValueAtTime(28, t + 0.52);
    subG.gain.setValueAtTime(0.001, t);
    subG.gain.linearRampToValueAtTime(0.62, t + 0.055);
    subG.gain.exponentialRampToValueAtTime(0.001, t + 0.56);
    sub.connect(subG);
    subG.connect(this.masterGain);
    sub.start(t);
    sub.stop(t + 0.58);

    // 4. Deep concrete shearing groan if buildings were severed!
    if (slicedBuildings > 0 && this.noiseBuffer) {
      const shear = this.ctx.createBufferSource();
      shear.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(420, t + 0.14);
      lp.frequency.exponentialRampToValueAtTime(95, t + 0.78);
      const shG = this.ctx.createGain();
      shG.gain.setValueAtTime(0.001, t + 0.12);
      shG.gain.linearRampToValueAtTime(0.32, t + 0.22);
      shG.gain.exponentialRampToValueAtTime(0.001, t + 0.82);
      shear.connect(lp);
      lp.connect(shG);
      shG.connect(this.masterGain);
      shear.start(t + 0.12);
      shear.stop(t + 0.85);
    }
  }

  /**
   * Cleave Ranged Razor SFX: Crisp high-velocity metallic air-rending slash!
   */
  public playCleaveRazor(overcharge = false): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    if (this.noiseBuffer) {
      const n = this.ctx.createBufferSource();
      n.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(overcharge ? 6400 : 5200, t);
      bp.frequency.exponentialRampToValueAtTime(1400, t + 0.085);
      bp.Q.value = 2.4;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(overcharge ? 0.28 : 0.2, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
      n.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      n.start(t);
      n.stop(t + 0.1);
    }

    const osc = this.ctx.createOscillator();
    const g2 = this.ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = (overcharge ? 2600 : 2100) + Math.random() * 420;
    osc.frequency.setValueAtTime(baseFreq, t);
    osc.frequency.exponentialRampToValueAtTime(680, t + 0.075);
    g2.gain.setValueAtTime(overcharge ? 0.13 : 0.09, t);
    g2.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(g2);
    g2.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.085);
  }

  /**
   * TRUE CLEAVE Web Etching SFX: Rapid 4-tick Sukuna spiderweb carving sound ("tkt-tkt-tkt-tkt!")
   */
  public playCleaveWebEtch(overcharge = false): void {
    if (!this.ctx || !this.masterGain) return;
    const t0 = this.ctx.currentTime;

    const ticks = overcharge ? 5 : 4;
    for (let i = 0; i < ticks; i++) {
      const dt = i * 0.032;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      const fStart = 3200 + i * 380 + (overcharge ? 500 : 0);
      osc.frequency.setValueAtTime(fStart, t0 + dt);
      osc.frequency.exponentialRampToValueAtTime(1150, t0 + dt + 0.028);
      g.gain.setValueAtTime(0.095, t0 + dt);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dt + 0.032);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t0 + dt);
      osc.stop(t0 + dt + 0.036);
    }

    if (this.noiseBuffer) {
      const n = this.ctx.createBufferSource();
      n.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(3400, t0);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.18, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.15);
      n.connect(hp);
      hp.connect(g);
      g.connect(this.masterGain);
      n.start(t0);
      n.stop(t0 + 0.16);
    }
  }

  /**
   * TRUE CLEAVE SNAP & Cube Shatter SFX: Sharp spatial snap + crisp tumbling rock cube burst!
   */
  public playCleaveShatter(isBossHit: boolean, overcharge = false): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // 1. Crisp spatial SNAP transient
    const snap = this.ctx.createOscillator();
    const sG = this.ctx.createGain();
    snap.type = 'sine';
    snap.frequency.setValueAtTime(isBossHit ? 210 : 165, t);
    snap.frequency.exponentialRampToValueAtTime(38, t + 0.19);
    sG.gain.setValueAtTime(overcharge ? 0.44 : 0.34, t);
    sG.gain.exponentialRampToValueAtTime(0.001, t + 0.21);
    snap.connect(sG);
    sG.connect(this.masterGain);
    snap.start(t);
    snap.stop(t + 0.22);

    // 2. High razor resonance + concrete cube crunch
    if (this.noiseBuffer) {
      const crunch = this.ctx.createBufferSource();
      crunch.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(isBossHit ? 3800 : 1600, t);
      bp.frequency.exponentialRampToValueAtTime(isBossHit ? 1200 : 380, t + 0.24);
      bp.Q.value = 1.1;
      const cG = this.ctx.createGain();
      cG.gain.setValueAtTime(overcharge ? 0.38 : 0.28, t);
      cG.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      crunch.connect(bp);
      bp.connect(cG);
      cG.connect(this.masterGain);
      crunch.start(t);
      crunch.stop(t + 0.28);
    }
  }

  /**
   * FUGA Stage 1 ("Open" / Flame Bow Draw): Deep resonant furnace ignition + rising fire-bow tension!
   */
  public playFugaOpen(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // 1. Resonant metallic "Open" bell-chime undertone (iconic quiet tension before inferno)
    const chime = this.ctx.createOscillator();
    const chG = this.ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(520, t);
    chime.frequency.exponentialRampToValueAtTime(340, t + 0.52);
    chG.gain.setValueAtTime(0.22, t);
    chG.gain.exponentialRampToValueAtTime(0.001, t + 0.56);
    chime.connect(chG);
    chG.connect(this.masterGain);
    chime.start(t);
    chime.stop(t + 0.58);

    // 2. Rising furnace plasma draw hum (0.0 -> 0.62s)
    const hum = this.ctx.createOscillator();
    const hG = this.ctx.createGain();
    hum.type = 'sawtooth';
    hum.frequency.setValueAtTime(95, t);
    hum.frequency.exponentialRampToValueAtTime(310, t + 0.6);
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(320, t);
    lp.frequency.exponentialRampToValueAtTime(1650, t + 0.6);
    hG.gain.setValueAtTime(0.02, t);
    hG.gain.linearRampToValueAtTime(0.24, t + 0.54);
    hG.gain.exponentialRampToValueAtTime(0.001, t + 0.64);
    hum.connect(lp);
    lp.connect(hG);
    hG.connect(this.masterGain);
    hum.start(t);
    hum.stop(t + 0.66);

    // 3. Swirling fire-bow crackle whoosh
    if (this.noiseBuffer) {
      const fire = this.ctx.createBufferSource();
      fire.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(520, t);
      bp.frequency.exponentialRampToValueAtTime(2400, t + 0.6);
      bp.Q.value = 1.4;
      const fG = this.ctx.createGain();
      fG.gain.setValueAtTime(0.04, t);
      fG.gain.linearRampToValueAtTime(0.32, t + 0.52);
      fG.gain.exponentialRampToValueAtTime(0.001, t + 0.64);
      fire.connect(bp);
      bp.connect(fG);
      fG.connect(this.masterGain);
      fire.start(t);
      fire.stop(t + 0.66);
    }
  }

  /**
   * FUGA Stage 2 (Arrow Release): Blazing bowstring TWANG + supersonic jet-flame roar!
   */
  public playFugaRelease(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    const twang = this.ctx.createOscillator();
    const twG = this.ctx.createGain();
    twang.type = 'triangle';
    twang.frequency.setValueAtTime(420, t);
    twang.frequency.exponentialRampToValueAtTime(85, t + 0.24);
    twG.gain.setValueAtTime(0.45, t);
    twG.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    twang.connect(twG);
    twG.connect(this.masterGain);
    twang.start(t);
    twang.stop(t + 0.28);

    if (this.noiseBuffer) {
      const jet = this.ctx.createBufferSource();
      jet.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2800, t);
      bp.frequency.exponentialRampToValueAtTime(620, t + 0.42);
      bp.Q.value = 0.9;
      const jG = this.ctx.createGain();
      jG.gain.setValueAtTime(0.46, t);
      jG.gain.exponentialRampToValueAtTime(0.001, t + 0.46);
      jet.connect(bp);
      bp.connect(jG);
      jG.connect(this.masterGain);
      jet.start(t);
      jet.stop(t + 0.48);
    }
  }

  /**
   * FUGA Stage 3 (Shibuya Thermobaric Detonation):
   * 0.055s vacuum suck-in -> MONSTER SUB-BASS DROP + 1.8s roaring furnace firestorm!
   */
  public playFugaDetonate(dustStacks: number): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const power = 1 + Math.min(5, dustStacks) * 0.06;

    // 1. Brief vacuum implosion thump (0.0 -> 0.06s)
    const vac = this.ctx.createOscillator();
    const vG = this.ctx.createGain();
    vac.type = 'sine';
    vac.frequency.setValueAtTime(260, t);
    vac.frequency.exponentialRampToValueAtTime(52, t + 0.06);
    vG.gain.setValueAtTime(0.28, t);
    vG.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
    vac.connect(vG);
    vG.connect(this.masterGain);
    vac.start(t);
    vac.stop(t + 0.07);

    // 2. Colossal Thermobaric Sub-Bass Shockwave Drop (t + 0.055s)
    const sub = this.ctx.createOscillator();
    const subG = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(165, t + 0.055);
    sub.frequency.exponentialRampToValueAtTime(24, t + 0.95);
    subG.gain.setValueAtTime(0.001, t);
    subG.gain.linearRampToValueAtTime(Math.min(0.88, 0.72 * power), t + 0.075);
    subG.gain.exponentialRampToValueAtTime(0.001, t + 1.15);
    sub.connect(subG);
    subG.connect(this.masterGain);
    sub.start(t + 0.05);
    sub.stop(t + 1.18);

    // 3. Roaring Shibuya Furnace Firestorm Column (1.75s sustained blaze)
    if (this.noiseBuffer) {
      const roar = this.ctx.createBufferSource();
      roar.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2200, t + 0.055);
      lp.frequency.exponentialRampToValueAtTime(340, t + 1.65);
      const rG = this.ctx.createGain();
      rG.gain.setValueAtTime(0.001, t);
      rG.gain.linearRampToValueAtTime(Math.min(0.68, 0.54 * power), t + 0.09);
      rG.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
      roar.connect(lp);
      lp.connect(rG);
      rG.connect(this.masterGain);
      roar.start(t + 0.05);
      roar.stop(t + 1.85);
    }
  }

  /**
   * KING OF CURSES — WORLD-CUTTING SLASH 3-Stage Villain Chant Audio:
   * Dark minor cursed shrine gong + oppressive 34Hz sub-bass dread drone + Black-Flash crackle!
   */
  public playWcsChant(stage: 1 | 2 | 3): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // 1. Oppressive Abyssal Sub-Bass Dread Drone (feels like villain cursed pressure crushing the air!)
    const drone = this.ctx.createOscillator();
    const droneG = this.ctx.createGain();
    drone.type = 'sawtooth';
    const droneLp = this.ctx.createBiquadFilter();
    droneLp.type = 'lowpass';
    droneLp.frequency.setValueAtTime(110 + stage * 35, t);
    const subFreq = stage === 1 ? 38 : stage === 2 ? 44 : 52;
    drone.frequency.setValueAtTime(subFreq, t);
    drone.frequency.exponentialRampToValueAtTime(subFreq * 0.78, t + 0.52);
    droneG.gain.setValueAtTime(0.001, t);
    droneG.gain.linearRampToValueAtTime(0.32 + stage * 0.06, t + 0.04);
    droneG.gain.exponentialRampToValueAtTime(0.001, t + 0.56);
    drone.connect(droneLp);
    droneLp.connect(droneG);
    droneG.connect(this.masterGain);
    drone.start(t);
    drone.stop(t + 0.58);

    // 2. Sinister Minor-Interval Shrine Toll (eerie dissonant tritone on Stage 3 Twin Meteors!)
    const bellRoot = stage === 1 ? 392 : stage === 2 ? 466 : 554;
    const partials = stage === 3 ? [bellRoot, bellRoot * 1.414, bellRoot * 0.5] : [bellRoot, bellRoot * 1.189];
    for (const freq of partials) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.92, t + 0.44);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.14 + stage * 0.025, t + 0.014);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.5);
    }

    // 3. Sharp Black-Flash Cursed Lightning Snap
    if (this.noiseBuffer) {
      const n = this.ctx.createBufferSource();
      n.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600 * stage, t);
      bp.Q.value = 3.8;
      const nG = this.ctx.createGain();
      nG.gain.setValueAtTime(0.001, t);
      nG.gain.linearRampToValueAtTime(0.16 + stage * 0.05, t + 0.015);
      nG.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      n.connect(bp);
      bp.connect(nG);
      nG.connect(this.masterGain);
      n.start(t);
      n.stop(t + 0.3);
    }
  }

  /**
   * KING OF CURSES — WORLD-CUTTING SLASH Detonation:
   * - 70ms DEAD SILENCE (during pitch-black single white razor frame!)
   * -> Twin Ultra-Sharp Glass/Dimension Severing Rip
   * -> Colossal 20Hz Tectonic Sub-Bass Abyss Drop (2.2s rumbling dread!)
   */
  public playWcsRelease(slicedCount: number): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const scaleBoost = 1 + Math.min(0.42, slicedCount * 0.09);

    // 0. Instant crisp blade-unsheathe click right on frame 0 (0.00s) before the 70ms vacuum drop!
    const snap = this.ctx.createOscillator();
    const snapG = this.ctx.createGain();
    snap.type = 'sine';
    snap.frequency.setValueAtTime(2800, t);
    snap.frequency.exponentialRampToValueAtTime(420, t + 0.045);
    snapG.gain.setValueAtTime(0.28, t);
    snapG.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    snap.connect(snapG);
    snapG.connect(this.masterGain);
    snap.start(t);
    snap.stop(t + 0.055);

    const dropAt = t + 0.072; // 72ms Dead Silence tension beat!

    // 1. Twin Dissonant Dimensional Glass/Steel Rip (melengking dingin membelah ruang!)
    for (const startHz of [3800, 2680]) {
      const rip = this.ctx.createOscillator();
      const ripG = this.ctx.createGain();
      rip.type = 'sawtooth';
      rip.frequency.setValueAtTime(startHz, dropAt);
      rip.frequency.exponentialRampToValueAtTime(115, dropAt + 0.62);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(startHz * 0.75, dropAt);
      bp.frequency.exponentialRampToValueAtTime(320, dropAt + 0.62);
      bp.Q.value = 2.6;
      ripG.gain.setValueAtTime(0.001, t);
      ripG.gain.setValueAtTime(0.001, dropAt - 0.005);
      ripG.gain.linearRampToValueAtTime(0.34 * scaleBoost, dropAt + 0.012);
      ripG.gain.exponentialRampToValueAtTime(0.001, dropAt + 0.68);
      rip.connect(bp);
      bp.connect(ripG);
      ripG.connect(this.masterGain);
      rip.start(dropAt);
      rip.stop(dropAt + 0.7);
    }

    // 2. MONSTER 20Hz Tectonic Sub-Bass Abyss Drop (2.1s deep villain tremor!)
    const sub = this.ctx.createOscillator();
    const subG = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(135, dropAt);
    sub.frequency.exponentialRampToValueAtTime(20, dropAt + 1.85);
    subG.gain.setValueAtTime(0.001, t);
    subG.gain.setValueAtTime(0.001, dropAt - 0.005);
    subG.gain.linearRampToValueAtTime(Math.min(0.95, 0.86 * scaleBoost), dropAt + 0.025);
    subG.gain.exponentialRampToValueAtTime(0.001, dropAt + 2.15);
    sub.connect(subG);
    subG.connect(this.masterGain);
    sub.start(dropAt);
    sub.stop(dropAt + 2.2);

    // 3. Dimensional Void Roar & Shattering Reality Debris Tail
    if (this.noiseBuffer) {
      const tear = this.ctx.createBufferSource();
      tear.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(5600, dropAt);
      lp.frequency.exponentialRampToValueAtTime(160, dropAt + 1.75);
      const tG = this.ctx.createGain();
      tG.gain.setValueAtTime(0.001, t);
      tG.gain.setValueAtTime(0.001, dropAt - 0.005);
      tG.gain.linearRampToValueAtTime(Math.min(0.78, 0.65 * scaleBoost), dropAt + 0.022);
      tG.gain.exponentialRampToValueAtTime(0.001, dropAt + 1.85);
      tear.connect(lp);
      lp.connect(tG);
      tG.connect(this.masterGain);
      tear.start(dropAt);
      tear.stop(dropAt + 1.9);
    }
  }

  /**
   * Reverse Cursed Technique (反転術式): High-pressure sizzling steam hiss + warm ascending positive chime!
   */
  public playRctHeal(major = true): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // 1. High-pressure regenerative steam hiss (bandpass-swept noise)
    if (this.noiseBuffer) {
      const steam = this.ctx.createBufferSource();
      steam.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600, t);
      bp.frequency.exponentialRampToValueAtTime(4200, t + 0.28);
      bp.frequency.exponentialRampToValueAtTime(1100, t + 0.72);
      bp.Q.value = 1.4;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(major ? 0.34 : 0.2, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, t + (major ? 0.76 : 0.45));
      steam.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      steam.start(t);
      steam.stop(t + 0.8);
    }

    // 2. Positive Cursed Energy harmonic chime (clean major fifth shimmer!)
    const freqs = major ? [523.25, 783.99, 1046.5] : [587.33, 880.0];
    freqs.forEach((f, idx) => {
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      osc.type = 'sine';
      const startAt = t + idx * 0.035;
      osc.frequency.setValueAtTime(f, startAt);
      osc.frequency.exponentialRampToValueAtTime(f * 1.08, startAt + 0.42);
      g.gain.setValueAtTime(0.001, startAt);
      g.gain.linearRampToValueAtTime(major ? 0.14 : 0.09, startAt + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, startAt + 0.48);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(startAt);
      osc.stop(startAt + 0.52);
    });
  }

  /**
   * Domain Amplification (領域展延): Liquid dark cursed-energy mantle wrapping around the body!
   */
  public playDomainAmpStart(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    for (const freq of [64, 96]) {
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.45, t + 0.16);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.85, t + 0.46);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(220, t);
      lp.frequency.exponentialRampToValueAtTime(760, t + 0.14);
      lp.frequency.exponentialRampToValueAtTime(190, t + 0.48);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.22, t + 0.035);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.52);
    }
  }

  /**
   * Domain Amplification Neutralize / Absorb: Deep muffled liquid THWUM + electric dissipate!
   */
  public playDomainAmpAbsorb(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    const thump = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(190, t);
    thump.frequency.exponentialRampToValueAtTime(48, t + 0.22);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.36, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    thump.connect(g);
    g.connect(this.masterGain);
    thump.start(t);
    thump.stop(t + 0.28);

    const fizz = this.ctx.createOscillator();
    const fg = this.ctx.createGain();
    fizz.type = 'sine';
    fizz.frequency.setValueAtTime(1180, t);
    fizz.frequency.exponentialRampToValueAtTime(340, t + 0.18);
    fg.gain.setValueAtTime(0.14, t);
    fg.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    fizz.connect(fg);
    fg.connect(this.masterGain);
    fizz.start(t);
    fizz.stop(t + 0.22);
  }

  /**
   * ICONIC JJK BLACK FLASH (黒閃 · KOKUSEN!):
   * - 36ms spatial vacuum snap -> Massive thunderous lightning whip crack -> 34Hz distorted cursed bass slam!
   */
  public playBlackFlash(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // 0. Micro spatial-compression click right on frame 0
    const pre = this.ctx.createOscillator();
    const preG = this.ctx.createGain();
    pre.type = 'sine';
    pre.frequency.setValueAtTime(2200, t);
    pre.frequency.exponentialRampToValueAtTime(180, t + 0.032);
    preG.gain.setValueAtTime(0.26, t);
    preG.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
    pre.connect(preG);
    preG.connect(this.masterGain);
    pre.start(t);
    pre.stop(t + 0.038);

    const hitAt = t + 0.038;

    // 1. Colossal 34Hz Black Flash Spatial Bass Slam
    const bass = this.ctx.createOscillator();
    const bassG = this.ctx.createGain();
    bass.type = 'sine';
    bass.frequency.setValueAtTime(165, hitAt);
    bass.frequency.exponentialRampToValueAtTime(32, hitAt + 0.72);
    bassG.gain.setValueAtTime(0.001, t);
    bassG.gain.setValueAtTime(0.001, hitAt - 0.004);
    bassG.gain.linearRampToValueAtTime(0.88, hitAt + 0.015);
    bassG.gain.exponentialRampToValueAtTime(0.001, hitAt + 0.95);
    bass.connect(bassG);
    bassG.connect(this.masterGain);
    bass.start(hitAt);
    bass.stop(hitAt + 1.0);

    // 2. Twin Metallic Spatial Lightning Crack (KOKUSEN dissonant ring!)
    for (const [hz1, hz2] of [
      [3400, 290],
      [2150, 145],
    ]) {
      const z = this.ctx.createOscillator();
      const zG = this.ctx.createGain();
      z.type = 'sawtooth';
      z.frequency.setValueAtTime(hz1, hitAt);
      z.frequency.exponentialRampToValueAtTime(hz2, hitAt + 0.42);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(hz1 * 0.7, hitAt);
      bp.frequency.exponentialRampToValueAtTime(480, hitAt + 0.42);
      bp.Q.value = 3.2;
      zG.gain.setValueAtTime(0.001, t);
      zG.gain.setValueAtTime(0.001, hitAt - 0.004);
      zG.gain.linearRampToValueAtTime(0.38, hitAt + 0.01);
      zG.gain.exponentialRampToValueAtTime(0.001, hitAt + 0.48);
      z.connect(bp);
      bp.connect(zG);
      zG.connect(this.masterGain);
      z.start(hitAt);
      z.stop(hitAt + 0.5);
    }

    // 3. Electric Static Lightning Crackle Tail
    if (this.noiseBuffer) {
      const crack = this.ctx.createBufferSource();
      crack.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(1400, hitAt);
      const cG = this.ctx.createGain();
      cG.gain.setValueAtTime(0.001, t);
      cG.gain.setValueAtTime(0.001, hitAt - 0.004);
      cG.gain.linearRampToValueAtTime(0.54, hitAt + 0.012);
      cG.gain.exponentialRampToValueAtTime(0.001, hitAt + 0.58);
      crack.connect(hp);
      hp.connect(cG);
      cG.connect(this.masterGain);
      crack.start(hitAt);
      crack.stop(hitAt + 0.62);
    }
  }

  /**
   * Cursed Air-Step (空中跳躍): Escalating 3-stage supersonic air-foothold boom!
   * Stage 1: Air-Kick Boom · Stage 2: Twin Razor Fan Crack · Stage 3: SKY-BREAKER Sonic Sub-Drop + X-Slash Rip!
   */
  public playCursedAirStep(isChase = false, chainStage: 1 | 2 | 3 = 1): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const boost = 1 + (chainStage - 1) * 0.24;

    // 1. Sub-bass concussive air-kick slam (deeper & louder on Step II / Step III Sky-Breaker!)
    const kick = this.ctx.createOscillator();
    const kG = this.ctx.createGain();
    kick.type = 'sine';
    kick.frequency.setValueAtTime((isChase ? 185 : 155) + chainStage * 22, t);
    kick.frequency.exponentialRampToValueAtTime(chainStage === 3 ? 24 : 34, t + (chainStage === 3 ? 0.36 : 0.22));
    kG.gain.setValueAtTime(0.001, t);
    kG.gain.linearRampToValueAtTime(Math.min(0.88, (isChase ? 0.62 : 0.50) * boost), t + 0.009);
    kG.gain.exponentialRampToValueAtTime(0.001, t + (chainStage === 3 ? 0.42 : 0.28));
    kick.connect(kG);
    kG.connect(this.masterGain);
    kick.start(t);
    kick.stop(t + 0.44);

    // 2. High-velocity sonic-boom whip crack
    if (this.noiseBuffer) {
      const whip = this.ctx.createBufferSource();
      whip.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2800 + chainStage * 600, t);
      bp.frequency.exponentialRampToValueAtTime(340, t + 0.30);
      bp.Q.value = 1.5;
      const wG = this.ctx.createGain();
      wG.gain.setValueAtTime(0.001, t);
      wG.gain.linearRampToValueAtTime(Math.min(0.68, (isChase ? 0.46 : 0.36) * boost), t + 0.01);
      wG.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      whip.connect(bp);
      bp.connect(wG);
      wG.connect(this.masterGain);
      whip.start(t);
      whip.stop(t + 0.36);
    }

    // 3. Dismantle Chainsaw whir + Step II/III Flying Razor Slash Rip!
    const whir = this.ctx.createOscillator();
    const wLp = this.ctx.createBiquadFilter();
    const whG = this.ctx.createGain();
    whir.type = 'sawtooth';
    whir.frequency.setValueAtTime(240 * boost, t + 0.015);
    whir.frequency.exponentialRampToValueAtTime(640 * boost, t + 0.14);
    whir.frequency.exponentialRampToValueAtTime(160, t + 0.42);
    wLp.type = 'bandpass';
    wLp.frequency.setValueAtTime(1600 * boost, t);
    wLp.Q.value = 2.6;
    whG.gain.setValueAtTime(0.001, t);
    whG.gain.linearRampToValueAtTime(0.18 * boost, t + 0.03);
    whG.gain.exponentialRampToValueAtTime(0.001, t + 0.44);
    whir.connect(wLp);
    wLp.connect(whG);
    whG.connect(this.masterGain);
    whir.start(t);
    whir.stop(t + 0.46);

    if (chainStage >= 2) {
      const slashHz = chainStage === 3 ? [3600, 2400] : [2600];
      for (const hz of slashHz) {
        const s = this.ctx.createOscillator();
        const sG = this.ctx.createGain();
        s.type = 'sawtooth';
        s.frequency.setValueAtTime(hz, t + 0.02);
        s.frequency.exponentialRampToValueAtTime(210, t + (chainStage === 3 ? 0.34 : 0.2));
        sG.gain.setValueAtTime(0.001, t);
        sG.gain.linearRampToValueAtTime(chainStage === 3 ? 0.28 : 0.16, t + 0.025);
        sG.gain.exponentialRampToValueAtTime(0.001, t + (chainStage === 3 ? 0.36 : 0.22));
        s.connect(sG);
        sG.connect(this.masterGain);
        s.start(t + 0.018);
        s.stop(t + 0.38);
      }
    }
  }

  /**
   * Dismantle Chainsaw Shred (解の鎖鋸): Razor-sharp metallic ZING-SHRED when slicing Boss bolts or Boss!
   */
  public playChainsawShred(major = false): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    const freqs = major ? [2900, 1920, 980] : [2550, 1480];
    freqs.forEach((f, idx) => {
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.24, t + (major ? 0.26 : 0.16));
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(major ? 0.24 : 0.14, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, t + (major ? 0.28 : 0.18));
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  /**
   * Malevolent Shrine (領域展開):
   * - Taiko war-drum strike + Reverse Vacuum Air-Suck Sweep rising sharply then snapping into a
   *   60ms DEAD-SILENCE VACUUM right before the colossal bass drop (anime MAPPA bass-drop technique!)
   */
  public playShrineChant(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // 1. Deep Taiko war-drum sub-thump right at T = 0.00s
    const drum = this.ctx.createOscillator();
    const drumG = this.ctx.createGain();
    drum.type = 'sine';
    drum.frequency.setValueAtTime(125, t);
    drum.frequency.exponentialRampToValueAtTime(32, t + 0.36);
    drumG.gain.setValueAtTime(0.001, t);
    drumG.gain.linearRampToValueAtTime(0.75, t + 0.015);
    drumG.gain.exponentialRampToValueAtTime(0.001, t + 0.44);
    drum.connect(drumG);
    drumG.connect(this.masterGain);
    drum.start(t);
    drum.stop(t + 0.46);

    // 2. Reverse Vacuum Air-Suck Sweep (cuts off abruptly at 0.48s -> 80ms DEAD SILENCE before explosion!)
    if (this.noiseBuffer) {
      const vac = this.ctx.createBufferSource();
      vac.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(140, t);
      bp.frequency.exponentialRampToValueAtTime(3800, t + 0.47);
      bp.Q.value = 2.4;
      const vG = this.ctx.createGain();
      vG.gain.setValueAtTime(0.001, t);
      vG.gain.exponentialRampToValueAtTime(0.68, t + 0.46);
      vG.gain.linearRampToValueAtTime(0.0001, t + 0.485); // Hard vacuum cutoff!
      vac.connect(bp);
      bp.connect(vG);
      vG.connect(this.masterGain);
      vac.start(t);
      vac.stop(t + 0.495);
    }

    // 3. Rising tension sub-siren & dissonant temple chord cutting hard into silence at 0.48s
    for (const freq of [110.0, 146.83, 207.65, 311.13]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq * 0.85, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, t + 0.47);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.18, t + 0.38);
      g.gain.linearRampToValueAtTime(0.0001, t + 0.485);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.50);
    }
  }

  /**
   * Malevolent Shrine (伏魔御廚子) Colossal Shibuya Expansion:
   * - Instant Dimensional Glass/Air Shatter Snap + Ultra-Heavy 16Hz Distorted Bass-Drop Wall
   * - Thunderous Japanese bronze Bonshō bell toll (dissonant tritone harmonics)
   * - Stone-eruption roar + 8-blade cascading hurricane slash choir!
   */
  public playShrineExpand(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    // 0. Instant high-impact air/dimension crack right on Frame 0!
    const crack = this.ctx.createOscillator();
    const crackG = this.ctx.createGain();
    crack.type = 'sawtooth';
    crack.frequency.setValueAtTime(4200, t);
    crack.frequency.exponentialRampToValueAtTime(95, t + 0.14);
    crackG.gain.setValueAtTime(0.55, t);
    crackG.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    crack.connect(crackG);
    crackG.connect(this.masterGain);
    crack.start(t);
    crack.stop(t + 0.17);

    // 1. Colossal 16Hz abyssal bass-drop wall (layered sine + low-passed sawtooth punch!)
    const sub = this.ctx.createOscillator();
    const subG = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(155, t);
    sub.frequency.exponentialRampToValueAtTime(16, t + 2.3);
    subG.gain.setValueAtTime(0.001, t);
    subG.gain.linearRampToValueAtTime(1.0, t + 0.014);
    subG.gain.exponentialRampToValueAtTime(0.001, t + 2.65);
    sub.connect(subG);
    subG.connect(this.masterGain);
    sub.start(t);
    sub.stop(t + 2.7);

    const punch = this.ctx.createOscillator();
    const punchLp = this.ctx.createBiquadFilter();
    punchLp.type = 'lowpass';
    punchLp.frequency.setValueAtTime(280, t);
    punchLp.frequency.exponentialRampToValueAtTime(55, t + 0.9);
    const punchG = this.ctx.createGain();
    punch.type = 'sawtooth';
    punch.frequency.setValueAtTime(72, t);
    punch.frequency.exponentialRampToValueAtTime(24, t + 0.85);
    punchG.gain.setValueAtTime(0.001, t);
    punchG.gain.linearRampToValueAtTime(0.65, t + 0.012);
    punchG.gain.exponentialRampToValueAtTime(0.001, t + 0.95);
    punch.connect(punchLp);
    punchLp.connect(punchG);
    punchG.connect(this.masterGain);
    punch.start(t);
    punch.stop(t + 1.0);

    // 2. Thunderous dark Japanese Bonshō temple bell toll
    const bellPartials = [92.5, 185.0, 261.6, 392.0, 587.3, 830.6];
    bellPartials.forEach((hz, idx) => {
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      osc.type = idx < 2 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(hz, t + 0.015);
      osc.frequency.exponentialRampToValueAtTime(hz * 0.96, t + 2.55);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.32 / (idx * 0.7 + 1), t + 0.032);
      g.gain.exponentialRampToValueAtTime(0.001, t + 2.6 - idx * 0.22);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(t + 0.015);
      osc.stop(t + 2.65);
    });

    // 3. Stone eruption shockwave roar
    if (this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2600, t);
      lp.frequency.exponentialRampToValueAtTime(95, t + 2.0);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.88, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 2.15);
      src.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      src.start(t);
      src.stop(t + 2.2);
    }

    // 4. Immediate 8-blade cascading hurricane slash choir!
    for (let k = 0; k < 8; k++) {
      const st = t + 0.03 + k * 0.042;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(3600 - k * 210, st);
      osc.frequency.exponentialRampToValueAtTime(210, st + 0.16);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2400, st);
      bp.Q.value = 2.6;
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.22, st + 0.007);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.17);
      osc.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      osc.start(st);
      osc.stop(st + 0.18);
    }

    // 5. Secondary Aftershock Bass-Slap (+0.26s — syncs with the inner pressure dome & 16 sky lightning bolts!)
    const afterT = t + 0.26;
    const afterSub = this.ctx.createOscillator();
    const afterG = this.ctx.createGain();
    afterSub.type = 'sine';
    afterSub.frequency.setValueAtTime(98, afterT);
    afterSub.frequency.exponentialRampToValueAtTime(20, afterT + 0.95);
    afterG.gain.setValueAtTime(0.001, afterT);
    afterG.gain.linearRampToValueAtTime(0.78, afterT + 0.018);
    afterG.gain.exponentialRampToValueAtTime(0.001, afterT + 1.05);
    afterSub.connect(afterG);
    afterG.connect(this.masterGain);
    afterSub.start(afterT);
    afterSub.stop(afterT + 1.1);
  }

  /**
   * Rapid-fire Shibuya Anime Slash-Blender pulse inside active Malevolent Shrine!
   */
  public playShrineSlashPulse(bossHit = false): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const blades = bossHit ? 3 : 2;

    for (let i = 0; i < blades; i++) {
      const st = t + i * 0.032;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(2600 + Math.random() * 1400, st);
      osc.frequency.exponentialRampToValueAtTime(190, st + 0.12);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2100 + i * 350, st);
      bp.Q.value = 3.2;
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(bossHit ? 0.15 : 0.095, st + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.13);
      osc.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      osc.start(st);
      osc.stop(st + 0.14);
    }
  }

  /**
   * Malevolent Shrine Collapse: Deep crumbling ash dissolution!
   */
  public playShrineCollapse(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(620, t);
    lp.frequency.exponentialRampToValueAtTime(80, t + 1.15);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.32, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    src.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    src.start(t);
    src.stop(t + 1.25);
  }

  /**
   * Heavy rumble when a sliced upper monolith half slams onto the arena floor!
   */
  public playBuildingCollapse(intensity = 0.75): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(290, t);
    lp.frequency.exponentialRampToValueAtTime(68, t + 0.55);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.38 * intensity, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    src.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    src.start(t);
    src.stop(t + 0.62);
  }

  /**
   * Iconic Aoi Todo "Boogie Woogie" Acoustic Hand Clap (`不義遊戯`):
   * Synthesizes a sharp, dry-yet-resonant 3-micro-burst palm-cavity clap (0ms, 8ms, 17ms)
   * layered with a skin transient crack + cobalt cursed-energy sub-snap!
   */
  public playBoogieClap(feint = false): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;

    // 1. Triple micro-burst palm slap (classic physical hand-clap cavity resonance ~1.35kHz & 2.6kHz)
    const offsets = [0, 0.0085, 0.0175];
    const gains = [0.52, 0.44, 0.64];
    for (let i = 0; i < offsets.length; i++) {
      const start = t + offsets[i];
      const dur = i === 2 ? 0.095 : 0.022;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(i === 2 ? 1380 : 2350, start);
      bp.Q.setValueAtTime(i === 2 ? 2.1 : 3.2, start);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(gains[i], start);
      g.gain.exponentialRampToValueAtTime(0.001, start + dur);

      src.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      src.start(start);
      src.stop(start + dur + 0.01);
    }

    // 2. Crisp palm-impact snap transient
    const snap = this.ctx.createOscillator();
    const snapGain = this.ctx.createGain();
    snap.type = 'triangle';
    snap.frequency.setValueAtTime(2150, t);
    snap.frequency.exponentialRampToValueAtTime(340, t + 0.026);
    snapGain.gain.setValueAtTime(0.36, t);
    snapGain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
    snap.connect(snapGain);
    snapGain.connect(this.masterGain);
    snap.start(t);
    snap.stop(t + 0.035);

    if (!feint) {
      // 3. Real spatial transposition sub-thump + cobalt crystalline phase chime!
      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(148, t + 0.012);
      sub.frequency.exponentialRampToValueAtTime(44, t + 0.14);
      subGain.gain.setValueAtTime(0.42, t + 0.012);
      subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      sub.connect(subGain);
      subGain.connect(this.masterGain);
      sub.start(t + 0.012);
      sub.stop(t + 0.16);

      const chime = this.ctx.createOscillator();
      const chimeGain = this.ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(988, t + 0.016);
      chime.frequency.exponentialRampToValueAtTime(1480, t + 0.09);
      chimeGain.gain.setValueAtTime(0.14, t + 0.016);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      chime.connect(chimeGain);
      chimeGain.connect(this.masterGain);
      chime.start(t + 0.016);
      chime.stop(t + 0.12);
    }
  }

  /* ------------------------------------------------------------------ */
  /* LIMITLESS — Blue suction, Red repulsion, Purple erasure             */
  /* ------------------------------------------------------------------ */

  /** Continuous cold drone while a Blue orb is anchored. */
  public setLimitlessBlueLoop(active: boolean, level: number): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    if (active) {
      if (!this.limitlessBlueLoop) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 260;
        filter.Q.value = 5.2;
        const gain = this.ctx.createGain();
        gain.gain.value = 0.0001;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        src.start();
        this.limitlessBlueLoop = { src, filter, gain };
      }
      this.limitlessBlueLoop.gain.gain.setTargetAtTime(0.085 * Math.max(0, Math.min(1, level)), t, 0.12);
      this.limitlessBlueLoop.filter.frequency.setTargetAtTime(220 + level * 420, t, 0.2);
      return;
    }
    if (this.limitlessBlueLoop) {
      const loop = this.limitlessBlueLoop;
      this.limitlessBlueLoop = null;
      loop.gain.gain.setTargetAtTime(0.0001, t, 0.09);
      try { loop.src.stop(t + 0.42); } catch { /* already stopped */ }
    }
  }

  public playLimitlessBlue(cue: 'place' | 'sweep' | 'collapse'): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    // Inward suction: a band-passed noise curtain swept upward, then swallowed.
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = cue === 'collapse' ? 2.4 : 4.2;
    const ng = ctx.createGain();
    noise.connect(bp); bp.connect(ng); ng.connect(this.masterGain);
    if (cue === 'place') {
      bp.frequency.setValueAtTime(190, t);
      bp.frequency.exponentialRampToValueAtTime(2150, t + 0.48);
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.exponentialRampToValueAtTime(0.17, t + 0.2);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      noise.start(t); noise.stop(t + 0.64);
    } else if (cue === 'sweep') {
      bp.frequency.setValueAtTime(520, t);
      bp.frequency.exponentialRampToValueAtTime(1480, t + 0.26);
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.exponentialRampToValueAtTime(0.1, t + 0.05);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      noise.start(t); noise.stop(t + 0.32);
    } else {
      bp.frequency.setValueAtTime(1800, t);
      bp.frequency.exponentialRampToValueAtTime(130, t + 0.5);
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.exponentialRampToValueAtTime(0.24, t + 0.04);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.58);
      noise.start(t); noise.stop(t + 0.62);
    }
    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(cue === 'collapse' ? 168 : 92, t);
    sub.frequency.exponentialRampToValueAtTime(cue === 'collapse' ? 38 : 56, t + (cue === 'collapse' ? 0.46 : 0.3));
    sg.gain.setValueAtTime(0.0001, t);
    sg.gain.exponentialRampToValueAtTime(cue === 'collapse' ? 0.3 : 0.16, t + 0.03);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + (cue === 'collapse' ? 0.54 : 0.4));
    sub.connect(sg); sg.connect(this.masterGain);
    sub.start(t); sub.stop(t + 0.56);
    if (cue === 'place') {
      // Reverse-cymbal shimmer: quiet at first, then a cold glass tail.
      const shimmer = ctx.createOscillator();
      const shg = ctx.createGain();
      shimmer.type = 'triangle';
      shimmer.frequency.setValueAtTime(1760, t + 0.04);
      shimmer.frequency.exponentialRampToValueAtTime(2640, t + 0.4);
      shg.gain.setValueAtTime(0.0001, t + 0.04);
      shg.gain.exponentialRampToValueAtTime(0.05, t + 0.34);
      shg.gain.exponentialRampToValueAtTime(0.0001, t + 0.62);
      shimmer.connect(shg); shg.connect(this.masterGain);
      shimmer.start(t + 0.04); shimmer.stop(t + 0.64);
    }
  }

  /** Short compression whine when RED starts holding. */
  public playLimitlessRedCharge(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const sub = ctx.createOscillator();
    const gain = ctx.createGain();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(58, t);
    sub.frequency.exponentialRampToValueAtTime(148, t + 0.62);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(180, t);
    filter.frequency.exponentialRampToValueAtTime(780, t + 0.62);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.055, t + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    sub.connect(filter); filter.connect(gain); gain.connect(this.masterGain);
    sub.start(t); sub.stop(t + 0.72);
    const air = ctx.createBufferSource();
    air.buffer = this.noiseBuffer;
    const af = ctx.createBiquadFilter();
    af.type = 'bandpass';
    af.Q.value = 3.4;
    af.frequency.setValueAtTime(320, t);
    af.frequency.exponentialRampToValueAtTime(1600, t + 0.6);
    const ag = ctx.createGain();
    ag.gain.setValueAtTime(0.0001, t);
    ag.gain.exponentialRampToValueAtTime(0.045, t + 0.22);
    ag.gain.exponentialRampToValueAtTime(0.0001, t + 0.64);
    air.connect(af); af.connect(ag); ag.connect(this.masterGain);
    air.start(t); air.stop(t + 0.66);
  }

  /** A glassy lock when RED reaches maximum compression. */
  public playLimitlessRedCharged(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    for (const [freq, decay] of [[1480, .28], [2220, .22], [2960, .16]] as const) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.038, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      osc.connect(gain); if (this.masterGain) gain.connect(this.masterGain);
      osc.start(t); osc.stop(t + decay + .02);
    }
  }

  public playLimitlessRedFire(charged: boolean): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    // Crack: a very short high transient.
    const crack = ctx.createOscillator();
    const cg = ctx.createGain();
    crack.type = 'square';
    crack.frequency.setValueAtTime(charged ? 1900 : 2400, t);
    crack.frequency.exponentialRampToValueAtTime(260, t + 0.035);
    cg.gain.setValueAtTime(0.0001, t);
    cg.gain.exponentialRampToValueAtTime(0.23, t + 0.004);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    crack.connect(cg); cg.connect(this.masterGain);
    crack.start(t); crack.stop(t + 0.05);
    // Sub thump; charged output gets a deeper, longer body.
    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(charged ? 96 : 128, t);
    sub.frequency.exponentialRampToValueAtTime(charged ? 30 : 48, t + (charged ? 0.42 : 0.24));
    sg.gain.setValueAtTime(0.0001, t);
    sg.gain.exponentialRampToValueAtTime(charged ? 0.44 : 0.26, t + 0.02);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + (charged ? 0.5 : 0.3));
    sub.connect(sg); sg.connect(this.masterGain);
    sub.start(t); sub.stop(t + 0.52);
    // Air tear.
    const tear = ctx.createBufferSource();
    tear.buffer = this.noiseBuffer;
    const tf = ctx.createBiquadFilter();
    tf.type = 'bandpass';
    tf.Q.value = 1.3;
    tf.frequency.setValueAtTime(charged ? 1500 : 2200, t);
    tf.frequency.exponentialRampToValueAtTime(320, t + 0.2);
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(0.0001, t);
    tg.gain.exponentialRampToValueAtTime(charged ? 0.14 : 0.08, t + 0.015);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    tear.connect(tf); tf.connect(tg); tg.connect(this.masterGain);
    tear.start(t); tear.stop(t + 0.26);
  }

  public playLimitlessRedBlast(charged: boolean, distanceToBoss = 0): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const near = 1 - Math.max(0, Math.min(1, (distanceToBoss - 12) / 180));
    const level = near * (charged ? 1 : 0.62);
    if (level <= .002) return;
    const boom = ctx.createOscillator();
    const bg = ctx.createGain();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(charged ? 82 : 118, t);
    boom.frequency.exponentialRampToValueAtTime(charged ? 26 : 44, t + 0.45);
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.exponentialRampToValueAtTime(Math.max(.0002, 0.32 * level), t + 0.01);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    boom.connect(bg); bg.connect(this.masterGain);
    boom.start(t); boom.stop(t + 0.58);
    const debris = ctx.createBufferSource();
    debris.buffer = this.noiseBuffer;
    const df = ctx.createBiquadFilter();
    df.type = 'lowpass';
    df.frequency.setValueAtTime(2200, t);
    df.frequency.exponentialRampToValueAtTime(240, t + 0.35);
    const dg = ctx.createGain();
    dg.gain.setValueAtTime(0.0001, t);
    dg.gain.exponentialRampToValueAtTime(Math.max(.0002, 0.16 * level), t + 0.01);
    dg.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    debris.connect(df); df.connect(dg); dg.connect(this.masterGain);
    debris.start(t); debris.stop(t + 0.44);
  }

  /** Two opposed tones collapse into one violet core. */
  public playLimitlessFusion(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    for (const [freq, pan, delay] of [[640, -0.55, 0], [960, 0.55, 0.02]] as const) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const panner = ctx.createStereoPanner();
      panner.pan.value = pan;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + delay);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, t + delay + 0.2);
      osc.frequency.exponentialRampToValueAtTime(120, t + delay + 0.52);
      gain.gain.setValueAtTime(0.0001, t + delay);
      gain.gain.exponentialRampToValueAtTime(0.1, t + delay + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.56);
      osc.connect(gain); gain.connect(panner); panner.connect(this.masterGain);
      osc.start(t + delay); osc.stop(t + delay + 0.6);
    }
    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(90, t + 0.18);
    sub.frequency.exponentialRampToValueAtTime(34, t + 0.72);
    sg.gain.setValueAtTime(0.0001, t + 0.18);
    sg.gain.exponentialRampToValueAtTime(0.34, t + 0.24);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    sub.connect(sg); sg.connect(this.masterGain);
    sub.start(t + 0.18); sub.stop(t + 0.84);
    this.playLimitlessBlue('collapse');
  }

  /** A beat of impossible silence, then the corridor opens. */
  public playLimitlessPurpleFire(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    // The hush before release.
    const hush = ctx.createBufferSource();
    hush.buffer = this.noiseBuffer;
    const hf = ctx.createBiquadFilter();
    hf.type = 'highpass';
    hf.frequency.value = 2200;
    const hg = ctx.createGain();
    hg.gain.setValueAtTime(0.0001, t);
    hg.gain.exponentialRampToValueAtTime(0.035, t + 0.03);
    hg.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    hush.connect(hf); hf.connect(hg); hg.connect(this.masterGain);
    hush.start(t); hush.stop(t + 0.14);

    const drop = 0.1;
    const boom = ctx.createOscillator();
    const bg = ctx.createGain();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(110, t + drop);
    boom.frequency.exponentialRampToValueAtTime(18, t + drop + 0.9);
    bg.gain.setValueAtTime(0.0001, t + drop);
    bg.gain.exponentialRampToValueAtTime(0.5, t + drop + 0.025);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + drop + 0.96);
    boom.connect(bg); bg.connect(this.masterGain);
    boom.start(t + drop); boom.stop(t + drop + 1);

    const tear = ctx.createBufferSource();
    tear.buffer = this.noiseBuffer;
    const tf = ctx.createBiquadFilter();
    tf.type = 'bandpass';
    tf.Q.value = 0.8;
    tf.frequency.setValueAtTime(2600, t + drop);
    tf.frequency.exponentialRampToValueAtTime(180, t + drop + 0.6);
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(0.0001, t + drop);
    tg.gain.exponentialRampToValueAtTime(0.22, t + drop + 0.02);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + drop + 0.7);
    tear.connect(tf); tf.connect(tg); tg.connect(this.masterGain);
    tear.start(t + drop); tear.stop(t + drop + 0.72);

    // Long harmonic shimmer: the corridor keeps ringing after the boom.
    for (const [freq, delay] of [[1320, 0.16], [1980, 0.22], [2640, 0.3]] as const) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + delay);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.04, t + delay + 1.6);
      gain.gain.setValueAtTime(0.0001, t + delay);
      gain.gain.exponentialRampToValueAtTime(0.028, t + delay + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + delay + 1.8);
      osc.connect(gain); if (this.masterGain) gain.connect(this.masterGain);
      osc.start(t + delay); osc.stop(t + delay + 1.85);
    }
  }

  public playLimitlessPurpleImpact(pan: number, level = 1): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const panner = ctx.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    panner.connect(this.masterGain);
    const thud = ctx.createOscillator();
    const tg = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(74, t);
    thud.frequency.exponentialRampToValueAtTime(28, t + 0.3);
    tg.gain.setValueAtTime(0.0001, t);
    tg.gain.exponentialRampToValueAtTime(0.25 * level, t + 0.01);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
    thud.connect(tg); tg.connect(panner);
    thud.start(t); thud.stop(t + 0.38);
    const shard = ctx.createBufferSource();
    shard.buffer = this.noiseBuffer;
    const sf = ctx.createBiquadFilter();
    sf.type = 'bandpass';
    sf.frequency.setValueAtTime(3200, t);
    sf.frequency.exponentialRampToValueAtTime(900, t + 0.18);
    sf.Q.value = 2.2;
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0001, t);
    sg.gain.exponentialRampToValueAtTime(0.08 * level, t + 0.008);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    shard.connect(sf); sf.connect(sg); sg.connect(panner);
    shard.start(t); shard.stop(t + 0.24);
  }

  /**
   * Yuno's Star Magic — crystalline chimes, converging light-tears and the
   * whip-crack of a starlight line. Atrum cues drop a minor-second shadow.
   */
  public playStarMagic(
    cue: 'primary' | 'hastaCharge' | 'hasta' | 'flagellum' | 'flagellumSnap' | 'conjunction' | 'starDown' | 'starForm' | 'scutumHit' | 'scutumBreak' | 'scutumForm',
    atrum = false,
  ): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const root = atrum ? 0.82 : 1;

    const chime = (freq: number, delay: number, level: number, decay: number): void => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * root, t + delay);
      osc.frequency.exponentialRampToValueAtTime(freq * root * 1.02, t + delay + decay);
      gain.gain.setValueAtTime(0.0001, t + delay);
      gain.gain.exponentialRampToValueAtTime(level, t + delay + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + delay + decay);
      osc.connect(gain); if (this.masterGain) gain.connect(this.masterGain);
      osc.start(t + delay); osc.stop(t + delay + decay + 0.03);
    };
    const noiseBurst = (
      from: number, to: number, level: number, dur: number, q = 1.4, delay = 0, type: BiquadFilterType = 'bandpass',
    ): void => {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.Q.value = q;
      filter.frequency.setValueAtTime(from, t + delay);
      filter.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + delay + dur);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t + delay);
      gain.gain.exponentialRampToValueAtTime(level, t + delay + dur * 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      src.connect(filter); filter.connect(gain); if (this.masterGain) gain.connect(this.masterGain);
      src.start(t + delay); src.stop(t + delay + dur + 0.03);
    };
    const subThump = (from: number, to: number, level: number, dur: number, delay = 0): void => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(from, t + delay);
      osc.frequency.exponentialRampToValueAtTime(Math.max(16, to), t + delay + dur);
      gain.gain.setValueAtTime(0.0001, t + delay);
      gain.gain.exponentialRampToValueAtTime(level, t + delay + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      osc.connect(gain); if (this.masterGain) gain.connect(this.masterGain);
      osc.start(t + delay); osc.stop(t + delay + dur + 0.03);
    };

    switch (cue) {
      case 'primary': {
        // One star's beam: glassy zap with a falling shimmer tail.
        chime(2093, 0, 0.05, 0.16);
        chime(3136, 0.01, 0.035, 0.12);
        noiseBurst(3600, 700, 0.07, 0.14, 1.1);
        break;
      }
      case 'hastaCharge': {
        // Rising convergence whine as the stars draw their lines together.
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = 'sawtooth';
        filter.type = 'lowpass';
        osc.frequency.setValueAtTime(120 * root, t);
        osc.frequency.exponentialRampToValueAtTime(880 * root, t + 0.62);
        filter.frequency.setValueAtTime(300, t);
        filter.frequency.exponentialRampToValueAtTime(3200, t + 0.62);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.045, t + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
        osc.connect(filter); filter.connect(gain); gain.connect(this.masterGain);
        osc.start(t); osc.stop(t + 0.72);
        chime(1568, 0.05, 0.03, 0.4);
        chime(2349, 0.18, 0.026, 0.36);
        break;
      }
      case 'hasta': {
        // Converged lance: hush, then a four-part light detonation.
        noiseBurst(2400, 4200, 0.05, 0.1, 2.2, 0, 'highpass');
        subThump(atrum ? 96 : 118, 30, atrum ? 0.42 : 0.34, 0.55, 0.04);
        noiseBurst(atrum ? 1500 : 2400, 180, atrum ? 0.2 : 0.15, 0.42, 0.9, 0.04);
        chime(1319 * root, 0.05, 0.07, 0.5);
        chime(1976 * root, 0.09, 0.055, 0.44);
        chime(2637 * root, 0.13, 0.04, 0.38);
        if (atrum) chime(1047, 0.16, 0.05, 0.5);
        break;
      }
      case 'flagellum': {
        // Whip crack: supersonic snap, then a star-chime after-ring.
        noiseBurst(5200, 900, 0.22, 0.16, 0.7);
        noiseBurst(900, 3400, 0.1, 0.22, 1.6, 0.03);
        subThump(150, 48, 0.16, 0.3, 0.02);
        chime(atrum ? 1175 : 1568, 0.1, 0.05, 0.34);
        chime(atrum ? 1760 : 2349, 0.16, 0.035, 0.28);
        break;
      }
      case 'flagellumSnap': {
        // The noose cracks shut: whip-crack transient over a deep sub snap,
        // with a falling minor chime (darker for the atrum coils).
        noiseBurst(6200, 700, 0.2, 0.18, 0.8);
        noiseBurst(1600, 300, 0.24, 0.14, 1.4, 0.015);
        subThump(atrum ? 118 : 146, 40, 0.3, 0.5, 0.01);
        chime(atrum ? 988 : 1319, 0.03, 0.05, 0.4);
        chime(atrum ? 740 : 988, 0.1, 0.04, 0.36);
        break;
      }
      case 'conjunction': {
        // Two-finger circle gesture: reverse shimmer out, star-chime arrival.
        noiseBurst(300, 3200, 0.1, 0.26, 2.6);
        chime(1760 * root, 0.02, 0.045, 0.3);
        chime(2637 * root, 0.12, 0.05, 0.38);
        subThump(220, 72, 0.12, 0.3, 0.1);
        break;
      }
      case 'starDown': {
        // Crystal shatter: bright fragments raining down.
        noiseBurst(4200, 1600, 0.14, 0.3, 1.2);
        chime((atrum ? 988 : 1319), 0, 0.07, 0.28);
        chime((atrum ? 740 : 987), 0.05, 0.05, 0.32);
        break;
      }
      case 'starForm': {
        // A new star condenses: soft bell + glint.
        chime(atrum ? 1175 : 1568, 0, 0.055, 0.42);
        chime(atrum ? 2349 : 3136, 0.07, 0.04, 0.3);
        noiseBurst(2600, 4200, 0.03, 0.18, 2.4);
        break;
      }
      case 'scutumHit': {
        // Dull absorbed impact behind glassy light.
        subThump(atrum ? 132 : 168, 52, 0.14, 0.2);
        chime(atrum ? 880 : 1175, 0, 0.04, 0.18);
        noiseBurst(1800, 700, 0.05, 0.12, 1.2);
        break;
      }
      case 'scutumBreak': {
        noiseBurst(3600, 500, 0.2, 0.4, 0.9);
        subThump(180, 34, 0.3, 0.5);
        chime(atrum ? 659 : 880, 0.02, 0.06, 0.4);
        break;
      }
      case 'scutumForm': {
        // Rectangle of light snaps shut around the caster.
        chime(1047 * root, 0, 0.05, 0.34);
        chime(1568 * root, 0.06, 0.045, 0.32);
        chime(2093 * root, 0.12, 0.04, 0.3);
        noiseBurst(1200, 2600, 0.035, 0.2, 2);
        break;
      }
    }
  }

  /** Subtle cobalt cursed-energy focus hum when holding CLAP for Tactical Pair selection. */
  public playBoogieAimHum(): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, t);
    osc.frequency.exponentialRampToValueAtTime(720, t + 0.09);
    g.gain.setValueAtTime(0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.13);
  }
}
