import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";

import { theme } from "@/constants/theme";
import { ColorHelper } from "@/helpers/color.helper";

interface TransparentCardProps extends ViewProps {
  children: React.ReactNode;
}

export function TransparentCardComponent({
  children,
  style,
  ...props
}: TransparentCardProps) {
  return (
    <View style={[styles.card, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "95%",
    padding: 24,
    borderRadius: 24,
    backgroundColor: theme.background,
    borderWidth: 1,
    borderColor: theme.border,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
});
