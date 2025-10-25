import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

import { theme } from "@/constants/theme";

import { GoogleIconComponent } from "@/components/icons/google-icon.component";

interface ButtonProps {
  onPress?: () => void;
}

export function GoogleButtonComponent(props: ButtonProps) {
  return (
    <TouchableOpacity onPress={props.onPress} style={styles.googleButton}>
      <GoogleIconComponent />
      <Text style={styles.googleText}>Entrar com Google</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  googleText: {
    color: "#333",
    fontSize: 16,
  },
  loginText: {
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginTop: 16,
  },
  googleButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    borderWidth: 1,
    elevation: 2,
    borderColor: theme.border,
  },
});
