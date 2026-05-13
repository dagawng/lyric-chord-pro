import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SongCard } from "@/components/SongCard";
import { useColors } from "@/hooks/useColors";
import { useSongs, type SongSummary } from "@/lib/api";

const TABS = ["Trending", "Top 100", "Library"] as const;
type Tab = (typeof TABS)[number];

const isWeb = Platform.OS === "web";

export default function LibraryScreen() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const songsQuery = useSongs();

  const [tab, setTab] = useState<Tab>("Trending");
  const [genre, setGenre] = useState<string>("All");
  const [search, setSearch] = useState("");

  const data = songsQuery.data;
  const songs = data?.songs ?? [];
  const genres = useMemo(() => ["All", ...(data?.genres ?? [])], [data]);

  const trending = useMemo(
    () => songs.filter((s) => s.trending).slice(0, 8),
    [songs],
  );
  const featured = useMemo(
    () => songs.filter((s) => s.featured).slice(0, 8),
    [songs],
  );

  const filtered = useMemo<SongSummary[]>(() => {
    let list = songs;
    if (genre !== "All") {
      list = list.filter((s) => s.genre === genre);
    }
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q) ||
          s.genre.toLowerCase().includes(q),
      );
    }
    if (tab === "Top 100") {
      list = [...list].sort((a, b) => b.plays - a.plays);
    } else if (tab === "Trending") {
      list = [...list].sort((a, b) => {
        const aT = a.trending ? 1 : 0;
        const bT = b.trending ? 1 : 0;
        if (aT !== bT) return bT - aT;
        return b.rating - a.rating;
      });
    } else {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [songs, genre, search, tab]);

  const topPad =
    (isWeb ? Math.max(insets.top, 67) : insets.top) + 12;
  const bottomPad = (isWeb ? 34 : insets.bottom) + 24;

  if (songsQuery.isLoading) {
    return (
      <View
        style={[
          styles.center,
          { backgroundColor: c.background, paddingTop: topPad },
        ]}
      >
        <ActivityIndicator color={c.primary} />
        <Text
          style={[styles.loadingText, { color: c.mutedForeground }]}
        >
          Loading catalog…
        </Text>
      </View>
    );
  }

  if (songsQuery.isError) {
    return (
      <View
        style={[
          styles.center,
          { backgroundColor: c.background, paddingTop: topPad },
        ]}
      >
        <Ionicons name="cloud-offline" size={32} color={c.mutedForeground} />
        <Text style={[styles.errorTitle, { color: c.foreground }]}>
          Couldn't reach the catalog
        </Text>
        <Text
          style={[styles.errorSub, { color: c.mutedForeground }]}
        >
          Check your connection and try again.
        </Text>
        <Pressable
          onPress={() => songsQuery.refetch()}
          style={[styles.retryBtn, { backgroundColor: c.primary }]}
        >
          <Text
            style={[styles.retryText, { color: c.primaryForeground }]}
          >
            Retry
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <StatusBar
        barStyle={c.background === "#0B0D11" ? "light-content" : "dark-content"}
      />
      <FlatList
        data={tab === "Library" || search || genre !== "All" ? filtered : []}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={{ paddingHorizontal: 20, marginBottom: 8 }}>
            <SongCard
              song={item}
              variant="list"
              rank={index + 1}
            />
          </View>
        )}
        ListHeaderComponent={
          <Header
            topPad={topPad}
            tab={tab}
            setTab={setTab}
            genre={genre}
            setGenre={setGenre}
            genres={genres}
            search={search}
            setSearch={setSearch}
            featured={featured}
            trending={trending}
            songs={filtered}
          />
        }
        ListFooterComponent={<View style={{ height: bottomPad }} />}
        contentContainerStyle={{ paddingTop: 0 }}
        refreshControl={
          <RefreshControl
            refreshing={songsQuery.isRefetching}
            onRefresh={() => songsQuery.refetch()}
            tintColor={c.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function Header(props: {
  topPad: number;
  tab: Tab;
  setTab: (t: Tab) => void;
  genre: string;
  setGenre: (g: string) => void;
  genres: string[];
  search: string;
  setSearch: (s: string) => void;
  featured: SongSummary[];
  trending: SongSummary[];
  songs: SongSummary[];
}) {
  const c = useColors();
  const {
    topPad,
    tab,
    setTab,
    genre,
    setGenre,
    genres,
    search,
    setSearch,
    featured,
    trending,
    songs,
  } = props;

  const showHero = tab !== "Library" && !search && genre === "All";

  return (
    <View style={{ paddingTop: topPad }}>
      {/* Brand bar */}
      <View style={styles.brandBar}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View
            style={[
              styles.logoMark,
              { backgroundColor: c.primary },
            ]}
          >
            <Text style={[styles.logoText, { color: c.primaryForeground }]}>
              C
            </Text>
          </View>
          <View>
            <Text style={[styles.brandTitle, { color: c.foreground }]}>
              CHORD GYI
            </Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Pressable
            onPress={() => router.push("/tuner")}
            style={[
              styles.iconBtn,
              { backgroundColor: c.card, borderColor: c.border },
            ]}
            hitSlop={6}
          >
            <Ionicons name="musical-note-outline" size={20} color={c.foreground} />
          </Pressable>
          <View
            style={[
              styles.iconBtn,
              { backgroundColor: c.card, borderColor: c.border },
            ]}
          >
            <Ionicons name="person-circle-outline" size={20} color={c.foreground} />
          </View>
        </View>
      </View>

      {/* Search */}
      <View style={{ paddingHorizontal: 20, marginTop: 14 }}>
        <View
          style={[
            styles.searchWrap,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
        >
          <Ionicons name="search" size={16} color={c.mutedForeground} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search songs, artists, genres…"
            placeholderTextColor={c.mutedForeground}
            style={[styles.searchInput, { color: c.foreground }]}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
          {search.length > 0 ? (
            <Pressable onPress={() => setSearch("")} hitSlop={8}>
              <Ionicons
                name="close-circle"
                size={16}
                color={c.mutedForeground}
              />
            </Pressable>
          ) : null}
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsRow}>
        {TABS.map((t) => {
          const active = t === tab;
          return (
            <Pressable
              key={t}
              onPress={() => setTab(t)}
              style={styles.tabBtn}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color: active ? c.foreground : c.mutedForeground,
                  },
                ]}
              >
                {t}
              </Text>
              <View
                style={[
                  styles.tabUnderline,
                  {
                    backgroundColor: active ? c.primary : "transparent",
                  },
                ]}
              />
            </Pressable>
          );
        })}
      </View>

      {/* Genre chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
        style={{ marginTop: 6, marginBottom: 4 }}
      >
        {genres.map((g) => {
          const active = g === genre;
          return (
            <Pressable
              key={g}
              onPress={() => setGenre(g)}
              style={[
                styles.chip,
                {
                  backgroundColor: active ? c.chipActiveBg : c.chipBg,
                  borderColor: active ? c.chipActiveBg : c.chipBorder,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color: active ? c.chipActiveFg : c.foreground,
                  },
                ]}
              >
                {g}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Hero scrollers */}
      {showHero ? (
        <>
          {tab === "Trending" && trending.length > 0 ? (
            <Section title="Trending now" icon="flame">
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  paddingHorizontal: 20,
                  gap: 12,
                }}
              >
                {trending.map((s) => (
                  <SongCard key={s.id} song={s} variant="featured" />
                ))}
              </ScrollView>
            </Section>
          ) : null}

          {featured.length > 0 ? (
            <Section title="Featured artists" icon="ribbon">
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  paddingHorizontal: 20,
                  gap: 12,
                }}
              >
                {featured.map((s) => (
                  <SongCard key={s.id} song={s} variant="featured" />
                ))}
              </ScrollView>
            </Section>
          ) : null}

          <SectionHeader
            title={tab === "Top 100" ? "Top 100" : "All songs"}
            subtitle={`${songs.length} songs`}
          />
          <View style={{ paddingHorizontal: 20 }}>
            {songs.slice(0, 100).map((item, index) => (
              <View
                key={item.id}
                style={{ alignSelf: "stretch", marginBottom: 10 }}
              >
                <SongCard
                  song={item}
                  variant="list"
                  rank={index + 1}
                />
              </View>
            ))}
          </View>
        </>
      ) : (
        <SectionHeader
          title={
            search
              ? `Results for "${search}"`
              : genre !== "All"
                ? genre
                : tab
          }
          subtitle={`${songs.length} song${songs.length === 1 ? "" : "s"}`}
        />
      )}
    </View>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  children: React.ReactNode;
}) {
  const c = useColors();
  return (
    <View style={{ marginTop: 22 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 20,
          marginBottom: 12,
          gap: 8,
        }}
      >
        <Ionicons name={icon} size={16} color={c.primary} />
        <Text style={[styles.sectionTitle, { color: c.foreground }]}>
          {title}
        </Text>
      </View>
      {children}
    </View>
  );
}

function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  const c = useColors();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "baseline",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        marginTop: 26,
        marginBottom: 12,
      }}
    >
      <Text style={[styles.sectionTitle, { color: c.foreground }]}>
        {title}
      </Text>
      {subtitle ? (
        <Text style={[styles.sectionSub, { color: c.mutedForeground }]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  loadingText: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
  },
  errorTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 16,
    marginTop: 4,
  },
  errorSub: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    textAlign: "center",
  },
  retryBtn: {
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryText: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
  },

  brandBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  logoMark: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 18,
  },
  brandTitle: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 17,
    letterSpacing: 1.5,
  },
  brandSub: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    marginTop: 1,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
  },

  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === "ios" ? 10 : 6,
    borderRadius: 12,
    gap: 8,
    borderWidth: StyleSheet.hairlineWidth,
  },
  searchInput: {
    flex: 1,
    fontFamily: "Inter_500Medium",
    fontSize: 14,
    paddingVertical: 4,
  },

  tabsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginTop: 18,
    gap: 22,
  },
  tabBtn: {
    paddingBottom: 8,
    alignItems: "flex-start",
  },
  tabText: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
    letterSpacing: -0.2,
  },
  tabUnderline: {
    height: 2,
    width: "100%",
    marginTop: 8,
    borderRadius: 1,
  },

  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  chipText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
  },

  sectionTitle: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 17,
    letterSpacing: -0.3,
  },
  sectionSub: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
  },
});
