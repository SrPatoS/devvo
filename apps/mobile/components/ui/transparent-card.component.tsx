import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { useTheme } from "@react-navigation/native";

interface TransparentCardProps extends ViewProps {
  children: React.ReactNode;
}

export function TransparentCardComponent({
  children,
  style,
  ...props
}: TransparentCardProps) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={[styles.card, style]} {...props}>
      {children}
    </View>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    card: {
      width: "95%",
      padding: 24,
      borderRadius: 24,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 2,
    },
  });