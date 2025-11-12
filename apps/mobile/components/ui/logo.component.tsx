import { Rocket } from "lucide-react-native";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "@react-navigation/native";

export function LogoComponent({ size = 48 }: { size?: number }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.logoCircle}>
      <Rocket size={size} color="white" />
    </View>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    logoCircle: {
      borderRadius: 16,
      padding: 16,
      backgroundColor: colors.primary,
    },
  });