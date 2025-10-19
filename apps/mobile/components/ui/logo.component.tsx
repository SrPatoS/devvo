import { Rocket } from "lucide-react-native";
import React from "react";
import { StyleSheet } from "react-native";

import { LinearGradient } from "expo-linear-gradient";

export function LogoComponent() {
  return (
    <LinearGradient colors={["#facc15", "#eab308"]} style={styles.logoCircle}>
      <Rocket size={48} color="black" />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  logoCircle: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
});
