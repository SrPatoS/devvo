import { Rocket } from "lucide-react-native";
import React from "react";
import { StyleSheet, View } from "react-native";

import { theme } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";

export function LogoComponent({ size = 48 }: { size?: number }) {
  return (
    <View style={styles.logoCircle}>
      <Rocket size={size} color="white" />
    </View>
  );
}

const styles = StyleSheet.create({
  logoCircle: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: theme.secondary,
  },
});
