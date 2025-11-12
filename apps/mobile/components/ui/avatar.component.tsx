import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { useTheme } from "@react-navigation/native";

export function AvatarComponent({
  src,
  fallback,
  size = 64,
}: {
  src?: string;
  fallback: string;
  size?: number;
}) {
  const { colors } = useTheme();
  const styles = getStyles(colors, size);

  return src ? (
    <Image source={{ uri: src }} style={styles.avatar} />
  ) : (
    <View style={styles.avatarFallback}>
      <Text style={styles.fallbackText}>{fallback}</Text>
    </View>
  );
}

const getStyles = (colors, size) =>
  StyleSheet.create({
    avatar: {
      backgroundColor: colors.border,
      width: size,
      height: size,
      borderRadius: size / 3,
    },
    avatarFallback: {
      backgroundColor: colors.primary,
      width: size,
      height: size,
      borderRadius: size / 2,
      justifyContent: "center",
      alignItems: "center",
    },
    fallbackText: {
      color: "white",
      fontWeight: "bold",
      fontSize: size / 3,
    },
  });