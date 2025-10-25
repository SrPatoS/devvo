import { Rocket } from "lucide-react-native";
import React from "react";
import { StyleSheet, View } from "react-native";

import { theme } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";

export function LogoComponent() {
  return (
    <View style={styles.logoCircle}>
      <Rocket size={48} color="white" />
    </View>
  );
}

const styles = StyleSheet.create({
  logoCircle: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    backgroundColor: theme.secondary,
  },
});
