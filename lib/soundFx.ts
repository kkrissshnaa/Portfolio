"use client";

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: typeof AudioContext;
}

const MASTER_GAIN_LEVEL = 0.65;
const RESUME_GRACE_MS = 120;

function hashCodeToOffset(code?: string): number {
  if (!code) return 0;
  let hash = 0;
  for (let i = 0; i < code.length; i += 1) {
    hash = (hash * 31 + code.charCodeAt(i)) | 0;
  }
  return ((Math.abs(hash) % 9) - 4) * 6;
}

export class SoundFx {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;

  public setMuted(muted: boolean): void {
    this.muted = Boolean(muted);
    try {
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(
          this.muted ? 0 : MASTER_GAIN_LEVEL,
          now,
          0.015,
        );
      }
    } catch {
      // Fail silently if AudioContext cannot be updated.
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public playKeyClick(code?: string): void {
    this.withReadyAudio((ctx, dest) => {
      const now = ctx.currentTime;
      const isSpace = code === "Space";
      const isStabilized =
        code === "Enter" ||
        code === "NumpadEnter" ||
        code === "Backspace";
      const isModifier =
        code === "ShiftLeft" ||
        code === "ShiftRight" ||
        code === "ControlLeft" ||
        code === "ControlRight" ||
        code === "AltLeft" ||
        code === "AltRight" ||
        code === "MetaLeft" ||
        code === "MetaRight" ||
        code === "CapsLock" ||
        code === "Tab" ||
        code === "Escape";

      const baseFreq = isSpace
        ? 135
        : isStabilized
          ? 165
          : isModifier
            ? 190
            : 245 + hashCodeToOffset(code);
      const clickFreq = isSpace ? 1500 : isStabilized ? 1850 : 2350;
      const bodyDuration = isSpace ? 0.048 : 0.034;

      // Tactile housing thock
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = isSpace ? "triangle" : "sine";
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(45, baseFreq * 0.42),
        now + bodyDuration,
      );

      oscGain.gain.setValueAtTime(0.0001, now);
      oscGain.gain.linearRampToValueAtTime(isSpace ? 0.16 : 0.12, now + 0.002);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + bodyDuration);

      osc.connect(oscGain);
      oscGain.connect(dest);
      osc.start(now);
      osc.stop(now + bodyDuration + 0.005);

      // Crisp switch actuation transient
      this.triggerNoiseBurst(ctx, dest, {
        startTime: now,
        duration: 0.015,
        filterType: "bandpass",
        frequency: clickFreq,
        q: 1.6,
        peakGain: isSpace ? 0.11 : 0.14,
      });
    });
  }

  public playMouseClick(button = 0): void {
    this.withReadyAudio((ctx, dest) => {
      const now = ctx.currentTime;
      const isRight = button === 2;
      const isMiddle = button === 1;

      const clickFreq = isRight ? 2650 : isMiddle ? 1650 : 2250;
      const bodyFreq = isRight ? 420 : isMiddle ? 260 : 340;

      // Microswitch click snap
      this.triggerNoiseBurst(ctx, dest, {
        startTime: now,
        duration: 0.012,
        filterType: "bandpass",
        frequency: clickFreq,
        q: 2.0,
        peakGain: isMiddle ? 0.11 : 0.16,
      });

      // Short resonant shell click
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(bodyFreq, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.018);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.0015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);

      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.025);
    });
  }

  public playWindowOpen(): void {
    this.withReadyAudio((ctx, dest) => {
      const now = ctx.currentTime;
      this.playTone(ctx, dest, {
        startTime: now,
        duration: 0.11,
        freqStart: 523.25,
        freqEnd: 587.33,
        type: "triangle",
        peakGain: 0.1,
        cutoff: 2200,
      });
      this.playTone(ctx, dest, {
        startTime: now + 0.045,
        duration: 0.15,
        freqStart: 783.99,
        freqEnd: 783.99,
        type: "sine",
        peakGain: 0.11,
        cutoff: 2600,
      });
    });
  }

  public playWindowClose(): void {
    this.withReadyAudio((ctx, dest) => {
      const now = ctx.currentTime;
      this.playTone(ctx, dest, {
        startTime: now,
        duration: 0.095,
        freqStart: 659.25,
        freqEnd: 587.33,
        type: "triangle",
        peakGain: 0.09,
        cutoff: 2000,
      });
      this.playTone(ctx, dest, {
        startTime: now + 0.04,
        duration: 0.13,
        freqStart: 440,
        freqEnd: 392,
        type: "sine",
        peakGain: 0.1,
        cutoff: 1600,
      });
    });
  }

  public playXpStartup(): void {
    this.withReadyAudio((ctx, dest) => {
      const now = ctx.currentTime;
      const notes: Array<{
        offset: number;
        freq: number;
        duration: number;
        gain: number;
        type: OscillatorType;
      }> = [
        { offset: 0.0, freq: 311.13, duration: 0.42, gain: 0.09, type: "triangle" }, // Eb4
        { offset: 0.11, freq: 466.16, duration: 0.45, gain: 0.09, type: "sine" }, // Bb4
        { offset: 0.24, freq: 415.3, duration: 0.52, gain: 0.09, type: "triangle" }, // Ab4
        { offset: 0.36, freq: 622.25, duration: 0.78, gain: 0.11, type: "sine" }, // Eb5
        { offset: 0.36, freq: 392.0, duration: 0.78, gain: 0.06, type: "sine" }, // G4 warm harmony
        { offset: 0.38, freq: 233.08, duration: 0.85, gain: 0.07, type: "triangle" }, // Bb3 pad
      ];

      for (const note of notes) {
        this.playTone(ctx, dest, {
          startTime: now + note.offset,
          duration: note.duration,
          freqStart: note.freq,
          freqEnd: note.freq,
          type: note.type,
          peakGain: note.gain,
          attack: 0.025,
          cutoff: 2400,
        });
      }
    });
  }

  public playErrorChime(): void {
    this.withReadyAudio((ctx, dest) => {
      const now = ctx.currentTime;
      // Classic retro two-tone alert chord
      const tones: Array<{ offset: number; freq: number; duration: number }> = [
        { offset: 0, freq: 349.23, duration: 0.16 }, // F4
        { offset: 0, freq: 261.63, duration: 0.16 }, // C4
        { offset: 0.09, freq: 293.66, duration: 0.24 }, // D4
        { offset: 0.09, freq: 220.0, duration: 0.24 }, // A3
      ];

      for (const tone of tones) {
        this.playTone(ctx, dest, {
          startTime: now + tone.offset,
          duration: tone.duration,
          freqStart: tone.freq,
          freqEnd: tone.freq * 0.985,
          type: "triangle",
          peakGain: 0.1,
          attack: 0.008,
          cutoff: 1700,
        });
      }
    });
  }

  private withReadyAudio(
    render: (ctx: AudioContext, dest: AudioNode) => void,
  ): void {
    if (this.muted || typeof window === "undefined") {
      return;
    }

    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) {
        return;
      }

      if (ctx.state === "running") {
        render(ctx, this.masterGain);
        return;
      }

      if (ctx.state === "suspended") {
        const triggeredAt = Date.now();
        void ctx
          .resume()
          .then(() => {
            if (
              !this.muted &&
              this.ctx === ctx &&
              this.masterGain &&
              ctx.state === "running" &&
              Date.now() - triggeredAt <= RESUME_GRACE_MS
            ) {
              render(ctx, this.masterGain);
            }
          })
          .catch(() => {
            // Autoplay blocked before user gesture; fail silently.
          });
      }
    } catch {
      // Fail silently if Web Audio API is unavailable or restricted.
    }
  }

  private ensureContext(): AudioContext | null {
    if (this.ctx) {
      return this.ctx;
    }
    if (typeof window === "undefined") {
      return null;
    }

    const win = window as WindowWithWebkitAudio;
    const AudioCtx = window.AudioContext ?? win.webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(
      this.muted ? 0 : MASTER_GAIN_LEVEL,
      ctx.currentTime,
    );
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    return ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }

    const length = Math.max(1, Math.floor(ctx.sampleRate * 0.05));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      channel[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private triggerNoiseBurst(
    ctx: AudioContext,
    dest: AudioNode,
    opts: {
      startTime: number;
      duration: number;
      filterType: BiquadFilterType;
      frequency: number;
      q: number;
      peakGain: number;
    },
  ): void {
    const source = ctx.createBufferSource();
    source.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = opts.filterType;
    filter.frequency.setValueAtTime(opts.frequency, opts.startTime);
    filter.Q.setValueAtTime(opts.q, opts.startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, opts.startTime);
    gain.gain.linearRampToValueAtTime(opts.peakGain, opts.startTime + 0.0015);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      opts.startTime + opts.duration,
    );

    source.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    source.start(opts.startTime);
    source.stop(opts.startTime + opts.duration + 0.004);
  }

  private playTone(
    ctx: AudioContext,
    dest: AudioNode,
    opts: {
      startTime: number;
      duration: number;
      freqStart: number;
      freqEnd: number;
      type: OscillatorType;
      peakGain: number;
      attack?: number;
      cutoff?: number;
    },
  ): void {
    const osc = ctx.createOscillator();
    osc.type = opts.type;
    osc.frequency.setValueAtTime(opts.freqStart, opts.startTime);
    if (opts.freqEnd !== opts.freqStart) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, opts.freqEnd),
        opts.startTime + opts.duration,
      );
    }

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(opts.cutoff ?? 2400, opts.startTime);

    const gain = ctx.createGain();
    const attack = opts.attack ?? 0.008;
    gain.gain.setValueAtTime(0.0001, opts.startTime);
    gain.gain.linearRampToValueAtTime(opts.peakGain, opts.startTime + attack);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      opts.startTime + opts.duration,
    );

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(opts.startTime);
    osc.stop(opts.startTime + opts.duration + 0.01);
  }
}

export const soundFx = new SoundFx();
