import React from "react";
import { StyleSheet, View } from "react-native";

import { theme } from "@/constants/theme";

export function ProgressComponent({
  value,
  max = 100,
}: {
  value: number;
  max?: number;
}) {
  const progress = Math.min(value / max, 1);

  return (
    <View style={styles.container}>
      <View style={[styles.bar, { width: `${progress * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 10,
    backgroundColor: "rgba(0,0,0,0.13)",
    borderRadius: 5,
    overflow: "hidden",
  },
  bar: {
    height: "100%",
    backgroundColor: theme.primary,
  },
});
