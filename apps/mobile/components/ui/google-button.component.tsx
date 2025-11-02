import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

import { theme } from "@/constants/theme";

import { GoogleIconComponent } from "@/components/icons/google-icon.component";

import { useGoogleAuth } from "@/hooks/use-google-auth";

interface ButtonProps {
  onPress?: () => void;
  onSuccess?: () => void;
}

export function GoogleButtonComponent(props: ButtonProps) {
  const { handlerSingIn, isPending } = useGoogleAuth();
  const onGoogleSignIn = async () => {
    await handlerSingIn(props.onSuccess);
  };

  return (
    <TouchableOpacity
      disabled={isPending}
      onPress={props.onPress ?? onGoogleSignIn}
      style={styles.googleButton}
    >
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
  googleButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    borderWidth: 1,
    elevation: 1,
    borderColor: theme.border,
  },
});
