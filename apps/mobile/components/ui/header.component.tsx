import { useTheme } from "@react-navigation/native";
import { Flame, Star } from "lucide-react-native";
import { Text, View } from "react-native";
import { StyleSheet } from "react-native";

import { useDashboardIndicators } from "@/hooks/use-dashboard-indicators";
import { useUserLevel } from "@/hooks/use-user-level";

import { LogoComponent } from "./logo.component";

export const HeaderComponent = () => {
  const { data: userLevel } = useUserLevel();
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: indicators } = useDashboardIndicators();

  const streak = 12;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <LogoComponent size={28} />
          <Text style={styles.title}>Rocket Code</Text>
        </View>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Flame color={"#ff9500"} size={16} />
            <Text style={styles.statValue}>{streak}</Text>
          </View>
          <View style={styles.statItem}>
            <Star color={"#ffc700"} size={16} />
            <Text style={styles.statValue}>{userLevel?.xp ?? 0}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.subtitle}>
        Nível {userLevel?.level} - {userLevel?.levelTitle}
      </Text>
    </View>
  );
};

const getStyles = (colors: Record<string, any>) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      paddingTop: 20,
      paddingBottom: 10,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 4,
    },
    titleContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    title: {
      color: colors.text,
      fontSize: 24,
      fontWeight: "bold",
    },
    subtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 16,
    },
    statsContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    statItem: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 20,
      gap: 4,
    },
    statValue: {
      color: colors.text,
      fontWeight: "bold",
      fontSize: 14,
    },
  });
