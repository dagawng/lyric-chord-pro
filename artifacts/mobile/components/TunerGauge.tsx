import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useSharedValue,
  withSpring,
  useAnimatedStyle,
} from "react-native-reanimated";
import { G, Line, Path, Svg, Text as SvgText } from "react-native-svg";

import { useColors } from "@/hooks/useColors";
import { centsToAngle } from "@/lib/tuner";

// ─── Constants ───────────────────────────────────────────────────────────────

const W = 300;
const H = 195;
const CX = 150;
const CY = 182; // pivot — near the bottom
const R_OUTER = 145;
const R_INNER = 108;
const NEEDLE_LEN = 138;

// ─── SVG path helpers ────────────────────────────────────────────────────────

/** Convert an angle (degrees clockwise from 12 o'clock) to SVG Cartesian coords */
function polar(r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) };
}

/** Build a donut-arc path from startDeg to endDeg (clockwise from 12 o'clock). */
function donutArc(
  outerR: number,
  innerR: number,
  startDeg: number,
  endDeg: number,
): string {
  const o1 = polar(outerR, startDeg);
  const o2 = polar(outerR, endDeg);
  const i1 = polar(innerR, startDeg);
  const i2 = polar(innerR, endDeg);
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  return [
    `M ${o1.x.toFixed(2)} ${o1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${large} 1 ${o2.x.toFixed(2)} ${o2.y.toFixed(2)}`,
    `L ${i2.x.toFixed(2)} ${i2.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${large} 0 ${i1.x.toFixed(2)} ${i1.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

/** Build a line tick mark at a given angle, from r0 to r1 */
function tick(r0: number, r1: number, deg: number) {
  const a = polar(r0, deg);
  const b = polar(r1, deg);
  return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
}

// ─── Pre-computed arc zones (degrees from 12 o'clock) ────────────────────────
// Full gauge: -80° to +80°  (160° sweep)
// Green  "in tune":     -10° to +10°  → ±6.25 cents on a 1.6 scale
// Amber  "close":       -34° to -10°  and +10° to +34°
// Red    "off":         -80° to -34°  and +34° to +80°

const ZONES = {
  redLeft: donutArc(R_OUTER, R_INNER, -80, -35),
  amberLeft: donutArc(R_OUTER, R_INNER, -35, -12),
  green: donutArc(R_OUTER, R_INNER, -12, 12),
  amberRight: donutArc(R_OUTER, R_INNER, 12, 35),
  redRight: donutArc(R_OUTER, R_INNER, 35, 80),
};

// Tick marks at -50, -25, 0, +25, +50 cents (scaled to angles)
const TICKS = [-80, -40, 0, 40, 80];
const TICK_LABELS = ["-50", "-25", "0", "+25", "+50"];

// ─── Component ────────────────────────────────────────────────────────────────

type Props = {
  cents: number;
  active: boolean;
  inTune: boolean;
};

export function TunerGauge({ cents, active, inTune }: Props) {
  const c = useColors();
  const isDark = c.background === "#0B0D11";

  const needleAngle = useSharedValue(0);

  useEffect(() => {
    if (!active) {
      needleAngle.value = withSpring(0, { damping: 20, stiffness: 80 });
      return;
    }
    needleAngle.value = withSpring(centsToAngle(cents), {
      damping: 18,
      stiffness: 120,
      mass: 0.6,
    });
  }, [cents, active]);

  const needleStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${needleAngle.value}deg` }],
  }));

  const trackFill = isDark ? "#1A1E26" : "#E8E2D6";
  const needleColor = inTune ? c.success : c.primary;
  const pivotColor = inTune ? c.success : c.foreground;

  const gRed = isDark ? "#7A2525" : "#C04040";
  const gAmber = isDark ? "#7A5A10" : "#C08020";
  const gGreen = isDark ? "#1F6B33" : "#2A8040";
  const gRedA = active ? "DD" : "55";
  const gAmberA = active ? "CC" : "44";
  const gGreenA = active ? "FF" : "55";

  return (
    <View style={styles.wrap}>
      {/* SVG arc track + tick marks */}
      <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <G>
          {/* Background arc (full sweep) */}
          <Path
            d={donutArc(R_OUTER, R_INNER, -80, 80)}
            fill={trackFill}
          />

          {/* Color zones */}
          <Path d={ZONES.redLeft} fill={`${gRed}${gRedA}`} />
          <Path d={ZONES.amberLeft} fill={`${gAmber}${gAmberA}`} />
          <Path d={ZONES.green} fill={`${gGreen}${gGreenA}`} />
          <Path d={ZONES.amberRight} fill={`${gAmber}${gAmberA}`} />
          <Path d={ZONES.redRight} fill={`${gRed}${gRedA}`} />

          {/* Tick marks */}
          {TICKS.map((deg, i) => {
            const isCenter = deg === 0;
            const t = tick(R_INNER - 2, R_INNER - (isCenter ? 14 : 9), deg);
            return (
              <Line
                key={i}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={c.mutedForeground}
                strokeWidth={isCenter ? 2 : 1}
                strokeLinecap="round"
              />
            );
          })}

          {/* Tick labels */}
          {TICKS.map((deg, i) => {
            const pos = polar(R_INNER - 22, deg);
            return (
              <SvgText
                key={i}
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                alignmentBaseline="middle"
                fill={c.mutedForeground}
                fontSize={9}
                fontFamily="Inter_400Regular, System"
              >
                {TICK_LABELS[i]}
              </SvgText>
            );
          })}

          {/* Center divider lines */}
          {[-80, 80].map((deg, i) => {
            const a = polar(R_INNER - 2, deg);
            const b = polar(R_OUTER + 2, deg);
            return (
              <Line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={c.background}
                strokeWidth={2}
              />
            );
          })}
        </G>
      </Svg>

      {/* Animated needle — rotates around CX, CY */}
      <Animated.View
        style={[
          styles.needlePivot,
          { left: CX, top: CY },
          needleStyle,
        ]}
      >
        <View
          style={[
            styles.needle,
            { backgroundColor: needleColor },
          ]}
        />
      </Animated.View>

      {/* Pivot dot */}
      <View
        style={[
          styles.pivotDot,
          {
            left: CX - 8,
            top: CY - 8,
            backgroundColor: pivotColor,
            borderColor: c.background,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: W,
    height: H,
    position: "relative",
    alignSelf: "center",
  },
  needlePivot: {
    position: "absolute",
    width: 0,
    height: 0,
    alignItems: "center",
  },
  needle: {
    position: "absolute",
    width: 3,
    height: NEEDLE_LEN,
    bottom: 0,
    left: -1.5,
    borderRadius: 2,
    // slight taper at the tip
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 0 },
  },
  pivotDot: {
    position: "absolute",
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
  },
});
