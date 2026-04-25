import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

type Props = {
  id: string;
  title: string;
  artist: string;
  songKey: string;
};

export function SongCard({ id, title, artist, songKey }: Props) {
  const c = useColors();

  return (
    <Link href={`/song/${id}`} asChild>
      <Pressable
        style={({ pressed }) => [
          styles.row,
          {
            backgroundColor: c.card,
            borderColor: c.border,
            borderRadius: c.radius,
            opacity: pressed ? 0.85 : 1,
          },
        ]}
      >
        <View style={styles.iconCell}>
          <View
            style={[
              styles.iconWrap,
              { backgroundColor: c.secondary, borderRadius: c.radius - 4 },
            ]}
          >
            <Feather name="music" size={18} color={c.primary} />
          </View>
        </View>

        <View style={styles.text}>
          <Text
            style={[styles.title, { color: c.foreground }]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {artist ? (
            <Text
              style={[styles.artist, { color: c.mutedForeground }]}
              numberOfLines={1}
            >
              {artist}
            </Text>
          ) : null}
        </View>

        {songKey ? (
          <View
            style={[
              styles.keyBadge,
              {
                borderColor: c.border,
                backgroundColor: c.background,
                borderRadius: c.radius - 6,
              },
            ]}
          >
            <Text style={[styles.keyText, { color: c.primary }]}>
              {songKey}
            </Text>
          </View>
        ) : null}
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  iconCell: {
    justifyContent: "center",
    alignItems: "center",
  },
  iconWrap: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: -0.2,
  },
  artist: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  keyBadge: {
    minWidth: 44,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
    justifyContent: "center",
  },
  keyText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.4,
  },
});
