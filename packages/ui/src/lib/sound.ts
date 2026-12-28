import type { PrismSoundCue } from "./types";

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

interface ToneSpec {
  freq: number;
  endFreq?: number;
  type: OscillatorType;
  duration: number;
  gain: number;
  delay?: number;
}

const CUE_RECIPES: Record<PrismSoundCue, readonly ToneSpec[]> = {
  // Warm matte porcelain tap
  ceramic: [
    { freq: 440, endFreq: 210, type: "triangle", duration: 0.048, gain: 0.08 },
    { freq: 1180, endFreq: 860, type: "sine", duration: 0.024, gain: 0.03 },
  ],
  // Crisp crystalline glass ping
  glass: [
    { freq: 1560, endFreq: 1620, type: "sine", duration: 0.09, gain: 0.05 },
    { freq: 2340, endFreq: 2390, type: "sine", duration: 0.065, gain: 0.025, delay: 0.01 },
  ],
  // Tactile mechanical anodized tap
  tap: [
    { freq: 620, endFreq: 310, type: "sine", duration: 0.036, gain: 0.065 },
  ],
  // Smooth toggle click
  toggle: [
    { freq: 520, endFreq: 760, type: "sine", duration: 0.055, gain: 0.055 },
  ],
  // Harmonic glass confirmation chord
  confirm: [
    { freq: 784, type: "sine", duration: 0.09, gain: 0.05 },
    { freq: 1175, type: "sine", duration: 0.14, gain: 0.045, delay: 0.045 },
  ],
  // Soft hover breath
  soft: [
    { freq: 880, endFreq: 920, type: "sine", duration: 0.032, gain: 0.022 },
  ],
  // Precision dial detent tick
  tick: [
    { freq: 980, endFreq: 680, type: "triangle", duration: 0.02, gain: 0.045 },
  ],
  // Modal/drawer open rise
  open: [
    { freq: 460, endFreq: 690, type: "sine", duration: 0.085, gain: 0.045 },
  ],
  // Modal/drawer close settle
  close: [
    { freq: 640, endFreq: 410, type: "sine", duration: 0.075, gain: 0.04 },
  ],
  // Muted low ceramic warning
  error: [
    { freq: 240, endFreq: 175, type: "triangle", duration: 0.09, gain: 0.07 },
    { freq: 195, endFreq: 155, type: "triangle", duration: 0.1, gain: 0.06, delay: 0.065 },
  ],
};

/**
 * Play a subtle zero-asset tactile Web Audio sound (glass/ceramic/anodized).
 * Safe to call in SSR and when AudioContext is unavailable.
 */
export function playPrismSound(cue: PrismSoundCue = "tap"): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const tones = CUE_RECIPES[cue];
  if (!tones) return;

  const now = ctx.currentTime;
  for (const spec of tones) {
    const start = now + (spec.delay ?? 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = spec.type;
    osc.frequency.setValueAtTime(spec.freq, start);
    if (spec.endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, spec.endFreq),
        start + spec.duration,
      );
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(spec.gain, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + spec.duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + spec.duration + 0.01);
  }
}
