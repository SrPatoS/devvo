// /components/ui/Button.tsx (ou onde estiver seu arquivo)
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";

import { theme } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";

interface ButtonProps extends TouchableOpacityProps {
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
  ...props
}) => {
  const content = loading ? <ActivityIndicator color="#4C1D95" /> : children;

  if (gradient) {
    return (
      <TouchableOpacity
        {...props}
        style={[styles.button, style]}
        activeOpacity={0.7}
        disabled={loading || props.disabled}
      >
        <View style={styles.gradient}>{content}</View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      {...props}
      style={[styles.button, style, styles.outline]}
      activeOpacity={0.8}
      disabled={loading || props.disabled}
    >
      {content}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    overflow: "hidden",
    height: 56,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 4,
    elevation: 2,
  },
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    flexDirection: "row",
    backgroundColor: theme.secondary,
  },
  outline: {
    backgroundColor: "#fff",
  },
});
