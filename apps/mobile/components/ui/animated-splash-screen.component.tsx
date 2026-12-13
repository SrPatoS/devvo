import { Code2, Rocket, Trophy, Zap } from "lucide-react-native";
import { useEffect, useMemo } from "react";
import { Animated, Dimensions, StyleSheet, Text, View } from "react-native";

import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");

const particles = [
  { Icon: Zap, color: "#FACC15", top: height * 0.18, left: width * 0.16, size: 18 },
  { Icon: Code2, color: "#2CB67D", top: height * 0.28, left: width * 0.78, size: 22 },
  { Icon: Trophy, color: "#FACC15", top: height * 0.68, left: width * 0.18, size: 20 },
  { Icon: Code2, color: "#6C5CE7", top: height * 0.76, left: width * 0.74, size: 18 },
  { Icon: Zap, color: "#2CB67D", top: height * 0.42, left: width * 0.09, size: 16 },
];

export function AnimatedSplashScreen({
  onAnimationComplete,
  isAppReady,
}: {
  onAnimationComplete: () => void;
  isAppReady: boolean;
}) {
  const exitOpacity = useMemo(() => new Animated.Value(1), []);
  const logoScale = useMemo(() => new Animated.Value(0.92), []);
  const glowScale = useMemo(() => new Animated.Value(0.9), []);
  const floatY = useMemo(() => new Animated.Value(0), []);
  const progress = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(logoScale, {
          toValue: 1.04,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(logoScale, {
          toValue: 0.96,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowScale, {
          toValue: 1.12,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(glowScale, {
          toValue: 0.94,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatY, {
          toValue: -12,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(floatY, {
          toValue: 8,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 1400,
        useNativeDriver: false,
      }),
    ).start();
  }, [floatY, glowScale, logoScale, progress]);

  useEffect(() => {
    if (isAppReady) {
      Animated.timing(exitOpacity, {
        toValue: 0,
        duration: 420,
        useNativeDriver: true,
      }).start(() => onAnimationComplete());
    }
  }, [isAppReady, exitOpacity, onAnimationComplete]);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["14%", "100%"],
  });

  return (
    <Animated.View style={[styles.container, { opacity: exitOpacity }]}>
      <View style={styles.gridLayer}>
        {Array.from({ length: 12 }).map((_, index) => (
          <View
            key={`v-${index}`}
            style={[styles.gridLineVertical, { left: index * 34 }]}
          />
        ))}
        {Array.from({ length: 22 }).map((_, index) => (
          <View
            key={`h-${index}`}
            style={[styles.gridLineHorizontal, { top: index * 34 }]}
          />
        ))}
      </View>

      <Animated.View
        style={[
          styles.purpleGlow,
          { transform: [{ scale: glowScale }] },
        ]}
      />
      <Animated.View
        style={[
          styles.greenGlow,
          { transform: [{ scale: glowScale }] },
        ]}
      />

      {particles.map(({ Icon, color, top, left, size }, index) => (
        <Animated.View
          key={`${color}-${index}`}
          style={[
            styles.particle,
            {
              top,
              left,
              transform: [{ translateY: floatY }],
              opacity: 0.55 + (index % 2) * 0.25,
            },
          ]}
        >
          <Icon color={color} size={size} />
        </Animated.View>
      ))}

      <Animated.View
        style={[styles.content, { transform: [{ translateY: floatY }] }]}
      >
        <View style={styles.levelPill}>
          <Zap color="#FACC15" fill="#FACC15" size={14} />
          <Text style={styles.levelText}>Nível 1: Iniciante</Text>
        </View>

        <Animated.View style={{ transform: [{ scale: logoScale }] }}>
          <LinearGradient
            colors={["#6C5CE7", "#8B5CF6", "#2CB67D"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoShell}
          >
            <View style={styles.logoInner}>
              <Rocket color="#FFFFFF" size={58} strokeWidth={2.8} />
            </View>
          </LinearGradient>
        </Animated.View>

        <View style={styles.brandRow}>
          <Text style={styles.brandText}>Dev</Text>
          <Text style={styles.brandAccent}>vo</Text>
        </View>
        <Text style={styles.subtitle}>Aprenda código. Suba de nível.</Text>

        <View style={styles.progressShell}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "#0F0F0F",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    zIndex: 1000,
  },
  gridLayer: {
    ...StyleSheet.absoluteFill,
    opacity: 0.28,
  },
  gridLineVertical: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  gridLineHorizontal: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  purpleGlow: {
    position: "absolute",
    top: -120,
    right: -150,
    width: 330,
    height: 330,
    borderRadius: 165,
    backgroundColor: "rgba(108,92,231,0.28)",
  },
  greenGlow: {
    position: "absolute",
    bottom: -150,
    left: -150,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(44,182,125,0.22)",
  },
  particle: {
    position: "absolute",
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 32,
  },
  levelPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "rgba(250,204,21,0.14)",
    borderWidth: 1,
    borderColor: "rgba(250,204,21,0.42)",
    marginBottom: 26,
  },
  levelText: {
    color: "#FDE68A",
    fontSize: 12,
    fontFamily: "SpaceGroteskBold",
    textTransform: "uppercase",
    letterSpacing: 0,
  },
  logoShell: {
    width: 128,
    height: 128,
    borderRadius: 36,
    padding: 3,
    shadowColor: "#6C5CE7",
    shadowOpacity: 0.65,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 16 },
    elevation: 20,
  },
  logoInner: {
    flex: 1,
    borderRadius: 33,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15,15,15,0.72)",
  },
  brandRow: {
    flexDirection: "row",
    marginTop: 26,
    alignItems: "baseline",
  },
  brandText: {
    color: "#FFFFFF",
    fontSize: 48,
    lineHeight: 54,
    fontFamily: "SpaceGroteskBold",
  },
  brandAccent: {
    color: "#FACC15",
    fontSize: 48,
    lineHeight: 54,
    fontFamily: "SpaceGroteskBold",
  },
  subtitle: {
    color: "rgba(255,255,255,0.72)",
    fontSize: 15,
    fontFamily: "InterMedium",
    marginTop: 8,
  },
  progressShell: {
    width: Math.min(width - 96, 260),
    height: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.08)",
    overflow: "hidden",
    marginTop: 34,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#6C5CE7",
  },
});
