import { useTheme } from "expo-router";
import { Code2, Star, Trophy, Zap } from "lucide-react-native";
import { ReactNode, useEffect } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

export function AuthLandingBackground({ children }: { children: ReactNode }) {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);
  const floatY = useSharedValue(0);

  useEffect(() => {
    floatY.value = withRepeat(
      withSequence(
        withTiming(-12, { duration: 1500 }),
        withTiming(8, { duration: 1500 }),
      ),
      -1,
      true,
    );
  }, [floatY]);

  const floatAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  const floatingItems = [
    { Icon: Code2, color: colors.danger || colors.notification, top: 82, left: 22, size: 38 },
    { Icon: Trophy, color: colors.success || colors.primary, top: 560, left: width - 72, size: 44 },
    { Icon: Zap, color: colors.accent || colors.primary, top: 280, left: width - 58, size: 24 },
    { Icon: Star, color: colors.primary, top: 118, left: width - 54, size: 18 },
  ];

  return (
    <View style={styles.screen}>
      <View style={styles.gridLayer}>
        {Array.from({ length: 12 }).map((_, index) => (
          <View
            key={`v-${index}`}
            style={[styles.gridLineVertical, { left: index * 34 }]}
          />
        ))}
        {Array.from({ length: 26 }).map((_, index) => (
          <View
            key={`h-${index}`}
            style={[styles.gridLineHorizontal, { top: index * 34 }]}
          />
        ))}
      </View>

      <View style={styles.primaryGlow} />
      <View style={styles.secondaryGlow} />

      {floatingItems.map(({ Icon, color, top, left, size }, index) => (
        <Animated.View
          key={`${String(color)}-${index}`}
          style={[styles.floatingIcon, { top, left }, floatAnimatedStyle]}
        >
          <Icon color={String(color)} size={size} strokeWidth={2.3} />
        </Animated.View>
      ))}

      {children}
    </View>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
      overflow: "hidden",
    },
    gridLayer: {
      ...StyleSheet.absoluteFill,
      opacity: 0.32,
    },
    gridLineVertical: {
      position: "absolute",
      top: 0,
      bottom: 0,
      width: 1,
      backgroundColor: String(colors.grid || colors.border),
      opacity: 0.55,
    },
    gridLineHorizontal: {
      position: "absolute",
      left: 0,
      right: 0,
      height: 1,
      backgroundColor: String(colors.grid || colors.border),
      opacity: 0.55,
    },
    primaryGlow: {
      position: "absolute",
      top: -140,
      right: -160,
      width: 340,
      height: 340,
      borderRadius: 170,
      backgroundColor: String(colors.glow || colors.primary) + "26",
    },
    secondaryGlow: {
      position: "absolute",
      bottom: -170,
      left: -170,
      width: 360,
      height: 360,
      borderRadius: 180,
      backgroundColor: String(colors.success || colors.notification) + "1F",
    },
    floatingIcon: {
      position: "absolute",
      opacity: 0.45,
    },
  });
