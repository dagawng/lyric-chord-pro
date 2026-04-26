import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ChordLyricLine } from "@/components/ChordLyricLine";
import { ChordTooltip } from "@/components/ChordTooltip";
import { useColors } from "@/hooks/useColors";
import { formatPlays, useSong } from "@/lib/api";
import {
  parseSong,
  shouldUseFlats,
  transposeKey,
} from "@/lib/chords";

const isWeb = Platform.OS === "web";
const FONT_SIZES = [14, 16, 18, 20, 22] as const;
const DEFAULT_FONT_INDEX = 1;

export default function SongDetailScreen() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const songQuery = useSong(id);

  const [semitones, setSemitones] = useState(0);
  const [fontIndex, setFontIndex] = useState(DEFAULT_FONT_INDEX);
  const [autoScroll, setAutoScroll] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(1);

  const scrollRef = useRef<ScrollView>(null);
  const offsetRef = useRef(0);
  const contentHeightRef = useRef(0);
  const layoutHeightRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  // auto-scroll
  useEffect(() => {
    if (!autoScroll) {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      return;
    }
    let last = performance.now();
    const tick = (t: number) => {
      const dt = t - last;
      last = t;
      const dy = (scrollSpeed * 28 * dt) / 1000;
      offsetRef.current += dy;
      const max =
        contentHeightRef.current - layoutHeightRef.current;
      if (offsetRef.current > max) {
        offsetRef.current = max;
        setAutoScroll(false);
      }
      scrollRef.current?.scrollTo({
        y: offsetRef.current,
        animated: false,
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [autoScroll, scrollSpeed]);

  const song = songQuery.data;
  const lines = useMemo(
    () => (song ? parseSong(song.content) : []),
    [song],
  );
  const useFlats = useMemo(
    () => (song ? shouldUseFlats(song.key) || semitones < 0 : false),
    [song, semitones],
  );
  const displayKey = useMemo(
    () => (song ? transposeKey(song.key, semitones) : ""),
    [song, semitones],
  );

  const topPad = (isWeb ? Math.max(insets.top, 67) : insets.top) + 8;
  const bottomPad = (isWeb ? 34 : insets.bottom) + 92;

  if (songQuery.isLoading) {
    return (
      <View
        style={[
          styles.center,
          { backgroundColor: c.background, paddingTop: topPad },
        ]}
      >
        <ActivityIndicator color={c.primary} />
      </View>
    );
  }

  if (songQuery.isError || !song) {
    return (
      <View
        style={[
          styles.center,
          { backgroundColor: c.background, paddingTop: topPad },
        ]}
      >
        <Ionicons
          name="alert-circle-outline"
          size={32}
          color={c.mutedForeground}
        />
        <Text style={[styles.errorTitle, { color: c.foreground }]}>
          Song not available
        </Text>
        <Pressable
          onPress={() => router.back()}
          style={[styles.retryBtn, { backgroundColor: c.primary }]}
        >
          <Text style={[styles.retryText, { color: c.primaryForeground }]}>
            Go back
          </Text>
        </Pressable>
      </View>
    );
  }

  const fontSize = FONT_SIZES[fontIndex];

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <StatusBar
        barStyle={c.background === "#0B0D11" ? "light-content" : "dark-content"}
      />

      {/* Floating top bar */}
      <View
        style={[
          styles.topBar,
          {
            paddingTop: topPad,
            backgroundColor: c.background,
            borderColor: c.border,
          },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={[
            styles.iconBtn,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
          hitSlop={6}
        >
          <Ionicons name="chevron-back" size={20} color={c.foreground} />
        </Pressable>
        <View style={{ flex: 1, alignItems: "center" }}>
          <Text
            numberOfLines={1}
            style={[styles.topBarTitle, { color: c.foreground }]}
          >
            {song.title}
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.topBarArtist, { color: c.mutedForeground }]}
          >
            {song.artist}
          </Text>
        </View>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        ref={scrollRef}
        scrollEventThrottle={16}
        onScroll={(e) => {
          offsetRef.current = e.nativeEvent.contentOffset.y;
        }}
        onContentSizeChange={(_w, h) => {
          contentHeightRef.current = h;
        }}
        onLayout={(e) => {
          layoutHeightRef.current = e.nativeEvent.layout.height;
        }}
        contentContainerStyle={{ paddingBottom: bottomPad }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero header */}
        <View
          style={[
            styles.hero,
            {
              backgroundColor: c.elevated,
              borderColor: c.border,
            },
          ]}
        >
          <View
            style={[
              styles.heroAccent,
              { backgroundColor: c.primary },
            ]}
          />
          <View style={styles.heroBody}>
            <View style={styles.heroBadgeRow}>
              <View
                style={[
                  styles.genreBadge,
                  { borderColor: c.border, backgroundColor: c.card },
                ]}
              >
                <Text
                  style={[styles.genreBadgeText, { color: c.mutedForeground }]}
                >
                  {song.genre.toUpperCase()}
                </Text>
              </View>
              {song.trending ? (
                <View
                  style={[
                    styles.trendingBadge,
                    { backgroundColor: c.accent },
                  ]}
                >
                  <Ionicons
                    name="flame"
                    size={10}
                    color={c.accentForeground}
                  />
                  <Text
                    style={[
                      styles.trendingBadgeText,
                      { color: c.accentForeground },
                    ]}
                  >
                    TRENDING
                  </Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.heroTitle, { color: c.foreground }]}>
              {song.title}
            </Text>
            <Text style={[styles.heroArtist, { color: c.mutedForeground }]}>
              {song.artist}
              {song.year ? ` · ${song.year}` : ""}
            </Text>

            {/* Stat strip */}
            <View
              style={[
                styles.statStrip,
                { borderColor: c.border, backgroundColor: c.card },
              ]}
            >
              <Stat label="KEY" value={displayKey} accent={c.primary} />
              <Divider color={c.border} />
              <Stat label="CAPO" value={song.capo === 0 ? "None" : `${song.capo}`} />
              <Divider color={c.border} />
              <Stat
                label="BPM"
                value={song.bpm ? String(song.bpm) : "—"}
              />
              <Divider color={c.border} />
              <Stat label="DIFF" value={song.difficulty.slice(0, 3)} />
            </View>

            {/* Sub stat row */}
            <View style={styles.subStatRow}>
              <View style={styles.subStat}>
                <Ionicons name="star" size={12} color={c.warning} />
                <Text
                  style={[styles.subStatText, { color: c.foreground }]}
                >
                  {song.rating.toFixed(1)}
                </Text>
                <Text
                  style={[
                    styles.subStatLabel,
                    { color: c.mutedForeground },
                  ]}
                >
                  rating
                </Text>
              </View>
              <View style={styles.subStat}>
                <Ionicons name="play" size={11} color={c.mutedForeground} />
                <Text
                  style={[styles.subStatText, { color: c.foreground }]}
                >
                  {formatPlays(song.plays)}
                </Text>
                <Text
                  style={[
                    styles.subStatLabel,
                    { color: c.mutedForeground },
                  ]}
                >
                  plays
                </Text>
              </View>
              <View style={styles.subStat}>
                <Ionicons
                  name="musical-note"
                  size={12}
                  color={c.mutedForeground}
                />
                <Text
                  style={[styles.subStatText, { color: c.foreground }]}
                >
                  {song.tuning}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Chord legend */}
        {song.chords.length > 0 ? (
          <View style={styles.chordsBlock}>
            <Text
              style={[styles.chordsHeader, { color: c.mutedForeground }]}
            >
              CHORDS USED
            </Text>
            <View style={styles.chordsRow}>
              {song.chords.map((chord) => {
                const display =
                  semitones === 0
                    ? chord
                    : transposeKey(chord, semitones);
                return (
                  <ChordTooltip key={chord} chord={display}>
                    <View
                      style={[
                        styles.chordPill,
                        {
                          borderColor: c.border,
                          backgroundColor: c.card,
                        },
                      ]}
                    >
                      <Text
                        style={[styles.chordPillText, { color: c.chord }]}
                      >
                        {display}
                      </Text>
                    </View>
                  </ChordTooltip>
                );
              })}
            </View>
          </View>
        ) : null}

        {/* Sheet */}
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: c.card,
              borderColor: c.border,
            },
          ]}
        >
          <View style={{ paddingHorizontal: 18, paddingVertical: 16 }}>
            {lines.map((line, idx) => (
              <ChordLyricLine
                key={idx}
                line={line}
                semitones={semitones}
                useFlats={useFlats}
                fontSize={fontSize}
              />
            ))}
          </View>
        </View>

      </ScrollView>

      {/* Sticky toolbar */}
      <Toolbar
        bottomInset={isWeb ? 12 : insets.bottom + 8}
        semitones={semitones}
        onTransposeUp={() => setSemitones((s) => Math.min(11, s + 1))}
        onTransposeDown={() => setSemitones((s) => Math.max(-11, s - 1))}
        onTransposeReset={() => setSemitones(0)}
        fontIndex={fontIndex}
        onFontDown={() => setFontIndex((i) => Math.max(0, i - 1))}
        onFontUp={() =>
          setFontIndex((i) => Math.min(FONT_SIZES.length - 1, i + 1))
        }
        autoScroll={autoScroll}
        onToggleScroll={() => setAutoScroll((a) => !a)}
        scrollSpeed={scrollSpeed}
        onChangeSpeed={() =>
          setScrollSpeed((s) => (s >= 3 ? 1 : s + 1))
        }
      />
    </View>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: string;
}) {
  const c = useColors();
  return (
    <View style={styles.stat}>
      <Text style={[styles.statLabel, { color: c.mutedForeground }]}>
        {label}
      </Text>
      <Text
        style={[
          styles.statValue,
          { color: accent ?? c.foreground },
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

function Divider({ color }: { color: string }) {
  return (
    <View
      style={{
        width: StyleSheet.hairlineWidth,
        alignSelf: "stretch",
        backgroundColor: color,
      }}
    />
  );
}

function Toolbar(props: {
  bottomInset: number;
  semitones: number;
  onTransposeUp: () => void;
  onTransposeDown: () => void;
  onTransposeReset: () => void;
  fontIndex: number;
  onFontUp: () => void;
  onFontDown: () => void;
  autoScroll: boolean;
  onToggleScroll: () => void;
  scrollSpeed: number;
  onChangeSpeed: () => void;
}) {
  const c = useColors();
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!props.autoScroll) {
      pulse.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [props.autoScroll, pulse]);

  const playOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.5],
  });

  return (
    <View
      style={[
        styles.toolbar,
        {
          bottom: props.bottomInset,
          backgroundColor: c.elevated,
          borderColor: c.border,
        },
      ]}
    >
      {/* Transpose group */}
      <View style={styles.group}>
        <Pressable
          onPress={props.onTransposeDown}
          style={[
            styles.tBtn,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
        >
          <Ionicons name="remove" size={18} color={c.foreground} />
        </Pressable>
        <Pressable
          onPress={props.onTransposeReset}
          style={styles.transposeReadout}
        >
          <Text
            style={[styles.transposeLabel, { color: c.mutedForeground }]}
          >
            TRANSPOSE
          </Text>
          <Text
            style={[styles.transposeValue, { color: c.foreground }]}
          >
            {props.semitones > 0 ? "+" : ""}
            {props.semitones}
          </Text>
        </Pressable>
        <Pressable
          onPress={props.onTransposeUp}
          style={[
            styles.tBtn,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
        >
          <Ionicons name="add" size={18} color={c.foreground} />
        </Pressable>
      </View>

      <View style={[styles.divider, { backgroundColor: c.border }]} />

      {/* Font size */}
      <View style={styles.group}>
        <Pressable
          onPress={props.onFontDown}
          style={[
            styles.tBtnSm,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
        >
          <Text style={[styles.fontIconSm, { color: c.foreground }]}>A</Text>
        </Pressable>
        <Pressable
          onPress={props.onFontUp}
          style={[
            styles.tBtnSm,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
        >
          <Text style={[styles.fontIconLg, { color: c.foreground }]}>A</Text>
        </Pressable>
      </View>

      <View style={[styles.divider, { backgroundColor: c.border }]} />

      {/* Auto scroll */}
      <View style={styles.group}>
        <Animated.View style={{ opacity: playOpacity }}>
          <Pressable
            onPress={props.onToggleScroll}
            style={[
              styles.scrollBtn,
              {
                backgroundColor: props.autoScroll
                  ? c.primary
                  : c.card,
                borderColor: props.autoScroll ? c.primary : c.border,
              },
            ]}
          >
            <Ionicons
              name={props.autoScroll ? "pause" : "play"}
              size={16}
              color={
                props.autoScroll ? c.primaryForeground : c.foreground
              }
            />
          </Pressable>
        </Animated.View>
        <Pressable
          onPress={props.onChangeSpeed}
          style={[
            styles.speedBtn,
            { borderColor: c.border, backgroundColor: c.card },
          ]}
        >
          <Text
            style={[styles.speedText, { color: c.foreground }]}
          >
            {props.scrollSpeed}×
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 12,
  },
  errorTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 16,
    marginTop: 4,
  },
  retryBtn: {
    marginTop: 6,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryText: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
  },

  topBar: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
  },
  topBarTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
    letterSpacing: -0.2,
    maxWidth: 240,
  },
  topBarArtist: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    marginTop: 1,
    maxWidth: 240,
  },

  hero: {
    margin: 16,
    borderRadius: 18,
    overflow: "hidden",
    flexDirection: "row",
    borderWidth: StyleSheet.hairlineWidth,
  },
  heroAccent: {
    width: 6,
  },
  heroBody: {
    flex: 1,
    padding: 18,
  },
  heroBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  genreBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: StyleSheet.hairlineWidth,
  },
  genreBadgeText: {
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    letterSpacing: 1,
  },
  trendingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
  },
  trendingBadgeText: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 9,
    letterSpacing: 0.6,
  },
  heroTitle: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 26,
    letterSpacing: -0.8,
    lineHeight: 30,
  },
  heroArtist: {
    fontFamily: "Inter_500Medium",
    fontSize: 14,
    marginTop: 4,
  },

  statStrip: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "stretch",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
    paddingVertical: 10,
  },
  stat: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 4,
  },
  statLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 9,
    letterSpacing: 1,
  },
  statValue: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 16,
    marginTop: 2,
    letterSpacing: -0.3,
  },
  subStatRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginTop: 12,
    flexWrap: "wrap",
  },
  subStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  subStatText: {
    fontFamily: "Inter_700Bold",
    fontSize: 12,
  },
  subStatLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
  },

  chordsBlock: {
    paddingHorizontal: 18,
    marginTop: 4,
    marginBottom: 8,
  },
  chordsHeader: {
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  chordsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  chordPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: StyleSheet.hairlineWidth,
  },
  chordPillText: {
    fontFamily: "Inter_700Bold",
    fontSize: 12,
    letterSpacing: 0.2,
  },

  sheet: {
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },

  fineprint: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    textAlign: "center",
    marginTop: 22,
    paddingHorizontal: 32,
  },

  toolbar: {
    position: "absolute",
    left: 12,
    right: 12,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    elevation: 12,
  },
  group: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    alignSelf: "stretch",
  },
  tBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
  },
  tBtnSm: {
    width: 32,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
  },
  fontIconSm: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 11,
  },
  fontIconLg: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 16,
  },
  transposeReadout: {
    minWidth: 64,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  transposeLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 8,
    letterSpacing: 1.2,
  },
  transposeValue: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 14,
    marginTop: 1,
  },
  scrollBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
  },
  speedBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    minWidth: 38,
    alignItems: "center",
  },
  speedText: {
    fontFamily: "Inter_700Bold",
    fontSize: 12,
  },
});
