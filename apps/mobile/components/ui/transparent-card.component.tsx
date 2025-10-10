import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";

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
    maxWidth: 360,
    padding: 24,
    borderRadius: 24,
    backgroundColor: "rgba(88,28,135,0.5)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
});
