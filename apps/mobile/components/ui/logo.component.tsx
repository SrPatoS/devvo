import { Rocket } from "lucide-react-native";
import { StyleSheet, View } from "react-native";
import { useTheme } from "expo-router";

export function LogoComponent({ size = 48 }: { size?: number }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.logoCircle}>
      <Rocket size={size} color="white" />
    </View>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    logoCircle: {
      borderRadius: 16,
      padding: 16,
      backgroundColor: colors.primary,
    },
  });