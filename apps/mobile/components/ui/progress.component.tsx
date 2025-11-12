import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "@react-navigation/native";

export function ProgressComponent({
  value,
  max = 100,
}: {
  value: number;
  max?: number;
}) {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const progress = Math.min(value / max, 1);

  return (
    <View style={styles.container}>
      <View style={[styles.bar, { width: `${progress * 100}%` }]} />
    </View>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      width: "100%",
      height: 10,
      backgroundColor: "rgba(128, 128, 128, 0.2)",
      borderRadius: 5,
      overflow: "hidden",
    },
    bar: {
      height: "100%",
      backgroundColor: colors.primary,
    },
  });