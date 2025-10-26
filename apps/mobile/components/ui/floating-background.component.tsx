import { Code2, Rocket, Sparkles, Trophy } from "lucide-react-native";
import React from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "@/constants/theme";
import { ColorHelper } from "@/helpers/color.helper";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";

interface FloatingBackgroundProps {
  children: React.ReactNode;
  statusBarColor?: "light" | "dark";
  statusBarBgColor?: string;
}

export function FloatingBackgroundComponent({
  children,
  statusBarBgColor = theme.background,
  statusBarColor = "dark",
}: FloatingBackgroundProps) {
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
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar style={statusBarColor} backgroundColor={statusBarBgColor} />
      <Animated.View
        style={[styles.iconFloat, { top: 80, left: 20 }, floatIcon1]}
      >
        <Code2 size={60} color={ColorHelper.hexToRgb(theme.secondary, 0.3)} />
      </Animated.View>
      <Animated.View
        style={[styles.iconFloat, { bottom: 120, right: 30 }, floatIcon2]}
      >
        <Trophy size={50} color={ColorHelper.hexToRgb(theme.primary, 0.8)} />
      </Animated.View>
      {/*<Animated.View style={[styles.iconFloat, { top: 160, right: 80 }]}>
        <Sparkles size={40} color={ColorHelper.hexToRgb(theme.primary, 0.4)} />
      </Animated.View>*/}
      {/*<Animated.View style={[styles.iconFloat, { bottom: 200, left: 50 }]}>
        <Rocket size={50} color={ColorHelper.hexToRgb(theme.primary, 0.5)} />
      </Animated.View>*/}

      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  iconFloat: { position: "absolute" },
});
