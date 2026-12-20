/** Gentle Web Audio festive chimes triggered only by direct clicks (zero background sound). */

let sharedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) sharedCtx = new Ctor();
  if (sharedCtx.state === 'suspended') void sharedCtx.resume();
  return sharedCtx;
}

// First phrase of "Jingle Bells" in Hz
const JINGLE_NOTES = [
  659.25, 659.25, 659.25,
  659.25, 659.25, 659.25,
  659.25, 783.99, 523.25, 587.33, 659.25,
  698.46, 698.46, 698.46, 698.46,
  698.46, 659.25, 659.25, 659.25,
  659.25, 587.33, 587.33, 659.25, 587.33, 783.99,
];

function tone(ctx: AudioContext, freq: number, delaySec: number, durationSec: number, peakGain: number, type: OscillatorType = 'triangle') {
  const start = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peakGain, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + durationSec + 0.02);
}

export function playBellNote(step: number, muted: boolean): void {
  if (muted) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const freq = JINGLE_NOTES[((step % JINGLE_NOTES.length) + JINGLE_NOTES.length) % JINGLE_NOTES.length];
    tone(ctx, freq, 0, 0.36, 0.075, 'triangle');
    tone(ctx, freq * 2, 0, 0.22, 0.022, 'sine');
  } catch {
    // AudioContext blocked or unsupported
  }
}

export function playGiftChime(muted: boolean): void {
  if (muted) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    tone(ctx, 523.25, 0, 0.2, 0.06, 'sine');
    tone(ctx, 659.25, 0.06, 0.22, 0.06, 'sine');
    tone(ctx, 783.99, 0.12, 0.32, 0.07, 'triangle');
  } catch {
    // AudioContext blocked or unsupported
  }
}

export function playCrackerPop(muted: boolean): void {
  if (muted) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    // Short filtered noise crackle + bright chord
    const len = Math.floor(ctx.sampleRate * 0.07);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    tone(ctx, 587.33, 0.05, 0.28, 0.05, 'triangle');
    tone(ctx, 880, 0.1, 0.35, 0.055, 'sine');
  } catch {
    // AudioContext blocked or unsupported
  }
}
