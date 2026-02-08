import React from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleSheet,
  View,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import { ColorHelper } from "@/helpers/color.helper";

interface ButtonProps extends PressableProps {
  children: React.ReactNode;
  style?: object;
  gradient?: boolean;
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  style,
  gradient = true,
  loading = false,
  disabled,
  ...props
}) => {
  const { colors } = useTheme();
  // If gradient=true, use primary color. Else use card color (outline-ish).
  // Note: The original generic 'Button' didn't implement actual gradient, just primary color.
  const baseColor = gradient ? colors.primary : colors.card;
  const shadowColor = gradient 
    ? ColorHelper.darken(colors.primary, -0.2) 
    : colors.border; // For outline, maybe just border color as shadow?

  const content = loading ? <ActivityIndicator color={gradient ? "white" : colors.primary} /> : children;

  return (
    <Pressable
      {...props}
      disabled={loading || disabled}
      style={({ pressed }) => [
        styles.container,
        style, // Allow overriding dimensions
        {
          backgroundColor: shadowColor,
          height: (style as any)?.height || 56,
          borderRadius: 16,
          transform: [{ translateY: pressed ? 4 : 0 }] // Move container?? No, strict 3D usually moves Face.
          // Wait, if I move container I define margins.
          // Let's stick to the AltButton pattern: Container is static (shadow), Face moves.
        }
      ]}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.buttonFace,
            {
              backgroundColor: baseColor,
              borderWidth: gradient ? 0 : 2,
              borderColor: gradient ? "transparent" : shadowColor,
              transform: [{ translateY: pressed ? 0 : -4 }], // Default UP (-4), Pressed DOWN (0)
              marginBottom: -4, // Counteract the UP translation to align with container bottom
            }
          ]}
        >
          {content}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
    container: {
      borderRadius: 16,
      marginVertical: 4,
    },
    buttonFace: {
      width: "100%",
      height: "100%",
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 16,
      flexDirection: "row",
    },
  });