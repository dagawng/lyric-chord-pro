export type ChordShape = {
  /** length 6, low E (string 6) → high E (string 1). -1 = muted, 0 = open, N = fret */
  frets: number[];
  /** Optional barres */
  barres?: { fret: number; from: number; to: number }[];
  /** First fret to display in diagram (default 1) */
  baseFret?: number;
};

const FLAT_TO_SHARP: Record<string, string> = {
  Ab: "G#",
  Bb: "A#",
  Db: "C#",
  Eb: "D#",
  Gb: "F#",
};

function normalizeRoot(name: string): string {
  const m = name.match(/^([A-G][#b]?)(.*)$/);
  if (!m) return name;
  const root = m[1];
  const suffix = m[2];
  const sharpened = FLAT_TO_SHARP[root] ?? root;
  return sharpened + suffix;
}

/**
 * Comprehensive shape library for the chords used in the catalog.
 * Frets are low-E → high-E. -1 muted, 0 open.
 */
const SHAPES: Record<string, ChordShape> = {
  // === Major ===
  C: { frets: [-1, 3, 2, 0, 1, 0] },
  "C#": { frets: [-1, 4, 6, 6, 6, 4], barres: [{ fret: 4, from: 1, to: 5 }], baseFret: 4 },
  D: { frets: [-1, -1, 0, 2, 3, 2] },
  "D#": { frets: [-1, 6, 8, 8, 8, 6], barres: [{ fret: 6, from: 1, to: 5 }], baseFret: 6 },
  E: { frets: [0, 2, 2, 1, 0, 0] },
  F: { frets: [1, 3, 3, 2, 1, 1], barres: [{ fret: 1, from: 0, to: 5 }] },
  "F#": { frets: [2, 4, 4, 3, 2, 2], barres: [{ fret: 2, from: 0, to: 5 }], baseFret: 2 },
  G: { frets: [3, 2, 0, 0, 0, 3] },
  "G#": { frets: [4, 6, 6, 5, 4, 4], barres: [{ fret: 4, from: 0, to: 5 }], baseFret: 4 },
  A: { frets: [-1, 0, 2, 2, 2, 0] },
  "A#": { frets: [-1, 1, 3, 3, 3, 1], barres: [{ fret: 1, from: 1, to: 5 }] },
  B: { frets: [-1, 2, 4, 4, 4, 2], barres: [{ fret: 2, from: 1, to: 5 }], baseFret: 2 },

  // === Minor ===
  Cm: { frets: [-1, 3, 5, 5, 4, 3], barres: [{ fret: 3, from: 1, to: 5 }], baseFret: 3 },
  "C#m": { frets: [-1, 4, 6, 6, 5, 4], barres: [{ fret: 4, from: 1, to: 5 }], baseFret: 4 },
  Dm: { frets: [-1, -1, 0, 2, 3, 1] },
  "D#m": { frets: [-1, 6, 8, 8, 7, 6], barres: [{ fret: 6, from: 1, to: 5 }], baseFret: 6 },
  Em: { frets: [0, 2, 2, 0, 0, 0] },
  Fm: { frets: [1, 3, 3, 1, 1, 1], barres: [{ fret: 1, from: 0, to: 5 }] },
  "F#m": { frets: [2, 4, 4, 2, 2, 2], barres: [{ fret: 2, from: 0, to: 5 }], baseFret: 2 },
  Gm: { frets: [3, 5, 5, 3, 3, 3], barres: [{ fret: 3, from: 0, to: 5 }], baseFret: 3 },
  "G#m": { frets: [4, 6, 6, 4, 4, 4], barres: [{ fret: 4, from: 0, to: 5 }], baseFret: 4 },
  Am: { frets: [-1, 0, 2, 2, 1, 0] },
  "A#m": { frets: [-1, 1, 3, 3, 2, 1], barres: [{ fret: 1, from: 1, to: 5 }] },
  Bm: { frets: [-1, 2, 4, 4, 3, 2], barres: [{ fret: 2, from: 1, to: 5 }], baseFret: 2 },

  // === 7ths ===
  C7: { frets: [-1, 3, 2, 3, 1, 0] },
  D7: { frets: [-1, -1, 0, 2, 1, 2] },
  E7: { frets: [0, 2, 0, 1, 0, 0] },
  F7: { frets: [1, 3, 1, 2, 1, 1], barres: [{ fret: 1, from: 0, to: 5 }] },
  G7: { frets: [3, 2, 0, 0, 0, 1] },
  A7: { frets: [-1, 0, 2, 0, 2, 0] },
  B7: { frets: [-1, 2, 1, 2, 0, 2] },
  Am7: { frets: [-1, 0, 2, 0, 1, 0] },
  Dm7: { frets: [-1, -1, 0, 2, 1, 1] },
  Em7: { frets: [0, 2, 2, 0, 3, 0] },

  // === Sus / Add / Maj7 ===
  Cmaj7: { frets: [-1, 3, 2, 0, 0, 0] },
  Fmaj7: { frets: [-1, -1, 3, 2, 1, 0] },
  Cadd9: { frets: [-1, 3, 2, 0, 3, 0] },
  Dsus4: { frets: [-1, -1, 0, 2, 3, 3] },
  Asus2: { frets: [-1, 0, 2, 2, 0, 0] },
  Asus4: { frets: [-1, 0, 2, 2, 3, 0] },
  D7sus4: { frets: [-1, -1, 0, 2, 1, 3] },
  A7sus4: { frets: [-1, 0, 2, 0, 3, 0] },

  // === Dim ===
  "C#dim": { frets: [-1, -1, 2, 3, 2, 3], baseFret: 2 },
  "D#dim": { frets: [-1, -1, 1, 2, 1, 2] },

  // === Power chords ===
  F5: { frets: [1, 3, 3, -1, -1, -1] },
  Bb5: { frets: [-1, 1, 3, -1, -1, -1] },
  Db5: { frets: [-1, 4, 6, -1, -1, -1], baseFret: 4 },
  Ab5: { frets: [4, 6, 6, -1, -1, -1], baseFret: 4 },

  // === Slash chords ===
  "C/E": { frets: [0, 3, 2, 0, 1, 0] },
  "C/G": { frets: [3, 3, 2, 0, 1, 0] },
  "D/F#": { frets: [2, 0, 0, 2, 3, 2] },
  "D9/F#": { frets: [2, 0, 0, 2, 3, 2] },
  "G/B": { frets: [-1, 2, 0, 0, 0, 3] },
  "E/G#": { frets: [4, -1, 2, 1, 0, 0] },
  "A/C#": { frets: [-1, 4, 2, 2, 2, 0] },
  "A/G#": { frets: [4, -1, 2, 2, 2, -1] },
  "Am/G#": { frets: [4, -1, 2, 2, 1, 0] },
  "F#m/E": { frets: [0, 4, 4, 2, 2, 2], baseFret: 2 },

  // Misc
  Eb: { frets: [-1, 6, 8, 8, 8, 6], barres: [{ fret: 6, from: 1, to: 5 }], baseFret: 6 },
  Bb: { frets: [-1, 1, 3, 3, 3, 1], barres: [{ fret: 1, from: 1, to: 5 }] },
};

export function getChordShape(rawName: string): ChordShape | null {
  const name = rawName.trim();
  if (SHAPES[name]) return SHAPES[name];
  const normalized = normalizeRoot(name);
  if (SHAPES[normalized]) return SHAPES[normalized];

  // Fallback: strip slash bass for slash chords whose base we know
  const slashIdx = normalized.indexOf("/");
  if (slashIdx > 0) {
    const base = normalized.slice(0, slashIdx);
    if (SHAPES[base]) return SHAPES[base];
  }

  // Fallback: try root + base suffix (Cmaj7 → C, Em7 → Em, etc.)
  const m = normalized.match(/^([A-G][#]?)(m)?/);
  if (m) {
    const guess = m[1] + (m[2] ?? "");
    if (SHAPES[guess]) return SHAPES[guess];
  }
  return null;
}
