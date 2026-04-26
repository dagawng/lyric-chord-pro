import React from "react";
import { Platform, StyleSheet, Text, View } from "react-native";

import { ChordTooltip } from "@/components/ChordTooltip";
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
  fontSize?: number;
};

export function ChordLyricLine({
  line,
  semitones,
  useFlats,
  fontSize = 16,
}: Props) {
  const c = useColors();
  const lyricLine = Math.round(fontSize * 1.55);
  const chordSize = Math.max(11, Math.round(fontSize * 0.78));
  const chordLine = Math.max(14, Math.round(fontSize * 1.05));

  if (line.kind === "blank") {
    return <View style={{ height: Math.round(fontSize * 0.85) }} />;
  }

  if (line.kind === "section") {
    return (
      <View style={styles.section}>
        <Text style={[styles.sectionText, { color: c.section }]}>
          {line.text.toUpperCase()}
        </Text>
        <View style={[styles.sectionRule, { backgroundColor: c.border }]} />
      </View>
    );
  }

  if (!line.hasChords) {
    return (
      <Text
        style={[
          styles.lyricOnly,
          { color: c.foreground, fontSize, lineHeight: lyricLine },
        ]}
      >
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
          chordColor={c.chord}
          lyricColor={c.foreground}
          fontSize={fontSize}
          chordSize={chordSize}
          chordLine={chordLine}
          lyricLine={lyricLine}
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
  fontSize,
  chordSize,
  chordLine,
  lyricLine,
}: {
  segment: LineSegment;
  semitones: number;
  useFlats: boolean;
  chordColor: string;
  lyricColor: string;
  fontSize: number;
  chordSize: number;
  chordLine: number;
  lyricLine: number;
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
        const chordNode = (
          <Text
            style={[
              styles.chord,
              {
                color: chordColor,
                fontSize: chordSize,
                lineHeight: chordLine,
                opacity: isFirst && chord ? 1 : 0,
              },
            ]}
            numberOfLines={1}
          >
            {isFirst && chord ? chord : "\u00A0"}
          </Text>
        );
        return (
          <View key={i} style={styles.token}>
            {isFirst && chord ? (
              <ChordTooltip chord={chord}>{chordNode}</ChordTooltip>
            ) : (
              chordNode
            )}
            <Text
              style={[
                styles.lyric,
                {
                  color: lyricColor,
                  fontSize,
                  lineHeight: lyricLine,
                },
              ]}
            >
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
  section: {
    marginTop: 22,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  sectionText: {
    fontSize: 11,
    fontFamily: "Inter_800ExtraBold",
    letterSpacing: 2.5,
  },
  sectionRule: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    opacity: 0.5,
  },
  lyricOnly: {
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
    fontFamily: MONO_FONT,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  lyric: {
    fontFamily: "Inter_400Regular",
  },
});
