/**
 * Guitar tuner screen.
 *
 * Audio engine:
 *   Web    — browser AudioContext + getUserMedia + AnalyserNode
 *   Native — react-native-audio-api AudioContext + AudioRecorder +
 *            RecorderAdapterNode + AnalyserNode
 *
 * Both platforms share the same RAF-based pitch-detection loop and
 * the same UI (no "web-only" fallbacks).
 */

import { Ionicons } from "@expo/vector-icons";
import { requestRecordingPermissionsAsync } from "expo-audio";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TunerGauge } from "@/components/TunerGauge";
import { useColors } from "@/hooks/useColors";
import {
  GUITAR_STRINGS,
  detectPitch,
  frequencyToNote,
  getTuningStatus,
  type NoteResult,
} from "@/lib/tuner";

// ─── Types ────────────────────────────────────────────────────────────────────

const isWeb = Platform.OS === "web";

/** Import react-native-audio-api types for native use only */
import type {
  AudioContext as RNACtx,
  AudioRecorder as RNARec,
  AnalyserNode as RNAAnalyser,
} from "react-native-audio-api";

type WebEngine = {
  kind: "web";
  ctx: AudioContext;
  analyser: AnalyserNode;
  stream: MediaStream;
  buf: Float32Array;
  rafId: number;
};

type NativeEngine = {
  kind: "native";
  ctx: RNACtx;
  recorder: RNARec;
  analyser: RNAAnalyser;
  buf: Float32Array;
  rafId: number;
};

type Engine = WebEngine | NativeEngine;

type PermState = "idle" | "requesting" | "granted" | "denied" | "error";

type TunerState = {
  result: NoteResult | null;
  active: boolean;
};

const FFT_SIZE = 2048;

// ─── Component ────────────────────────────────────────────────────────────────

export default function TunerScreen() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const isDark = c.background === "#0B0D11";

  const [perm, setPerm] = useState<PermState>("idle");
  const [tuner, setTuner] = useState<TunerState>({ result: null, active: false });

  const engineRef = useRef<Engine | null>(null);

  useEffect(() => () => tearDown(), []);

  // ─── Shared tick loop ───────────────────────────────────────────────────

  function buildTickLoop(
    analyser: { getFloatTimeDomainData: (buf: Float32Array<ArrayBuffer>) => void },
    sampleRate: number,
    buf: Float32Array<ArrayBuffer>,
    onRafId: (id: number) => void,
  ) {
    const tick = () => {
      analyser.getFloatTimeDomainData(buf);
      const freq = detectPitch(buf, sampleRate);
      if (freq > 0) {
        setTuner({ result: frequencyToNote(freq), active: true });
      } else {
        setTuner((prev) => ({ ...prev, active: true }));
      }
      onRafId(requestAnimationFrame(tick));
    };
    onRafId(requestAnimationFrame(tick));
  }

  // ─── Start engine ───────────────────────────────────────────────────────

  const startEngine = useCallback(async () => {
    if (engineRef.current) tearDown();
    setPerm("requesting");

    try {
      if (isWeb) {
        // ── Web: browser AudioContext ─────────────────────────────────────
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false,
          },
        });
        const ctx = new AudioContext();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = FFT_SIZE;
        analyser.smoothingTimeConstant = 0;
        ctx.createMediaStreamSource(stream).connect(analyser);

        const buf = new Float32Array(FFT_SIZE);
        const engine: WebEngine = { kind: "web", ctx, analyser, stream, buf, rafId: 0 };
        engineRef.current = engine;

        buildTickLoop(analyser, ctx.sampleRate, buf, (id) => {
          if (engineRef.current?.kind === "web") engineRef.current.rafId = id;
        });
      } else {
        // ── Native: react-native-audio-api ────────────────────────────────
        const { granted } = await requestRecordingPermissionsAsync();
        if (!granted) {
          setPerm("denied");
          return;
        }

        // Dynamic require so the native module is only loaded on native
        const rna = require("react-native-audio-api") as typeof import("react-native-audio-api");
        const ctx = new rna.AudioContext();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = FFT_SIZE;
        analyser.smoothingTimeConstant = 0;

        const recorder = new rna.AudioRecorder();
        const recorderAdapter = ctx.createRecorderAdapter();
        recorder.connect(recorderAdapter);
        recorderAdapter.connect(analyser);
        recorder.start();

        const buf = new Float32Array(FFT_SIZE);
        const engine: NativeEngine = {
          kind: "native",
          ctx,
          recorder,
          analyser,
          buf,
          rafId: 0,
        };
        engineRef.current = engine;

        buildTickLoop(analyser, ctx.sampleRate, buf, (id) => {
          if (engineRef.current?.kind === "native") engineRef.current.rafId = id;
        });
      }

      setPerm("granted");
    } catch {
      setPerm("denied");
    }
  }, []);

  // ─── Stop / tear down ───────────────────────────────────────────────────

  function tearDown() {
    const engine = engineRef.current;
    if (!engine) return;
    cancelAnimationFrame(engine.rafId);
    if (engine.kind === "web") {
      engine.stream.getTracks().forEach((t) => t.stop());
      engine.ctx.close();
    } else {
      engine.recorder.stop();
      engine.ctx.close();
    }
    engineRef.current = null;
    setTuner({ result: null, active: false });
  }

  const stopEngine = useCallback(() => {
    tearDown();
    setPerm("idle");
  }, []);

  // ─── Derived display state ──────────────────────────────────────────────

  const result = tuner.result;
  const cents = result?.cents ?? 0;
  const status = result ? getTuningStatus(cents) : "idle";
  const inTune = status === "in-tune";

  const statusLabel =
    status === "in-tune"
      ? "IN TUNE ✓"
      : status === "sharp"
        ? "SHARP ↑"
        : status === "flat"
          ? "FLAT ↓"
          : perm === "granted"
            ? "Listening…"
            : "—";

  const statusColor =
    status === "in-tune"
      ? c.success
      : status === "idle"
        ? c.mutedForeground
        : c.warning;

  const topPad = insets.top + 12;
  const botPad = insets.bottom + 16;

  // ─── Render ─────────────────────────────────────────────────────────────

  return (
    <View style={[styles.screen, { backgroundColor: c.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* ── Header ───────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.header,
          { paddingTop: topPad, borderBottomColor: c.border },
        ]}
      >
        <Pressable
          onPress={() => {
            tearDown();
            router.back();
          }}
          style={[styles.backBtn, { backgroundColor: c.card, borderColor: c.border }]}
          hitSlop={8}
        >
          <Ionicons name="chevron-back" size={20} color={c.foreground} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: c.foreground }]}>TUNER</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: botPad }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Gauge ──────────────────────────────────────────────────────── */}
        <View style={styles.gaugeWrap}>
          <TunerGauge
            cents={cents}
            active={perm === "granted" && tuner.active}
            inTune={inTune}
          />
        </View>

        {/* ── Note display card ───────────────────────────────────────────── */}
        <View
          style={[
            styles.noteCard,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
        >
          <View style={styles.noteRow}>
            <Text
              style={[
                styles.noteLetter,
                {
                  color: result
                    ? inTune
                      ? c.success
                      : c.primary
                    : c.mutedForeground,
                },
              ]}
            >
              {result?.note ?? "—"}
            </Text>
            {result && (
              <Text style={[styles.noteOctave, { color: c.mutedForeground }]}>
                {result.octave}
              </Text>
            )}
          </View>

          <Text style={[styles.freqText, { color: c.mutedForeground }]}>
            {result ? `${result.frequency.toFixed(1)} Hz` : "—"}
          </Text>

          <View style={styles.centsRow}>
            <Text
              style={[
                styles.centsNumber,
                { color: result ? statusColor : c.mutedForeground },
              ]}
            >
              {result ? `${cents >= 0 ? "+" : ""}${cents}¢` : "0¢"}
            </Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor:
                  inTune
                    ? `${c.success}22`
                    : status === "idle"
                      ? c.muted
                      : `${c.warning}22`,
              },
            ]}
          >
            <Text style={[styles.statusText, { color: statusColor }]}>
              {statusLabel}
            </Text>
          </View>
        </View>

        {/* ── Guitar string reference ─────────────────────────────────────── */}
        <View
          style={[
            styles.section,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
        >
          <Text style={[styles.sectionLabel, { color: c.mutedForeground }]}>
            STANDARD TUNING (EADGBe)
          </Text>
          <View style={styles.stringsGrid}>
            {GUITAR_STRINGS.map((gs) => {
              const isClosest = result?.closestString?.name === gs.name;
              return (
                <View
                  key={gs.name}
                  style={[
                    styles.stringPill,
                    {
                      backgroundColor: isClosest
                        ? inTune
                          ? `${c.success}22`
                          : `${c.primary}22`
                        : c.secondary,
                      borderColor: isClosest
                        ? inTune
                          ? c.success
                          : c.primary
                        : c.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.stringName,
                      {
                        color: isClosest
                          ? inTune
                            ? c.success
                            : c.primary
                          : c.foreground,
                        fontFamily: "Inter_700Bold",
                      },
                    ]}
                  >
                    {gs.name}
                  </Text>
                  <Text
                    style={[styles.stringFreq, { color: c.mutedForeground }]}
                  >
                    {gs.freq} Hz
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* ── CTA ─────────────────────────────────────────────────────────── */}
        <View style={styles.ctaArea}>
          {perm === "idle" && (
            <Pressable
              style={[styles.startBtn, { backgroundColor: c.primary }]}
              onPress={startEngine}
            >
              <Ionicons name="mic" size={22} color={c.primaryForeground} />
              <Text style={[styles.startBtnText, { color: c.primaryForeground }]}>
                Start Tuner
              </Text>
            </Pressable>
          )}

          {perm === "requesting" && (
            <View style={[styles.startBtn, { backgroundColor: c.secondary }]}>
              <Text style={[styles.startBtnText, { color: c.mutedForeground }]}>
                Requesting microphone…
              </Text>
            </View>
          )}

          {perm === "denied" && (
            <>
              <View
                style={[
                  styles.errorBox,
                  {
                    backgroundColor: `${c.destructive}18`,
                    borderColor: `${c.destructive}44`,
                  },
                ]}
              >
                <Ionicons name="mic-off" size={20} color={c.destructive} />
                <Text style={[styles.errorText, { color: c.destructive }]}>
                  {isWeb
                    ? "Microphone access was denied. Allow it in your browser settings and try again."
                    : "Microphone access was denied. Allow it in Settings → Privacy → Microphone."}
                </Text>
              </View>
              <Pressable
                style={[
                  styles.startBtn,
                  {
                    backgroundColor: c.card,
                    borderColor: c.border,
                    borderWidth: 1,
                  },
                ]}
                onPress={startEngine}
              >
                <Text style={[styles.startBtnText, { color: c.foreground }]}>
                  Try Again
                </Text>
              </Pressable>
            </>
          )}

          {perm === "granted" && (
            <Pressable
              style={[
                styles.stopBtn,
                { backgroundColor: c.card, borderColor: c.border },
              ]}
              onPress={stopEngine}
            >
              <Ionicons
                name="stop-circle-outline"
                size={20}
                color={c.destructive}
              />
              <Text style={[styles.stopBtnText, { color: c.destructive }]}>
                Stop
              </Text>
            </Pressable>
          )}
        </View>

        {/* ── Tips ────────────────────────────────────────────────────────── */}
        <View style={[styles.tips, { borderTopColor: c.border }]}>
          {[
            "Play one string at a time, clearly",
            "Watch the needle — left is flat, right is sharp",
            "Tighten the peg to raise pitch, loosen to lower",
            "Tune in a quiet room for best accuracy",
          ].map((tip, i) => (
            <View key={i} style={styles.tipRow}>
              <View style={[styles.tipDot, { backgroundColor: c.primary }]} />
              <Text style={[styles.tipText, { color: c.mutedForeground }]}>
                {tip}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: { flex: 1 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
    letterSpacing: 2,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
    gap: 16,
  },
  gaugeWrap: {
    alignItems: "center",
    marginTop: 8,
    marginBottom: -8,
  },

  noteCard: {
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 24,
    paddingHorizontal: 24,
    alignItems: "center",
    gap: 6,
  },
  noteRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 4,
  },
  noteLetter: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 80,
    lineHeight: 84,
    letterSpacing: -2,
  },
  noteOctave: {
    fontFamily: "Inter_500Medium",
    fontSize: 24,
    marginTop: 16,
  },
  freqText: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    letterSpacing: 0.5,
    marginTop: 2,
  },
  centsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  centsNumber: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 22,
    letterSpacing: 0.5,
  },
  statusBadge: {
    marginTop: 8,
    paddingHorizontal: 18,
    paddingVertical: 6,
    borderRadius: 100,
  },
  statusText: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    letterSpacing: 1.5,
  },

  section: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    gap: 12,
  },
  sectionLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 10,
    letterSpacing: 1.5,
  },
  stringsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  stringPill: {
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: "center",
    minWidth: 78,
    flex: 1,
  },
  stringName: {
    fontSize: 18,
    lineHeight: 22,
  },
  stringFreq: {
    fontFamily: "Inter_400Regular",
    fontSize: 10,
    marginTop: 2,
  },

  ctaArea: {
    gap: 12,
  },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderRadius: 14,
  },
  startBtnText: {
    fontFamily: "Inter_700Bold",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  stopBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  stopBtnText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
    letterSpacing: 0.5,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  errorText: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 19,
  },

  tips: {
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
  tipRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  tipDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: 7,
    flexShrink: 0,
  },
  tipText: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 20,
  },
});
