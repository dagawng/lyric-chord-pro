import React from "react";
import { Platform, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import {
  type LineSegment,
  type ParsedLine,
  transposeChord,
} from "@/lib/chords";

const MONO_FONT = Platform.select({
  ios: "Menlo",
  android: "monospace",
  default: "monospace",
});

type Props = {
  line: ParsedLine;
  semitones: number;
  useFlats: boolean;
};

export function ChordLyricLine({ line, semitones, useFlats }: Props) {
  const c = useColors();

  if (line.kind === "blank") {
    return <View style={styles.blank} />;
  }

  if (line.kind === "section") {
    return (
      <View style={styles.section}>
        <Text style={[styles.sectionText, { color: c.primary }]}>
          {line.text.toUpperCase()}
        </Text>
        <View
          style={[styles.sectionRule, { backgroundColor: c.primary }]}
        />
      </View>
    );
  }

  if (!line.hasChords) {
    return (
      <Text style={[styles.lyricOnly, { color: c.foreground }]}>
        {line.segments.map((s) => s.text).join("")}
      </Text>
    );
  }

  return (
    <View style={styles.lineWrap}>
      {line.segments.map((seg, idx) => (
        <Segment
          key={idx}
          segment={seg}
          semitones={semitones}
          useFlats={useFlats}
          chordColor={c.primary}
          lyricColor={c.foreground}
        />
      ))}
    </View>
  );
}

function Segment({
  segment,
  semitones,
  useFlats,
  chordColor,
  lyricColor,
}: {
  segment: LineSegment;
  semitones: number;
  useFlats: boolean;
  chordColor: string;
  lyricColor: string;
}) {
  const chord = segment.chord
    ? transposeChord(segment.chord, semitones, useFlats)
    : null;

  const text = segment.text.length === 0 && chord ? "  " : segment.text;
  const parts = splitOnSpaces(text);

  return (
    <>
      {parts.map((part, i) => {
        const isFirst = i === 0;
        return (
          <View key={i} style={styles.token}>
            <Text
              style={[
                styles.chord,
                { color: chordColor, opacity: isFirst && chord ? 1 : 0 },
              ]}
              numberOfLines={1}
            >
              {isFirst && chord ? chord : "\u00A0"}
            </Text>
            <Text style={[styles.lyric, { color: lyricColor }]}>
              {part.replace(/ /g, "\u00A0")}
            </Text>
          </View>
        );
      })}
    </>
  );
}

function splitOnSpaces(text: string): string[] {
  if (text.length === 0) return [""];
  const parts: string[] = [];
  let current = "";
  for (const ch of text) {
    current += ch;
    if (ch === " ") {
      parts.push(current);
      current = "";
    }
  }
  if (current.length > 0) parts.push(current);
  return parts.length > 0 ? parts : [""];
}

const styles = StyleSheet.create({
  blank: {
    height: 14,
  },
  section: {
    marginTop: 22,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  sectionText: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    letterSpacing: 2,
  },
  sectionRule: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    opacity: 0.35,
  },
  lyricOnly: {
    fontSize: 17,
    lineHeight: 26,
    fontFamily: "Inter_400Regular",
    marginVertical: 2,
  },
  lineWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-end",
    marginVertical: 2,
  },
  token: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
  chord: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: MONO_FONT,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  lyric: {
    fontSize: 17,
    lineHeight: 26,
    fontFamily: "Inter_400Regular",
  },
});
