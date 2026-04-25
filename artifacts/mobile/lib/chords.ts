const NOTES_SHARP = [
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
];

const NOTES_FLAT = [
  "C",
  "Db",
  "D",
  "Eb",
  "E",
  "F",
  "Gb",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
];

const NOTE_TO_INDEX: Record<string, number> = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  Fb: 4,
  "E#": 5,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
  Cb: 11,
  "B#": 0,
};

function noteToIndex(note: string): number | null {
  const normalized = note.charAt(0).toUpperCase() + note.slice(1);
  if (normalized in NOTE_TO_INDEX) return NOTE_TO_INDEX[normalized];
  return null;
}

function transposeNote(note: string, semitones: number, useFlats: boolean): string {
  const idx = noteToIndex(note);
  if (idx === null) return note;
  const newIdx = ((idx + semitones) % 12 + 12) % 12;
  return useFlats ? NOTES_FLAT[newIdx] : NOTES_SHARP[newIdx];
}

const FLAT_KEYS = new Set(["F", "Bb", "Eb", "Ab", "Db", "Gb", "Cb"]);

export function shouldUseFlats(key: string | null | undefined): boolean {
  if (!key) return false;
  const root = key.match(/^[A-G][#b]?/)?.[0] ?? "";
  return FLAT_KEYS.has(root);
}

const ROOT_REGEX = /^([A-G][#b]?)(.*)$/;

export function transposeChord(
  chord: string,
  semitones: number,
  useFlats: boolean,
): string {
  if (semitones === 0) return chord;
  const trimmed = chord.trim();
  if (!trimmed) return chord;

  const slashIndex = trimmed.indexOf("/");
  if (slashIndex !== -1) {
    const main = trimmed.slice(0, slashIndex);
    const bass = trimmed.slice(slashIndex + 1);
    return (
      transposeChord(main, semitones, useFlats) +
      "/" +
      transposeChord(bass, semitones, useFlats)
    );
  }

  const match = trimmed.match(ROOT_REGEX);
  if (!match) return chord;
  const [, root, suffix] = match;
  const newRoot = transposeNote(root, semitones, useFlats);
  return newRoot + suffix;
}

export function transposeKey(
  key: string,
  semitones: number,
): string {
  if (!key) return key;
  const useFlats = semitones < 0 || shouldUseFlats(key);
  return transposeChord(key, semitones, useFlats);
}

export type LineSegment = {
  chord: string | null;
  text: string;
};

export type ParsedLine =
  | { kind: "section"; text: string }
  | { kind: "blank" }
  | { kind: "lyric"; segments: LineSegment[]; hasChords: boolean };

const CHORD_TOKEN = /\[([^\]]+)\]/g;

export function parseLine(line: string): ParsedLine {
  const trimmed = line.trim();
  if (!trimmed) return { kind: "blank" };
  if (trimmed.startsWith("#")) {
    return { kind: "section", text: trimmed.replace(/^#+\s*/, "") };
  }

  const segments: LineSegment[] = [];
  let lastIndex = 0;
  let pendingChord: string | null = null;
  let hasChords = false;
  let match: RegExpExecArray | null;

  CHORD_TOKEN.lastIndex = 0;
  while ((match = CHORD_TOKEN.exec(line)) !== null) {
    hasChords = true;
    const before = line.slice(lastIndex, match.index);
    if (before.length > 0 || pendingChord !== null) {
      segments.push({ chord: pendingChord, text: before });
    }
    pendingChord = match[1];
    lastIndex = match.index + match[0].length;
  }

  const tail = line.slice(lastIndex);
  if (tail.length > 0 || pendingChord !== null || segments.length === 0) {
    segments.push({ chord: pendingChord, text: tail });
  }

  return { kind: "lyric", segments, hasChords };
}

export function parseSong(content: string): ParsedLine[] {
  return content.split("\n").map(parseLine);
}

export function extractChords(content: string): string[] {
  const set = new Set<string>();
  const re = /\[([^\]]+)\]/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(content)) !== null) {
    set.add(m[1]);
  }
  return Array.from(set);
}
