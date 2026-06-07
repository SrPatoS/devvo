import { useTheme } from "expo-router";
import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

export function AppBackground({ children }: { children: ReactNode }) {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.gridLayer}>
        {Array.from({ length: 12 }).map((_, index) => (
          <View
            key={`v-${index}`}
            style={[styles.gridLineVertical, { left: index * 34 }]}
          />
        ))}
        {Array.from({ length: 28 }).map((_, index) => (
          <View
            key={`h-${index}`}
            style={[styles.gridLineHorizontal, { top: index * 34 }]}
          />
        ))}
      </View>
      <View style={styles.primaryGlow} />
      <View style={styles.successGlow} />
      {children}
    </View>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      overflow: "hidden",
    },
    gridLayer: {
      ...StyleSheet.absoluteFill,
      opacity: 0.24,
    },
    gridLineVertical: {
      position: "absolute",
      top: 0,
      bottom: 0,
      width: 1,
      backgroundColor: String(colors.grid || colors.border),
    },
    gridLineHorizontal: {
      position: "absolute",
      left: 0,
      right: 0,
      height: 1,
      backgroundColor: String(colors.grid || colors.border),
    },
    primaryGlow: {
      position: "absolute",
      top: -150,
      right: -170,
      width: 360,
      height: 360,
      borderRadius: 180,
      backgroundColor: String(colors.glow || colors.primary) + "24",
    },
    successGlow: {
      position: "absolute",
      bottom: -190,
      left: -180,
      width: 360,
      height: 360,
      borderRadius: 180,
      backgroundColor: String(colors.success || colors.primary) + "18",
    },
  });
