import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";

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
  if (gradient) {
    return (
      <TouchableOpacity
        {...props}
        style={[styles.button, style]}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={["#FACC15", "#FCD34D"]}
          start={[0, 0]}
          end={[1, 0]}
          style={styles.gradient}
        >
          {loading ? (
            <ActivityIndicator color="#4C1D95" />
          ) : (
            <Text style={styles.text}>{children}</Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      {...props}
      style={[styles.button, style, styles.outline]}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#4C1D95" />
      ) : (
        <Text style={[styles.text, styles.textOutline]}>{children}</Text>
      )}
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
  },
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  text: {
    color: "#4C1D95",
    fontWeight: "700",
    fontSize: 16,
  },
  outline: {
    backgroundColor: "#fff",
  },
  textOutline: {
    color: "#4C1D95",
  },
});
