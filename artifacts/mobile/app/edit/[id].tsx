import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { SongForm } from "@/components/SongForm";
import { useSongs } from "@/contexts/SongsContext";
import { useColors } from "@/hooks/useColors";

export default function EditSongScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getSong, updateSong } = useSongs();
  const c = useColors();
  const song = id ? getSong(id) : undefined;

  if (!song) {
    return (
      <View style={[styles.center, { backgroundColor: c.background }]}>
        <Text style={{ color: c.mutedForeground }}>Song not found</Text>
      </View>
    );
  }

  return (
    <SongForm
      initial={{
        title: song.title,
        artist: song.artist,
        key: song.key,
        content: song.content,
      }}
      submitLabel="Save Changes"
      onSubmit={async (values) => {
        await updateSong(song.id, values);
        router.back();
      }}
      onCancel={() => router.back()}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
