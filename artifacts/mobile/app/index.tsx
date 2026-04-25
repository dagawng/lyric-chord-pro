import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Link, Stack } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EmptyState } from "@/components/EmptyState";
import { SongCard } from "@/components/SongCard";
import { useSongs } from "@/contexts/SongsContext";
import { useColors } from "@/hooks/useColors";

export default function LibraryScreen() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { songs, loading } = useSongs();
  const [query, setQuery] = useState("");

  const isWeb = Platform.OS === "web";
  const topPad = (isWeb ? Math.max(insets.top, 67) : insets.top) + 8;
  const bottomPad = (isWeb ? 34 : insets.bottom) + 24;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return songs;
    return songs.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        s.key.toLowerCase().includes(q),
    );
  }, [songs, query]);

  return (
    <View style={[styles.root, { backgroundColor: c.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.header, { paddingTop: topPad }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.brand, { color: c.mutedForeground }]}>
              CHORD SHEET
            </Text>
            <Text style={[styles.title, { color: c.foreground }]}>
              Songbook
            </Text>
          </View>

          <Link href="/new" asChild>
            <Pressable
              onPress={() => {
                if (Platform.OS !== "web") {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }
              }}
              style={({ pressed }) => [
                styles.addBtn,
                {
                  backgroundColor: c.primary,
                  borderRadius: 999,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
              hitSlop={8}
            >
              <Feather name="plus" size={22} color={c.primaryForeground} />
            </Pressable>
          </Link>
        </View>

        <View
          style={[
            styles.searchWrap,
            {
              backgroundColor: c.card,
              borderColor: c.border,
              borderRadius: c.radius,
            },
          ]}
        >
          <Feather name="search" size={16} color={c.mutedForeground} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search songs, artists, keys"
            placeholderTextColor={c.mutedForeground}
            style={[styles.searchInput, { color: c.foreground }]}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery("")} hitSlop={10}>
              <Feather name="x" size={16} color={c.mutedForeground} />
            </Pressable>
          ) : null}
        </View>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={c.primary} />
        </View>
      ) : filtered.length === 0 ? (
        <View style={styles.center}>
          <EmptyState
            icon={query ? "search" : "music"}
            title={query ? "No matches" : "Your songbook is empty"}
            description={
              query
                ? "Try a different title, artist, or key."
                : "Add a song to start building your collection."
            }
          />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: bottomPad },
          ]}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          renderItem={({ item }) => (
            <SongCard
              id={item.id}
              title={item.title}
              artist={item.artist}
              songKey={item.key}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  brand: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2.4,
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.8,
  },
  addBtn: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    padding: 0,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
