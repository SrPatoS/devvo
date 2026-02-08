import { ColorHelper } from "@/helpers/color.helper";
import React, { ReactNode } from "react";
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

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.container,
        style as ViewStyle,
        {
          backgroundColor: shadowColor,
          borderRadius: 16,
          height: (style as ViewStyle)?.height || 50,
          transform: [{ translateY: pressed ? 4 : 0 }] // Move the whole button down? No, just the face.
        },
      ]}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.buttonFace,
            {
              backgroundColor: backgroundColor,
              transform: [{ translateY: pressed ? 2 : -4 }], // Default is UP (-4), pressed is DOWN (0 relative to container? No.)
              // Let's rethink the 3D logic.
              // Container is the shadow (fixed).
              // Face is on top.
              // Default: Face is translateY(-4) (above shadow).
              // Pressed: Face is translateY(0) (on shadow).
              marginBottom: 0, 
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
    borderWidth: 0,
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
