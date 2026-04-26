import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Line, Rect, Text as SvgText } from "react-native-svg";

import { useColors } from "@/hooks/useColors";
import { getChordShape } from "@/lib/chordDiagrams";

type Props = {
  chord: string;
  width?: number;
};

const STRINGS = 6;
const FRETS = 5;

export function ChordDiagram({ chord, width = 132 }: Props) {
  const c = useColors();
  const shape = getChordShape(chord);

  const padX = 14;
  const padTop = 22;
  const padBottom = 14;
  const cellW = (width - padX * 2) / (STRINGS - 1);
  const cellH = cellW * 1.05;
  const height = padTop + cellH * FRETS + padBottom;

  if (!shape) {
    return (
      <View
        style={[
          styles.wrap,
          {
            backgroundColor: c.elevated,
            borderColor: c.border,
            width,
            paddingVertical: 12,
          },
        ]}
      >
        <Text style={[styles.title, { color: c.foreground }]}>{chord}</Text>
        <Text style={[styles.unknown, { color: c.mutedForeground }]}>
          Diagram unavailable
        </Text>
      </View>
    );
  }

  const baseFret = shape.baseFret ?? 1;
  const showsBaseFret = baseFret > 1;
  const stringColor = c.foreground;
  const dotColor = c.primary;
  const dotTextColor = c.primaryForeground;
  const mutedColor = c.mutedForeground;
  const nutColor = c.foreground;

  const stringX = (i: number) => padX + i * cellW;
  const fretY = (f: number) => padTop + f * cellH;

  return (
    <View
      style={[
        styles.wrap,
        { backgroundColor: c.elevated, borderColor: c.border, width },
      ]}
    >
      <Text style={[styles.title, { color: c.foreground }]}>{chord}</Text>
      <Svg width={width} height={height}>
        {/* Nut (top thick line) — only if at fret 1 */}
        {!showsBaseFret ? (
          <Rect
            x={padX - 1}
            y={padTop - 3}
            width={(STRINGS - 1) * cellW + 2}
            height={3}
            fill={nutColor}
          />
        ) : null}

        {/* Frets */}
        {Array.from({ length: FRETS + 1 }).map((_, f) => (
          <Line
            key={`f-${f}`}
            x1={padX}
            y1={fretY(f)}
            x2={padX + (STRINGS - 1) * cellW}
            y2={fretY(f)}
            stroke={stringColor}
            strokeOpacity={0.35}
            strokeWidth={1}
          />
        ))}

        {/* Strings */}
        {Array.from({ length: STRINGS }).map((_, s) => (
          <Line
            key={`s-${s}`}
            x1={stringX(s)}
            y1={padTop}
            x2={stringX(s)}
            y2={padTop + FRETS * cellH}
            stroke={stringColor}
            strokeOpacity={0.55}
            strokeWidth={1}
          />
        ))}

        {/* Base fret label */}
        {showsBaseFret ? (
          <SvgText
            x={padX - 6}
            y={fretY(0) + cellH * 0.65}
            fontSize={10}
            fontWeight="700"
            fill={mutedColor}
            textAnchor="end"
          >
            {`${baseFret}fr`}
          </SvgText>
        ) : null}

        {/* Open / muted markers above the nut */}
        {shape.frets.map((fret, i) => {
          const x = stringX(i);
          const y = padTop - 9;
          if (fret === -1) {
            return (
              <SvgText
                key={`x-${i}`}
                x={x}
                y={y}
                fontSize={11}
                fontWeight="700"
                fill={mutedColor}
                textAnchor="middle"
              >
                ×
              </SvgText>
            );
          }
          if (fret === 0) {
            return (
              <Circle
                key={`o-${i}`}
                cx={x}
                cy={y - 3}
                r={4}
                stroke={mutedColor}
                strokeWidth={1.2}
                fill="none"
              />
            );
          }
          return null;
        })}

        {/* Barres */}
        {(shape.barres ?? []).map((b, i) => {
          const relFret = b.fret - baseFret + 1;
          if (relFret < 1 || relFret > FRETS) return null;
          const y = fretY(relFret) - cellH / 2;
          return (
            <Rect
              key={`barre-${i}`}
              x={stringX(b.from) - 6}
              y={y - 6}
              width={(b.to - b.from) * cellW + 12}
              height={12}
              rx={6}
              fill={dotColor}
            />
          );
        })}

        {/* Dots */}
        {shape.frets.map((fret, i) => {
          if (fret <= 0) return null;
          const relFret = fret - baseFret + 1;
          if (relFret < 1 || relFret > FRETS) return null;
          const cx = stringX(i);
          const cy = fretY(relFret) - cellH / 2;
          return (
            <React.Fragment key={`d-${i}`}>
              <Circle cx={cx} cy={cy} r={cellW * 0.36} fill={dotColor} />
              <SvgText
                x={cx}
                y={cy + 3.5}
                fontSize={9}
                fontWeight="800"
                fill={dotTextColor}
                textAnchor="middle"
              >
                {String(fret)}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 6,
    alignItems: "center",
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  unknown: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    marginTop: 4,
  },
});
