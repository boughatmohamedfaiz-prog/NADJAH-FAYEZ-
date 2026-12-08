/**
 * Dual-mode romantic audio engine:
 * 1. If a real audio file (MP3/M4A/WAV/OGG URL or uploaded blob URL) is provided,
 *    plays via native HTMLAudioElement with accurate seek & volume controls.
 * 2. Otherwise, synthesizes a warm, gentle romantic piano nocturne using Web Audio API
 *    so the vinyl player works seamlessly out of the box.
 */

type Listener = (state: AudioEngineState) => void;

export interface AudioEngineState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  mode: 'audio-file' | 'synthesized-nocturne';
  errorMessage: string | null;
}

const NOCTURNE_LOOP_DURATION = 192;

const CHORD_SEQUENCE: number[][] = [
  [174.61, 220.0, 261.63, 329.63, 440.0],
  [146.83, 220.0, 261.63, 329.63, 392.0],
  [116.54, 174.61, 220.0, 293.66, 349.23],
  [130.81, 196.0, 220.0, 293.66, 329.63],
];

const MELODY_PATTERN = [0, 2, 4, 3, 2, 1, 3, 4];

class RomanticAudioEngine {
  private audioEl: HTMLMediaElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private synthInterval: number | null = null;
  private progressInterval: number | null = null;
  private stepIndex = 0;
  private listeners = new Set<Listener>();

  private state: AudioEngineState = {
    isPlaying: false,
    currentTime: 0,
    duration: NOCTURNE_LOOP_DURATION,
    volume: 0.65,
    mode: 'synthesized-nocturne',
    errorMessage: null,
  };

  private customSrc = '';

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener({ ...this.state });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    const snapshot = { ...this.state };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  public setSource(src: string, autoPlayAfterLoad = false) {
    const trimmed = (src || '').trim();
    if (trimmed === this.customSrc && !autoPlayAfterLoad) return;

    this.pause();
    this.customSrc = trimmed;
    this.state.errorMessage = null;

    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.removeAttribute('src');
      this.audioEl = null;
    }

    if (trimmed.length > 0) {
      const el = document.createElement('video');
      el.playsInline = true;
      el.preload = 'auto';
      el.loop = true;
      el.volume = this.state.volume;
      el.src = trimmed;

      el.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(el.duration) && el.duration > 0) {
          this.state.duration = el.duration;
          this.emit();
        }
      });

      el.addEventListener('timeupdate', () => {
        this.state.currentTime = el.currentTime;
        this.emit();
      });

      el.addEventListener('error', () => {
        this.customSrc = '';
        this.audioEl = null;
        this.state.mode = 'synthesized-nocturne';
        this.state.duration = NOCTURNE_LOOP_DURATION;
        this.state.currentTime = 0;
        this.state.isPlaying = false;
        this.state.errorMessage =
          'Could not load this file. Please try an MP3, M4A, WAV, or MP4 video file.';
        this.emit();
      });

      el.load();
      this.audioEl = el;
      this.state.mode = 'audio-file';
      this.state.currentTime = 0;
      this.emit();

      if (autoPlayAfterLoad) {
        void this.play();
      }
    } else {
      this.state.mode = 'synthesized-nocturne';
      this.state.duration = NOCTURNE_LOOP_DURATION;
      this.state.currentTime = 0;
      this.emit();
      if (autoPlayAfterLoad) {
        void this.play();
      }
    }
  }

  public async play(): Promise<void> {
    if (this.state.isPlaying) return;
    this.state.errorMessage = null;

    if (this.audioEl && this.state.mode === 'audio-file') {
      try {
        await this.audioEl.play();
        this.state.isPlaying = true;
        this.emit();
        return;
      } catch {
        // If browser blocked autoplay or audio failed to start, pause cleanly
        this.state.isPlaying = false;
        this.state.errorMessage =
          'Tap the Play button to start your uploaded song.';
        this.emit();
        return;
      }
    }

    this.startSynthesizedNocturne();
  }

  public pause(): void {
    if (this.audioEl && this.state.mode === 'audio-file') {
      this.audioEl.pause();
    }
    if (this.synthInterval !== null) {
      window.clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
    if (this.progressInterval !== null) {
      window.clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
    this.state.isPlaying = false;
    this.emit();
  }

  public toggle(): Promise<void> | void {
    if (this.state.isPlaying) {
      this.pause();
    } else {
      return this.play();
    }
  }

  public seek(seconds: number) {
    const clamped = Math.max(0, Math.min(seconds, this.state.duration));
    if (this.audioEl && this.state.mode === 'audio-file') {
      this.audioEl.currentTime = clamped;
    }
    this.state.currentTime = clamped;
    this.emit();
  }

  public setVolume(vol: number) {
    const clamped = Math.max(0, Math.min(1, vol));
    this.state.volume = clamped;
    if (this.audioEl) {
      this.audioEl.volume = clamped;
    }
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setTargetAtTime(
        clamped * 0.32,
        this.audioCtx.currentTime,
        0.05
      );
    }
    this.emit();
  }

  private ensureAudioContext() {
    if (!this.audioCtx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.audioCtx = new AudioCtx();
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.value = this.state.volume * 0.32;
      this.masterGain.connect(this.audioCtx.destination);
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
  }

  private playWarmNote(
    freq: number,
    durationSec: number,
    peakGain: number,
    isPad = false
  ) {
    if (!this.audioCtx || !this.masterGain) return;
    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const filter = this.audioCtx.createBiquadFilter();
    const gain = this.audioCtx.createGain();

    osc.type = isPad ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isPad ? 620 : 1200, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + (isPad ? 0.8 : 0.04));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }

  private startSynthesizedNocturne() {
    this.ensureAudioContext();
    this.state.isPlaying = true;
    this.emit();

    const triggerStep = () => {
      const chordIdx = Math.floor(this.stepIndex / 8) % CHORD_SEQUENCE.length;
      const noteIdxInBar = this.stepIndex % 8;
      const chord = CHORD_SEQUENCE[chordIdx];

      if (noteIdxInBar === 0) {
        this.playWarmNote(chord[0] * 0.5, 4.2, 0.22, true);
        this.playWarmNote(chord[1], 3.8, 0.12, true);
      }

      const targetNote = chord[MELODY_PATTERN[noteIdxInBar] % chord.length];
      this.playWarmNote(targetNote, 1.9, 0.16, false);

      this.stepIndex += 1;
    };

    triggerStep();
    this.synthInterval = window.setInterval(triggerStep, 560);

    this.progressInterval = window.setInterval(() => {
      this.state.currentTime =
        (this.state.currentTime + 0.25) % this.state.duration;
      this.emit();
    }, 250);
  }
}

export const romanticAudio = new RomanticAudioEngine();
