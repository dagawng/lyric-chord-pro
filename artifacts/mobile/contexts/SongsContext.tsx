import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { SEED_SONGS } from "@/lib/seed";

export type Song = {
  id: string;
  title: string;
  artist: string;
  key: string;
  content: string;
  createdAt: number;
  updatedAt: number;
};

export type SongInput = {
  title: string;
  artist: string;
  key: string;
  content: string;
};

type SongsContextValue = {
  songs: Song[];
  loading: boolean;
  getSong: (id: string) => Song | undefined;
  createSong: (input: SongInput) => Promise<Song>;
  updateSong: (id: string, input: SongInput) => Promise<Song | null>;
  deleteSong: (id: string) => Promise<void>;
};

const STORAGE_KEY = "@chordsheet/songs/v1";
const SEEDED_FLAG = "@chordsheet/seeded/v1";

const SongsContext = createContext<SongsContextValue | null>(null);

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

function sortSongs(list: Song[]): Song[] {
  return [...list].sort((a, b) => b.updatedAt - a.updatedAt);
}

export function SongsProvider({ children }: { children: React.ReactNode }) {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [storedSongs, seeded] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(SEEDED_FLAG),
        ]);

        if (cancelled) return;

        if (storedSongs) {
          const parsed = JSON.parse(storedSongs) as Song[];
          setSongs(sortSongs(parsed));
        } else if (!seeded) {
          const now = Date.now();
          const seededSongs: Song[] = SEED_SONGS.map((s, i) => ({
            ...s,
            createdAt: now - i * 1000,
            updatedAt: now - i * 1000,
          }));
          setSongs(sortSongs(seededSongs));
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(seededSongs));
          await AsyncStorage.setItem(SEEDED_FLAG, "1");
        }
      } catch (err) {
        console.warn("Failed to load songs", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback(async (next: Song[]) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const getSong = useCallback(
    (id: string) => songs.find((s) => s.id === id),
    [songs],
  );

  const createSong = useCallback(
    async (input: SongInput): Promise<Song> => {
      const now = Date.now();
      const song: Song = {
        id: generateId(),
        title: input.title.trim() || "Untitled",
        artist: input.artist.trim(),
        key: input.key.trim(),
        content: input.content,
        createdAt: now,
        updatedAt: now,
      };
      const next = sortSongs([song, ...songs]);
      setSongs(next);
      await persist(next);
      return song;
    },
    [songs, persist],
  );

  const updateSong = useCallback(
    async (id: string, input: SongInput): Promise<Song | null> => {
      const existing = songs.find((s) => s.id === id);
      if (!existing) return null;
      const updated: Song = {
        ...existing,
        title: input.title.trim() || "Untitled",
        artist: input.artist.trim(),
        key: input.key.trim(),
        content: input.content,
        updatedAt: Date.now(),
      };
      const next = sortSongs(songs.map((s) => (s.id === id ? updated : s)));
      setSongs(next);
      await persist(next);
      return updated;
    },
    [songs, persist],
  );

  const deleteSong = useCallback(
    async (id: string) => {
      const next = songs.filter((s) => s.id !== id);
      setSongs(next);
      await persist(next);
    },
    [songs, persist],
  );

  const value = useMemo<SongsContextValue>(
    () => ({ songs, loading, getSong, createSong, updateSong, deleteSong }),
    [songs, loading, getSong, createSong, updateSong, deleteSong],
  );

  return (
    <SongsContext.Provider value={value}>{children}</SongsContext.Provider>
  );
}

export function useSongs(): SongsContextValue {
  const ctx = useContext(SongsContext);
  if (!ctx) {
    throw new Error("useSongs must be used within a SongsProvider");
  }
  return ctx;
}
