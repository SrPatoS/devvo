import React from "react";
import { useTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";

export function StatusBatComponent({
  statusBarBgColor,
  statusBarColor = "dark",
}: {
  statusBarBgColor?: string;
  statusBarColor?: "light" | "dark";
}) {
  const { colors } = useTheme();
  return (
    <StatusBar
      style={statusBarColor}
      backgroundColor={statusBarBgColor || colors.background}
    />
  );
}