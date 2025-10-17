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
    backgroundColor: "rgba(45,10,70,0.7)", // roxo escuro translúcido
    borderWidth: 1,
    borderColor: "rgba(138,43,226,0.5)", // borda neon roxa
    shadowColor: "#8a2be2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8, // Android shadow
  },
});
