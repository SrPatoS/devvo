import React from "react";
import {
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

import { Skeleton } from "./skeleton.component";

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

  const lipHeight = 4;
  const content = loading ? (
    <Skeleton 
      width="60%" 
      height={20} 
      borderRadius={10} 
      style={{ 
        backgroundColor: "transparent", // Skeleton has its own background logic
        opacity: 0.5 
      }} 
    />
  ) : children;

  return (
    <Pressable
      {...props}
      disabled={loading || disabled}
      style={[
        styles.container,
        style, 
        {
          backgroundColor: shadowColor,
          height: (style as any)?.height || 56,
          borderRadius: 16,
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
              transform: [{ translateY: pressed ? 0 : -lipHeight }], 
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
      justifyContent: 'center',
      alignItems: 'center',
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