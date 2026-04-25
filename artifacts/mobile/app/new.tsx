import { router } from "expo-router";
import React from "react";

import { SongForm } from "@/components/SongForm";
import { useSongs } from "@/contexts/SongsContext";

export default function NewSongScreen() {
  const { createSong } = useSongs();

  return (
    <SongForm
      initial={{
        title: "",
        artist: "",
        key: "",
        content: "",
      }}
      submitLabel="Add Song"
      onSubmit={async (values) => {
        const song = await createSong(values);
        router.back();
        setTimeout(() => router.push(`/song/${song.id}`), 50);
      }}
      onCancel={() => router.back()}
    />
  );
}
