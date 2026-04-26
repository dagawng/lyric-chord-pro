import React, { useEffect, useState } from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";

import { ChordDiagram } from "@/components/ChordDiagram";

type Props = {
  chord: string;
  children: React.ReactNode;
  /** Where to anchor the popover relative to the trigger */
  anchor?: "bottom" | "top";
  /** Diagram width */
  diagramWidth?: number;
};

const isWeb = Platform.OS === "web";

export function ChordTooltip({
  chord,
  children,
  anchor = "bottom",
  diagramWidth = 132,
}: Props) {
  const [open, setOpen] = useState(false);

  // Auto-dismiss on native after a few seconds so users aren't stuck with a
  // sticky popover.
  useEffect(() => {
    if (open && !isWeb) {
      const t = setTimeout(() => setOpen(false), 4000);
      return () => clearTimeout(t);
    }
  }, [open]);

  const trigger = isWeb
    ? {
        onHoverIn: () => setOpen(true),
        onHoverOut: () => setOpen(false),
        onPress: () => setOpen((v) => !v),
      }
    : { onPress: () => setOpen((v) => !v) };

  return (
    <View style={styles.wrap}>
      <Pressable {...trigger} hitSlop={4}>
        {children}
      </Pressable>
      {open ? (
        <View
          style={[
            styles.popover,
            anchor === "bottom" ? styles.below : styles.above,
            { width: diagramWidth, pointerEvents: "none" },
          ]}
        >
          <ChordDiagram chord={chord} width={diagramWidth} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "relative",
  },
  popover: {
    position: "absolute",
    left: "50%",
    transform: [{ translateX: -66 }],
    zIndex: 1000,
    ...(Platform.OS === "web"
      ? ({
          boxShadow:
            "0 12px 32px -12px rgba(15,17,21,0.35), 0 4px 10px -4px rgba(15,17,21,0.18)",
        } as object)
      : {
          shadowColor: "#000",
          shadowOpacity: 0.18,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 8 },
          elevation: 8,
        }),
  },
  below: {
    top: "100%",
    marginTop: 8,
  },
  above: {
    bottom: "100%",
    marginBottom: 8,
  },
});
