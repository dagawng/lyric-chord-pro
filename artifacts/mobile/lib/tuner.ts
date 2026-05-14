/**
 * Guitar tuner — pitch detection and music theory helpers.
 *
 * Pitch detection: McLeod Pitch Method (MPM) via `pitchy`.
 * MPM is used by production guitar tuners (GarageBand, PitchPerfect, etc.)
 * because it is resistant to octave errors on harmonically rich instruments
 * and runs in O(n log n) time via FFT convolution.
 */

import { PitchDetector } from "pitchy";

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

// ─── Pitch detection (McLeod Pitch Method via pitchy) ────────────────────────

/**
 * Lazily-created MPM detector, cached per buffer size.
 * Guitar frequency range: E2 ≈ 82 Hz … E4 ≈ 330 Hz.
 */
let _detector: PitchDetector<Float32Array> | null = null;
let _detectorSize = 0;

function getDetector(bufferSize: number): PitchDetector<Float32Array> {
  if (!_detector || _detectorSize !== bufferSize) {
    _detector = PitchDetector.forFloat32Array(bufferSize);
    _detectorSize = bufferSize;
  }
  return _detector;
}

/**
 * Detect the fundamental frequency in a time-domain PCM buffer using the
 * McLeod Pitch Method (pitchy). Filters to the guitar range (70–400 Hz) and
 * requires a clarity score > 0.9 for a confident read.
 *
 * @param buf        Float32Array of PCM samples (typically 2048)
 * @param sampleRate Audio sample rate (e.g. 44100)
 * @returns Detected frequency in Hz, or -1 if nothing confident was found
 */
export function detectPitch(buf: Float32Array, sampleRate: number): number {
  // Silence gate — skip processing if RMS is below noise floor
  let rms = 0;
  for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / buf.length);
  if (rms < 0.005) return -1;

  const detector = getDetector(buf.length);
  const [pitch, clarity] = detector.findPitch(buf, sampleRate);

  // Require high clarity and restrict to guitar frequency range
  if (clarity < 0.9 || pitch < 70 || pitch > 400) return -1;

  return pitch;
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
