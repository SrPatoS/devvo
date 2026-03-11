import { useTheme } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";
import { Flame, Star } from "lucide-react-native";

import { useUserLevel } from "@/hooks/use-user-level";
import { useImpulse } from "@/hooks/use-impulse";

export const HeaderComponent = () => {
  const { data: userLevel } = useUserLevel();
  const { data: impulse } = useImpulse();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const isImpulseActive = impulse?.isStreakActiveToday;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Devvo</Text>
        </View>

        <View style={styles.statsRow}>
          {/* Impulse (Streak) */}
          <View style={styles.statItem}>
            <Flame 
              size={22} 
              color={isImpulseActive ? "#FF9500" : colors.text} 
              fill={isImpulseActive ? "#FF9500" : "transparent"}
              style={{ opacity: isImpulseActive ? 1 : 0.3 }}
            />
            <Text style={[
              styles.statText, 
              { color: isImpulseActive ? "#FF9500" : colors.text, opacity: isImpulseActive ? 1 : 0.5 }
            ]}>
              {impulse?.currentStreak || 0}
            </Text>
          </View>

          {/* Stars */}
          <View style={styles.statItem}>
            <Star size={22} color="#FFD700" fill="#FFD700" />
            <Text style={[styles.statText, { color: "#FFD700" }]}>
              {userLevel?.stars || 0}
            </Text>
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
      fontFamily: "SpaceGroteskBold",
    },
    subtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 16,
      fontFamily: "InterMedium",
    },
    statsRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
    },
    statItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    statText: {
      fontSize: 18,
      fontFamily: "SpaceGroteskBold",
    },
  });
