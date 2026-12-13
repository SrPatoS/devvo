import React from "react";
import { Code2, Trophy } from "lucide-react-native";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "expo-router";

import { ColorHelper } from "@/helpers/color.helper";

interface FloatingBackgroundProps {
  children: React.ReactNode;
}

export function FloatingBackgroundComponent({
  children,
}: FloatingBackgroundProps) {
  const { colors } = useTheme();
  const floatY1 = useSharedValue(0);
  const floatY2 = useSharedValue(0);
  const rotate1 = useSharedValue(0);
  const rotate2 = useSharedValue(0);

  React.useEffect(() => {
    floatY1.value = withRepeat(
      withSequence(
        withTiming(-20, { duration: 2000 }),
        withTiming(0, { duration: 2000 }),
      ),
      -1,
      true,
    );
    floatY2.value = withRepeat(
      withSequence(
        withTiming(20, { duration: 2500 }),
        withTiming(0, { duration: 2500 }),
      ),
      -1,
      true,
    );
    rotate1.value = withRepeat(
      withSequence(
        withTiming(10, { duration: 2000 }),
        withTiming(0, { duration: 2000 }),
      ),
      -1,
      true,
    );
    rotate2.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 2500 }),
        withTiming(0, { duration: 2500 }),
      ),
      -1,
      true,
    );
  }, []);

  const floatIcon1 = useAnimatedStyle(() => ({
    transform: [
      { translateY: floatY1.value },
      { rotate: `${rotate1.value}deg` },
    ],
  }));

  const floatIcon2 = useAnimatedStyle(() => ({
    transform: [
      { translateY: floatY2.value },
      { rotate: `${rotate2.value}deg` },
    ],
  }));

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Animated.View
        style={[styles.iconFloat, { top: 80, left: 20 }, floatIcon1]}
      >
        <Code2 size={60} color={ColorHelper.hexToRgb(String(colors.notification), 0.3)} />
      </Animated.View>
      <Animated.View
        style={[styles.iconFloat, { bottom: 120, right: 30 }, floatIcon2]}
      >
        <Trophy size={50} color={ColorHelper.hexToRgb(String(colors.primary), 0.8)} />
      </Animated.View>

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  iconFloat: { position: "absolute" },
});
