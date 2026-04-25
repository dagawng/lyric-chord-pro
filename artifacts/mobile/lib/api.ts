import {
  getGetSongQueryKey,
  getListSongsQueryKey,
  setBaseUrl,
  useGetSong,
  useListSongs,
  type Difficulty as ApiDifficulty,
  type Song as ApiSong,
  type SongSummary as ApiSongSummary,
} from "@workspace/api-client-react";

export type Difficulty = ApiDifficulty;
export type SongSummary = ApiSongSummary;
export type Song = ApiSong;

export function configureApiBaseUrl() {
  const domain = process.env.EXPO_PUBLIC_DOMAIN;
  if (domain) {
    setBaseUrl(`https://${domain}`);
  }
}

export function useSongs() {
  return useListSongs({
    query: {
      queryKey: getListSongsQueryKey(),
      staleTime: 5 * 60 * 1000,
    },
  });
}

export function useSong(id: string | undefined) {
  return useGetSong(id ?? "", {
    query: {
      queryKey: getGetSongQueryKey(id ?? ""),
      enabled: !!id,
      staleTime: 10 * 60 * 1000,
    },
  });
}

export function formatPlays(plays: number): string {
  if (plays >= 1_000_000) return `${(plays / 1_000_000).toFixed(1)}M`;
  if (plays >= 1_000) return `${(plays / 1_000).toFixed(0)}K`;
  return String(plays);
}
