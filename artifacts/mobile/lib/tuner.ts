/**
 * Guitar tuner — pitch detection and music theory helpers.
 *
 * Pitch detection: normalized autocorrelation (McLeod-style) limited to guitar
 * frequency range (E2 ≈ 82 Hz … E4 ≈ 330 Hz). Fast enough for requestAnimationFrame
 * with a 2048-sample buffer at 44100 Hz.
 */

// ─── Guitar reference ────────────────────────────────────────────────────────

export const GUITAR_STRINGS = [
  { name: "E2", freq: 82.41, string: 6, label: "6 (E)" },
  { name: "A2", freq: 110.0, string: 5, label: "5 (A)" },
  { name: "D3", freq: 146.83, string: 4, label: "4 (D)" },
  { name: "G3", freq: 196.0, string: 3, label: "3 (G)" },
  { name: "B3", freq: 246.94, string: 2, label: "2 (B)" },
  { name: "E4", freq: 329.63, string: 1, label: "1 (e)" },
] as const;

export type GuitarString = (typeof GUITAR_STRINGS)[number];

// ─── Note names ──────────────────────────────────────────────────────────────

const NOTE_NAMES = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
] as const;

export type NoteName = (typeof NOTE_NAMES)[number];

// ─── Types ───────────────────────────────────────────────────────────────────

export type NoteResult = {
  frequency: number;
  note: NoteName;
  octave: number;
  /** -50 … +50 cents relative to the nearest equal-tempered pitch */
  cents: number;
  closestString: GuitarString | null;
};

// ─── Frequency → note ────────────────────────────────────────────────────────

/** Convert a raw frequency (Hz) to note name, octave, and cents deviation. */
export function frequencyToNote(frequency: number): NoteResult {
  // A4 = 440 Hz corresponds to MIDI note 69
  const midi = 12 * Math.log2(frequency / 440) + 69;
  const rounded = Math.round(midi);
  const cents = Math.round((midi - rounded) * 100);
  const noteIndex = ((rounded % 12) + 12) % 12;
  const octave = Math.floor(rounded / 12) - 1;
  const note = NOTE_NAMES[noteIndex];

  // Find the closest guitar string (within ±2 semitones ≈ 12 % frequency)
  let closestString: GuitarString | null = null;
  let minDiff = Infinity;
  for (const gs of GUITAR_STRINGS) {
    const diff = Math.abs(gs.freq - frequency);
    if (diff < minDiff) {
      minDiff = diff;
      closestString = gs;
    }
  }
  if (closestString && minDiff > closestString.freq * 0.12) {
    closestString = null;
  }

  return { frequency, note, octave, cents, closestString };
}

// ─── Pitch detection ─────────────────────────────────────────────────────────

/**
 * Detect the fundamental frequency in a time-domain PCM buffer using
 * normalized autocorrelation restricted to the guitar frequency range.
 *
 * @param buf        Float32Array of PCM samples, typically 2048 samples
 * @param sampleRate Audio sample rate (e.g. 44100)
 * @returns Detected frequency in Hz, or -1 if nothing confident was found
 */
export function detectPitch(buf: Float32Array, sampleRate: number): number {
  const SIZE = buf.length;

  // ── Silence detection (RMS threshold) ───────────────────────────────────
  let rms = 0;
  for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / SIZE);
  if (rms < 0.005) return -1;

  // ── Lag search range (guitar E2 … E4 + a little headroom) ───────────────
  const minLag = Math.floor(sampleRate / 380); // ~380 Hz ceiling
  const maxLag = Math.min(Math.ceil(sampleRate / 70), Math.floor(SIZE / 2)); // ~70 Hz floor

  // ── Normalized autocorrelation ───────────────────────────────────────────
  // r[lag] = Σ buf[j]*buf[j+lag]  /  sqrt(Σ buf[j]² · Σ buf[j+lag]²)
  // We compute a running power update to avoid O(n²) per-lag cost.
  let power0 = 0;
  for (let j = 0; j < SIZE - minLag; j++) power0 += buf[j] * buf[j];
  let powerLag = 0;
  for (let j = minLag; j < SIZE; j++) powerLag += buf[j] * buf[j];

  let bestR = -1;
  let bestLag = -1;

  for (let lag = minLag; lag <= maxLag; lag++) {
    // Update running powers as lag increases by 1
    power0 -= buf[SIZE - lag] * buf[SIZE - lag];
    powerLag -= buf[lag - 1] * buf[lag - 1];

    let cross = 0;
    for (let j = 0; j < SIZE - lag; j++) cross += buf[j] * buf[j + lag];

    const denom = Math.sqrt(power0 * powerLag);
    const r = denom > 0 ? cross / denom : 0;

    if (r > bestR) {
      bestR = r;
      bestLag = lag;
    }
  }

  if (bestR < 0.82 || bestLag < 0) return -1;

  // ── Parabolic interpolation for sub-sample accuracy ──────────────────────
  let refinedLag = bestLag;
  if (bestLag > minLag && bestLag < maxLag) {
    const lagM1 = bestLag - 1;
    const lagP1 = bestLag + 1;

    let rm1 = 0,
      rp1 = 0;
    let p0a = 0,
      p0b = 0,
      pLa = 0,
      pLb = 0;
    for (let j = 0; j < SIZE - lagP1; j++) {
      rm1 += buf[j] * buf[j + lagM1];
      rp1 += buf[j] * buf[j + lagP1];
      p0a += buf[j] * buf[j];
      pLa += buf[j + lagM1] * buf[j + lagM1];
      p0b += buf[j] * buf[j];
      pLb += buf[j + lagP1] * buf[j + lagP1];
    }
    const dM = Math.sqrt(p0a * pLa);
    const dP = Math.sqrt(p0b * pLb);
    const rrm1 = dM > 0 ? rm1 / dM : 0;
    const rrp1 = dP > 0 ? rp1 / dP : 0;

    const denom = 2 * (2 * bestR - rrm1 - rrp1);
    if (denom !== 0) {
      refinedLag = bestLag + (rrp1 - rrm1) / denom;
    }
  }

  return sampleRate / refinedLag;
}

// ─── Tuning status ───────────────────────────────────────────────────────────

export type TuningStatus = "in-tune" | "sharp" | "flat" | "idle";

export function getTuningStatus(cents: number): TuningStatus {
  if (Math.abs(cents) <= 5) return "in-tune";
  if (cents > 0) return "sharp";
  return "flat";
}

/** Map cents (-50 … +50) to a gauge angle in degrees (-80 … +80). */
export function centsToAngle(cents: number): number {
  return Math.max(-80, Math.min(80, cents * 1.6));
}
