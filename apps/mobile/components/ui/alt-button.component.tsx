import React, { ReactNode } from "react";
import { StyleSheet, TouchableOpacity, View, ViewStyle } from "react-native";

interface AltButtonProps {
  children: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle | ViewStyle[];
  colors?: string;
}

export const AltButtonComponent: React.FC<AltButtonProps> = ({
  children,
  onPress,
  disabled,
  style,
  colors = "#3b82f6",
}) => {
  const backgroundColor = disabled ? "#4b5563" : colors;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[styles.touchable, style]}
      activeOpacity={0.7}
    >
      <View style={[styles.buttonBody, { backgroundColor: backgroundColor }]}>
        {children}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    borderRadius: 12,
    overflow: "hidden",
  },
  buttonBody: {
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
    borderRadius: 12,
    paddingHorizontal: 16,
  },
});
