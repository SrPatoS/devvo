import { Image } from "expo-image";
import React, { useEffect, useMemo } from "react";
import { Animated, StyleSheet } from "react-native";

export function AnimatedSplashScreen({
  onAnimationComplete,
  isAppReady,
}: {
  onAnimationComplete: () => void;
  isAppReady: boolean;
}) {
  const opacity = useMemo(() => new Animated.Value(1), []);

  useEffect(() => {
    if (isAppReady) {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }).start(() => onAnimationComplete());
    }
  }, [isAppReady, opacity, onAnimationComplete]);

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity },
      ]}
    >
      <Image
        source={require("@/assets/images/splash-icon.png")}
        style={styles.image}
        contentFit="contain"
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#2f95dc", // Matches app.json background
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  image: {
    width: "100%",
    height: "100%",
    maxWidth: 400,
    maxHeight: 400,
  },
});
