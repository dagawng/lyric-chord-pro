import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";
import { formatPlays, type SongSummary } from "@/lib/api";

type Variant = "list" | "rank" | "featured";

type Props = {
  song: SongSummary;
  variant?: Variant;
  rank?: number;
};

export function SongCard({ song, variant = "list", rank }: Props) {
  const c = useColors();
  const router = useRouter();
  const open = () => router.push(`/song/${song.id}`);

  if (variant === "featured") {
    return (
      <Pressable
        onPress={open}
        style={({ pressed }) => [
          styles.featuredCard,
          {
            backgroundColor: c.elevated,
            borderColor: c.border,
            opacity: pressed ? 0.85 : 1,
          },
        ]}
      >
        <View style={styles.featuredArt}>
            <View
              style={[styles.artGradient, { backgroundColor: c.primary }]}
            />
            <View
              style={[styles.artGradientOverlay, { backgroundColor: c.accent }]}
            />
            <Text style={[styles.artInitial, { color: c.primaryForeground }]}>
              {song.title.charAt(0).toUpperCase()}
            </Text>
            {song.trending ? (
              <View
                style={[styles.featuredBadge, { backgroundColor: c.accent }]}
              >
                <Ionicons name="flame" size={10} color={c.accentForeground} />
                <Text
                  style={[
                    styles.featuredBadgeText,
                    { color: c.accentForeground },
                  ]}
                >
                  TRENDING
                </Text>
              </View>
            ) : null}
          </View>
          <View style={styles.featuredBody}>
            <Text
              style={[styles.featuredTitle, { color: c.foreground }]}
              numberOfLines={1}
            >
              {song.title}
            </Text>
            <Text
              style={[styles.featuredArtist, { color: c.mutedForeground }]}
              numberOfLines={1}
            >
              {song.artist}
            </Text>
            <View style={styles.featuredMetaRow}>
              <KeyChip color={c.primary} text={song.key} />
              <Text
                style={[styles.featuredMetaText, { color: c.mutedForeground }]}
              >
                {song.difficulty}
              </Text>
            </View>
          </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={open}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: c.card,
          borderColor: c.border,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
        {variant === "rank" && typeof rank === "number" ? (
          <View style={styles.rank}>
            <Text style={[styles.rankNumber, { color: c.mutedForeground }]}>
              {String(rank).padStart(2, "0")}
            </Text>
          </View>
        ) : (
          <View
            style={[
              styles.thumb,
              { backgroundColor: c.primary, borderColor: c.border },
            ]}
          >
            <Text style={[styles.thumbText, { color: c.primaryForeground }]}>
              {song.title.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        <View style={styles.rowBody}>
          <Text
            style={[styles.rowTitle, { color: c.foreground }]}
            numberOfLines={1}
          >
            {song.title}
          </Text>
          <Text
            style={[styles.rowArtist, { color: c.mutedForeground }]}
            numberOfLines={1}
          >
            {song.artist} · {song.genre}
          </Text>
          <View style={styles.rowMetaRow}>
            <KeyChip color={c.primary} text={song.key} />
            <View
              style={[styles.diffPill, { borderColor: c.border }]}
            >
              <Text style={[styles.diffText, { color: c.mutedForeground }]}>
                {song.difficulty}
              </Text>
            </View>
            <View style={styles.statRow}>
              <Ionicons
                name="star"
                size={11}
                color={c.warning}
                style={{ marginRight: 3 }}
              />
              <Text style={[styles.statText, { color: c.mutedForeground }]}>
                {song.rating.toFixed(1)}
              </Text>
            </View>
            <View style={styles.statRow}>
              <Ionicons
                name="play"
                size={10}
                color={c.mutedForeground}
                style={{ marginRight: 3 }}
              />
              <Text style={[styles.statText, { color: c.mutedForeground }]}>
                {formatPlays(song.plays)}
              </Text>
            </View>
          </View>
        </View>
        <Ionicons
          name="chevron-forward"
          size={18}
          color={c.mutedForeground}
        />
      </Pressable>
  );
}

function KeyChip({ color, text }: { color: string; text: string }) {
  return (
    <View style={[styles.keyChip, { backgroundColor: color }]}>
      <Text style={styles.keyChipText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignSelf: "stretch",
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  rank: {
    width: 36,
    alignItems: "center",
  },
  rankNumber: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 20,
    letterSpacing: -0.5,
  },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
  },
  thumbText: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 22,
  },
  rowBody: {
    flex: 1,
    minWidth: 0,
  },
  rowTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 15,
    letterSpacing: -0.2,
  },
  rowArtist: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    marginTop: 2,
  },
  rowMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  keyChip: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    minWidth: 28,
    alignItems: "center",
  },
  keyChipText: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 11,
    letterSpacing: 0.3,
  },
  diffPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: StyleSheet.hairlineWidth,
  },
  diffText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  statText: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
  },

  featuredCard: {
    width: 180,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  featuredArt: {
    height: 110,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  artGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  artGradientOverlay: {
    position: "absolute",
    bottom: -40,
    right: -40,
    width: 120,
    height: 120,
    borderRadius: 60,
    opacity: 0.45,
  },
  artInitial: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 56,
    letterSpacing: -2,
  },
  featuredBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
  },
  featuredBadgeText: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 9,
    letterSpacing: 0.6,
  },
  featuredBody: {
    padding: 12,
    gap: 4,
  },
  featuredTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
    letterSpacing: -0.2,
  },
  featuredArtist: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
  },
  featuredMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  featuredMetaText: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
  },
});
