import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Stack, router, useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ChordLyricLine } from "@/components/ChordLyricLine";
import { useSongs } from "@/contexts/SongsContext";
import { useColors } from "@/hooks/useColors";
import {
  parseSong,
  shouldUseFlats,
  transposeKey,
} from "@/lib/chords";

export default function SongScreen() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getSong, deleteSong } = useSongs();
  const song = id ? getSong(id) : undefined;
  const [semitones, setSemitones] = useState(0);

  const isWeb = Platform.OS === "web";
  const topPad = (isWeb ? Math.max(insets.top, 67) : insets.top) + 56;
  const bottomPad = (isWeb ? 34 : insets.bottom) + 80;

  const parsed = useMemo(
    () => (song ? parseSong(song.content) : []),
    [song],
  );

  if (!song) {
    return (
      <View style={[styles.center, { backgroundColor: c.background }]}>
        <Stack.Screen options={{ title: "Song" }} />
        <Text style={{ color: c.mutedForeground }}>Song not found</Text>
      </View>
    );
  }

  const useFlats =
    shouldUseFlats(song.key) ||
    (semitones < 0 && !shouldUseFlats(transposeKey(song.key, semitones)));
  const displayKey = song.key ? transposeKey(song.key, semitones) : "";

  const haptic = () => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
  };

  const handleDelete = () => {
    const performDelete = async () => {
      await deleteSong(song.id);
      router.back();
    };
    if (Platform.OS === "web") {
      performDelete();
    } else {
      Alert.alert("Delete song", `Remove "${song.title}" from your songbook?`, [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: performDelete,
        },
      ]);
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: c.background }]}>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: c.background },
          headerTitle: "",
          headerTintColor: c.foreground,
          headerRight: () => (
            <View style={styles.headerActions}>
              <Pressable
                onPress={() => router.push(`/edit/${song.id}`)}
                hitSlop={8}
                style={styles.headerBtn}
              >
                <Feather name="edit-2" size={18} color={c.foreground} />
              </Pressable>
              <Pressable
                onPress={handleDelete}
                hitSlop={8}
                style={styles.headerBtn}
              >
                <Feather name="trash-2" size={18} color={c.destructive} />
              </Pressable>
            </View>
          ),
        }}
      />

      <ScrollView
        contentContainerStyle={{
          paddingTop: topPad,
          paddingBottom: bottomPad,
          paddingHorizontal: 22,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={[styles.title, { color: c.foreground }]}
          numberOfLines={3}
        >
          {song.title}
        </Text>
        {song.artist ? (
          <Text style={[styles.artist, { color: c.mutedForeground }]}>
            {song.artist}
          </Text>
        ) : null}

        <View style={styles.body}>
          {parsed.map((line, idx) => (
            <ChordLyricLine
              key={idx}
              line={line}
              semitones={semitones}
              useFlats={useFlats}
            />
          ))}
        </View>
      </ScrollView>

      <View
        style={[
          styles.controls,
          {
            backgroundColor: c.card,
            borderColor: c.border,
            borderRadius: c.radius + 4,
            bottom: (isWeb ? 34 : insets.bottom) + 14,
          },
        ]}
      >
        <Pressable
          onPress={() => {
            haptic();
            setSemitones((s) => s - 1);
          }}
          style={({ pressed }) => [styles.stepBtn, { opacity: pressed ? 0.6 : 1 }]}
          hitSlop={6}
        >
          <Feather name="minus" size={18} color={c.foreground} />
        </Pressable>

        <Pressable
          onPress={() => {
            haptic();
            setSemitones(0);
          }}
          style={styles.keyBlock}
        >
          <Text style={[styles.keyLabel, { color: c.mutedForeground }]}>
            KEY
          </Text>
          <Text style={[styles.keyValue, { color: c.primary }]}>
            {displayKey || "—"}
          </Text>
          {semitones !== 0 ? (
            <Text style={[styles.keyOffset, { color: c.mutedForeground }]}>
              {semitones > 0 ? `+${semitones}` : semitones}
            </Text>
          ) : (
            <Text style={[styles.keyOffset, { color: c.mutedForeground }]}>
              original
            </Text>
          )}
        </Pressable>

        <Pressable
          onPress={() => {
            haptic();
            setSemitones((s) => s + 1);
          }}
          style={({ pressed }) => [styles.stepBtn, { opacity: pressed ? 0.6 : 1 }]}
          hitSlop={6}
        >
          <Feather name="plus" size={18} color={c.foreground} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  headerActions: {
    flexDirection: "row",
    gap: 18,
    alignItems: "center",
    paddingRight: 4,
  },
  headerBtn: {
    padding: 4,
  },
  title: {
    fontSize: 30,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.6,
    lineHeight: 36,
  },
  artist: {
    marginTop: 6,
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
  body: {
    marginTop: 28,
  },
  controls: {
    position: "absolute",
    left: 22,
    right: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderWidth: StyleSheet.hairlineWidth,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    elevation: 4,
  },
  stepBtn: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  keyBlock: {
    alignItems: "center",
    flex: 1,
  },
  keyLabel: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.6,
  },
  keyValue: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.4,
    marginTop: 1,
  },
  keyOffset: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.4,
    marginTop: 1,
  },
});
