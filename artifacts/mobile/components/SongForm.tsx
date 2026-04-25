import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { useColors } from "@/hooks/useColors";

export type SongFormValues = {
  title: string;
  artist: string;
  key: string;
  content: string;
};

type Props = {
  initial: SongFormValues;
  submitLabel: string;
  onSubmit: (values: SongFormValues) => void | Promise<void>;
  onCancel: () => void;
};

export function SongForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState(initial.title);
  const [artist, setArtist] = useState(initial.artist);
  const [key, setKey] = useState(initial.key);
  const [content, setContent] = useState(initial.content);
  const [submitting, setSubmitting] = useState(false);

  const isWeb = Platform.OS === "web";
  const bottomPad = (isWeb ? 34 : insets.bottom) + 24;

  const canSubmit = title.trim().length > 0 && !submitting;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    try {
      await onSubmit({ title, artist, key, content });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: c.background }]}>
      <KeyboardAwareScrollViewCompat
        contentContainerStyle={{
          padding: 20,
          paddingBottom: bottomPad + 80,
        }}
        bottomOffset={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Field
          label="Title"
          value={title}
          onChangeText={setTitle}
          placeholder="Song title"
          autoCapitalize="words"
        />
        <Field
          label="Artist"
          value={artist}
          onChangeText={setArtist}
          placeholder="Artist name"
          autoCapitalize="words"
        />
        <Field
          label="Key"
          value={key}
          onChangeText={setKey}
          placeholder="e.g. G, Am, C#"
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={6}
        />

        <View style={styles.fieldGroup}>
          <View style={styles.labelRow}>
            <Text style={[styles.label, { color: c.mutedForeground }]}>
              Lyrics & Chords
            </Text>
            <Text style={[styles.hint, { color: c.mutedForeground }]}>
              [C]chord  ·  # section
            </Text>
          </View>
          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder={`# Verse 1\n[C]Type your [G]lyrics like [Am]this`}
            placeholderTextColor={c.mutedForeground}
            multiline
            textAlignVertical="top"
            style={[
              styles.contentInput,
              {
                color: c.foreground,
                backgroundColor: c.card,
                borderColor: c.border,
                borderRadius: c.radius,
              },
            ]}
            autoCapitalize="sentences"
          />
          <View
            style={[
              styles.tipBox,
              {
                backgroundColor: c.secondary,
                borderRadius: c.radius - 4,
              },
            ]}
          >
            <Feather name="info" size={14} color={c.primary} />
            <Text style={[styles.tipText, { color: c.foreground }]}>
              Place chords inline in brackets — they appear above the next
              syllable. Use{" "}
              <Text style={{ fontFamily: "Inter_600SemiBold" }}>#</Text> to
              start a section like Verse or Chorus.
            </Text>
          </View>
        </View>
      </KeyboardAwareScrollViewCompat>

      <View
        style={[
          styles.actionBar,
          {
            backgroundColor: c.background,
            borderTopColor: c.border,
            paddingBottom: bottomPad,
          },
        ]}
      >
        <Pressable
          onPress={onCancel}
          style={({ pressed }) => [
            styles.btn,
            styles.btnGhost,
            {
              borderColor: c.border,
              borderRadius: c.radius,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Text style={[styles.btnText, { color: c.foreground }]}>Cancel</Text>
        </Pressable>
        <Pressable
          onPress={handleSubmit}
          disabled={!canSubmit}
          style={({ pressed }) => [
            styles.btn,
            {
              backgroundColor: canSubmit ? c.primary : c.muted,
              borderRadius: c.radius,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Text
            style={[
              styles.btnText,
              {
                color: canSubmit ? c.primaryForeground : c.mutedForeground,
              },
            ]}
          >
            {submitting ? "Saving…" : submitLabel}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

type FieldProps = React.ComponentProps<typeof TextInput> & {
  label: string;
};

function Field({ label, style, ...rest }: FieldProps) {
  const c = useColors();
  return (
    <View style={styles.fieldGroup}>
      <Text style={[styles.label, { color: c.mutedForeground }]}>{label}</Text>
      <TextInput
        {...rest}
        placeholderTextColor={c.mutedForeground}
        style={[
          styles.input,
          {
            color: c.foreground,
            backgroundColor: c.card,
            borderColor: c.border,
            borderRadius: c.radius,
          },
          style,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  fieldGroup: {
    marginBottom: 18,
    gap: 8,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1.4,
    textTransform: "uppercase",
  },
  hint: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    fontFamily: "Inter_500Medium",
    borderWidth: StyleSheet.hairlineWidth,
  },
  contentInput: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    minHeight: 280,
    fontSize: 15,
    lineHeight: 22,
    fontFamily: Platform.select({
      ios: "Menlo",
      android: "monospace",
      default: "monospace",
    }),
    borderWidth: StyleSheet.hairlineWidth,
  },
  tipBox: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
    padding: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    fontFamily: "Inter_400Regular",
  },
  actionBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  btnGhost: {
    borderWidth: StyleSheet.hairlineWidth,
    backgroundColor: "transparent",
  },
  btnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.2,
  },
});
