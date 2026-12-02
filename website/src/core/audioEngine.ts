export type GrooveRecipe = {
  readonly id: string;
  readonly bpm: number;
  readonly rootHz: number;
  readonly chordRatios: readonly number[];
  readonly bassPattern: readonly number[];
  readonly wave: OscillatorType;
  readonly filterHz: number;
  readonly crackleLevel: number;
};

type AudioContextCtor = new () => AudioContext;

function resolveAudioContext(): AudioContextCtor | null {
  const win = window as Window & { webkitAudioContext?: AudioContextCtor };
  return window.AudioContext ?? win.webkitAudioContext ?? null;
}

function stopAudioNode(node: AudioScheduledSourceNode | null): void {
  if (!node) return;
  try {
    node.stop();
    node.disconnect();
  } catch (err) {
    if (!(err instanceof DOMException)) throw err;
  }
}

export class BlindListenAudioEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private masterGain: GainNode | null = null;
  private crackleNode: AudioBufferSourceNode | null = null;
  private padOsc: OscillatorNode | null = null;
  private padGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private stepIndex = 0;
  private activeRecipe: GrooveRecipe | null = null;
  private playing = false;
  private startedMs = 0;

  public isPlaying(): boolean {
    return this.playing;
  }

  public async start(recipe: GrooveRecipe): Promise<boolean> {
    const Ctor = resolveAudioContext();
    if (!Ctor) return false;
    this.stop();
    if (!this.ctx) {
      this.ctx = new Ctor();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch (err) {
        if (err instanceof DOMException) return false;
        throw err;
      }
    }
    if (this.ctx.state !== "running") return false;

    this.activeRecipe = recipe;
    this.stepIndex = 0;
    this.startedMs = performance.now();
    this.playing = true;
    this.startVinylCrackle(recipe.crackleLevel);
    this.startWarmPad(recipe);
    this.triggerStep();
    const eighthMs = Math.round((60 / recipe.bpm / 2) * 1000);
    this.stepTimer = window.setInterval(() => this.triggerStep(), eighthMs);
    return true;
  }

  public stop(): void {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    stopAudioNode(this.crackleNode);
    this.crackleNode = null;
    stopAudioNode(this.padOsc);
    this.padOsc = null;
    if (this.padGain) {
      this.padGain.disconnect();
      this.padGain = null;
    }
    this.playing = false;
  }

  public readWaveform(out: Uint8Array<ArrayBuffer>): boolean {
    if (!this.analyser || !this.playing || !this.activeRecipe) {
      out.fill(128);
      return false;
    }
    this.analyser.getByteTimeDomainData(out);
    let maxDev = 0;
    for (let i = 0; i < out.length; i += 1) {
      const dev = Math.abs((out[i] ?? 128) - 128);
      if (dev > maxDev) maxDev = dev;
    }
    if (maxDev < 3) {
      const elapsed = (performance.now() - this.startedMs) / 1000;
      const beatPhase = (elapsed * this.activeRecipe.bpm) / 60;
      const pulse = 0.45 + 0.55 * Math.pow(Math.max(0, 1 - (beatPhase % 1)), 2);
      const baseFreq = this.activeRecipe.rootHz / 18;
      for (let i = 0; i < out.length; i += 1) {
        const t = i / out.length;
        const sample =
          Math.sin((t * baseFreq + elapsed * 3.2) * Math.PI * 2) * 0.48 * pulse +
          Math.sin((t * baseFreq * 2.5 - elapsed * 5.1) * Math.PI * 2) * 0.24 +
          Math.cos((t * 11 + elapsed * 9) * Math.PI * 2) * 0.08;
        out[i] = Math.max(8, Math.min(248, Math.round(128 + sample * 92)));
      }
    }
    return true;
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.analyser = null;
      this.masterGain = null;
    }
  }

  private startWarmPad(recipe: GrooveRecipe): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = recipe.rootHz * 2;
    filter.type = "lowpass";
    filter.frequency.value = recipe.filterHz * 0.9;
    gain.gain.value = 0.14;
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    this.padOsc = osc;
    this.padGain = gain;
  }

  private startVinylCrackle(level: number): void {
    if (!this.ctx || !this.masterGain) return;
    const length = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      const pop = Math.random() > 0.9986 ? (Math.random() * 2 - 1) * 0.55 : 0;
      channel[i] = (Math.random() * 2 - 1) * 0.045 + pop;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const band = this.ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 1800;
    band.Q.value = 0.7;
    const gain = this.ctx.createGain();
    gain.gain.value = level;
    src.connect(band);
    band.connect(gain);
    gain.connect(this.masterGain);
    src.start();
    this.crackleNode = src;
  }

  private triggerStep(): void {
    if (!this.ctx || !this.masterGain || !this.activeRecipe || !this.playing) return;
    const now = this.ctx.currentTime;
    const recipe = this.activeRecipe;
    const step = this.stepIndex % 16;
    const bassRatio = recipe.bassPattern[step % recipe.bassPattern.length] ?? 0;
    if (step % 4 === 0) this.playKick(now);
    if (step % 2 === 1) this.playHat(now, step % 4 === 3 ? 0.045 : 0.025);
    if (bassRatio > 0) this.playTone(now, recipe.rootHz * bassRatio, 0.24, recipe.wave, recipe.filterHz, 0.22);
    if (step === 0 || step === 6 || step === 10) {
      for (const ratio of recipe.chordRatios) {
        this.playTone(now, recipe.rootHz * 2 * ratio, 0.52, "triangle", recipe.filterHz * 1.4, 0.075);
      }
    }
    this.stepIndex += 1;
  }

  private playKick(time: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(118, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.14);
    gain.gain.setValueAtTime(0.32, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.24);
  }

  private playHat(time: number, level: number): void {
    if (!this.ctx || !this.masterGain) return;
    const length = Math.floor(this.ctx.sampleRate * 0.045);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 6500;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);
    src.connect(hp);
    hp.connect(gain);
    gain.connect(this.masterGain);
    src.start(time);
  }

  private playTone(
    time: number,
    freq: number,
    duration: number,
    wave: OscillatorType,
    cutoff: number,
    peak: number,
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, time);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoff, time);
    filter.Q.value = 2.2;
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }
}
