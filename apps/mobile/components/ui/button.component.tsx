import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";
import { useTheme } from "@react-navigation/native";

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
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const content = loading ? <ActivityIndicator color="white" /> : children;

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

const getStyles = (colors) =>
  StyleSheet.create({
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
      backgroundColor: colors.primary,
    },
    outline: {
      backgroundColor: colors.card,
    },
  });