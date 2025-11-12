import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@react-navigation/native";

export function ErrorComponent({ message }: { message?: string }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.serverErrorContainer}>
      <Text style={styles.serverErrorText}>
        {message ?? "Ops! Ocorreu um erro"}
      </Text>
    </View>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    serverErrorContainer: {
      backgroundColor: "rgba(239, 68, 68, 0.2)",
      borderRadius: 8,
      padding: 12,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: "rgba(239, 68, 68, 0.4)",
    },
    serverErrorText: {
      color: colors.notification,
      fontSize: 14,
      textAlign: "center",
    },
  });