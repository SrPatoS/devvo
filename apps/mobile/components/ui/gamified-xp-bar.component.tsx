import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  withSequence,
  withDelay,
  useAnimatedProps,
} from "react-native-reanimated";
import { useTheme } from "@react-navigation/native";
import { Sparkles } from "lucide-react-native";

interface GamifiedXPBarProps {
  initialXp: number;
  earnedXp: number;
  nextLevelXp: number;
  label?: string;
}

/**
 * A premium, animated XP bar for showing progress gain.
 */
export function GamifiedXPBar({
  initialXp,
  earnedXp,
  nextLevelXp,
  label = "Progresso do Nível",
}: GamifiedXPBarProps) {
  const { colors } = useTheme();
  const [displayXp, setDisplayXp] = useState(initialXp);
  
  const progress = useSharedValue(initialXp / nextLevelXp);
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0);

  useEffect(() => {
    // Start animation after a short delay
    const timer = setTimeout(() => {
      // 1. Bar Fill Animation
      const targetProgress = Math.min((initialXp + earnedXp) / nextLevelXp, 1);
      
      progress.value = withTiming(targetProgress, {
        duration: 2000,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });

      // 2. Pulse and Glow Animation
      glowOpacity.value = withSequence(
        withTiming(0.8, { duration: 500 }),
        withDelay(1000, withTiming(0, { duration: 500 }))
      );

      scale.value = withSequence(
        withTiming(1.05, { duration: 300 }),
        withTiming(1, { duration: 300 })
      );

      // 3. XP Count-up animation (manual state sync for text)
      let startTimestamp: number | null = null;
      const duration = 2000;
      
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const elapsed = timestamp - startTimestamp;
        const progressFactor = Math.min(elapsed / duration, 1);
        
        setDisplayXp(Math.floor(initialXp + earnedXp * progressFactor));
        
        if (progressFactor < 1) {
          requestAnimationFrame(step);
        }
      };
      
      requestAnimationFrame(step);
    }, 800);

    return () => clearTimeout(timer);
  }, [initialXp, earnedXp, nextLevelXp]);

  const animatedBarStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const animatedContainerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const animatedGlowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <View style={styles.labelContainer}>
          <Sparkles size={14} color={colors.primary} />
          <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
        </View>
        <Text style={[styles.xpText, { color: colors.primary }]}>
          {displayXp} / {nextLevelXp} XP
        </Text>
      </View>

      <Animated.View style={[styles.container, { backgroundColor: colors.border + "40" }, animatedContainerStyle]}>
        <Animated.View 
          style={[
            styles.barFill, 
            { backgroundColor: colors.primary }, 
            animatedBarStyle
          ]} 
        >
          <Animated.View style={[styles.glow, animatedGlowStyle]} />
        </Animated.View>
      </Animated.View>
      
      <View style={styles.footer}>
        <Text style={[styles.earnedXp, { color: colors.primary }]}>
           +{earnedXp} XP
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginVertical: 15,
    paddingHorizontal: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontFamily: "SpaceGroteskBold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    opacity: 0.7,
  },
  xpText: {
    fontSize: 14,
    fontFamily: "SpaceGroteskBold",
  },
  container: {
    height: 16,
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  barFill: {
    height: "100%",
    borderRadius: 8,
    position: "relative",
  },
  glow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255,255,255,0.4)",
  },
  footer: {
    marginTop: 6,
    alignItems: "flex-end",
  },
  earnedXp: {
    fontSize: 14,
    fontFamily: "SpaceGroteskBold",
    fontStyle: "italic",
  },
});
