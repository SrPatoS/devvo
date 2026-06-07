import React from "react";
import { ColorHelper } from "@/helpers/color.helper";
import { ReactNode } from "react";
import { Pressable, StyleSheet, View, ViewStyle } from "react-native";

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
  const backgroundColor = disabled ? "#e5e7eb" : colors;
  const shadowColor = disabled ? "#9ca3af" : ColorHelper.darken(colors, -0.2);
  const lipHeight = 6;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.container,
        style as ViewStyle,
        {
          backgroundColor: shadowColor,
          height: (style as ViewStyle)?.height || 50,
          // We need to ensure the container is large enough to show the lip?
          // No, if face moves up, container background is exposed at bottom.
        },
      ]}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.buttonFace,
            {
              backgroundColor: backgroundColor,
              transform: [{ translateY: pressed ? 0 : -lipHeight }],
            },
          ]}
        >
          {children}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    justifyContent: 'center', 
    alignItems: 'center', // Added to ensure children are centered cross-axis if needed
  },
  buttonFace: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    borderRadius: 16,
    paddingHorizontal: 16,
  },
});
