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

import { LinearGradient } from "expo-linear-gradient";

interface FloatingBackgroundProps {
  children: React.ReactNode;
}

export function FloatingBackgroundComponent({
  children,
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
    <LinearGradient
      colors={["#2b0d5e", "#3b0d6c", "#490e91"]}
      style={styles.container}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <Animated.View
          style={[styles.iconFloat, { top: 80, left: 20 }, floatIcon1]}
        >
          <Code2 size={60} color="rgba(138,43,226,0.5)" />
        </Animated.View>
        <Animated.View
          style={[styles.iconFloat, { bottom: 120, right: 30 }, floatIcon2]}
        >
          <Trophy size={50} color="rgba(186,85,211,0.5)" />
        </Animated.View>
        <Animated.View style={[styles.iconFloat, { top: 160, right: 80 }]}>
          <Sparkles size={40} color="rgba(72,61,139,0.4)" />
        </Animated.View>
        <Animated.View style={[styles.iconFloat, { bottom: 200, left: 50 }]}>
          <Rocket size={50} color="rgba(138,43,226,0.3)" />
        </Animated.View>

        {children}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  iconFloat: {
    position: "absolute",
  },
});
