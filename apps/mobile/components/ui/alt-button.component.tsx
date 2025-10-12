import React, { ReactNode } from "react";
import { StyleSheet, TouchableOpacity, ViewStyle } from "react-native";

import { LinearGradient } from "expo-linear-gradient";

interface AltButtonProps {
  children: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle | ViewStyle[];
  colors?: [string, string];
}

export const AltButtonComponent: React.FC<AltButtonProps> = ({
  children,
  onPress,
  disabled,
  style,
  colors = ["#3b82f6", "#2563eb"],
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[styles.touchable, style]}
      activeOpacity={0.7}
    >
      <LinearGradient
        colors={disabled ? ["#4b5563", "#4b5563"] : colors}
        style={styles.gradient}
      >
        {children}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    borderRadius: 12,
    overflow: "hidden",
  },
  gradient: {
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
    borderRadius: 12,
    paddingHorizontal: 16,
  },
});
