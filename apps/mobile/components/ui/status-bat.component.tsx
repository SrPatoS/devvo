import { theme } from "@/constants/theme";
import { StatusBar } from "expo-status-bar";

export function StatusBatComponent({
  statusBarBgColor = theme.background,
  statusBarColor = "dark",
}: {
  statusBarBgColor?: string;
  statusBarColor?: "light" | "dark";
}) {
  return (
    <StatusBar style={statusBarColor} backgroundColor={statusBarBgColor} />
  );
}
