import { useTheme } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";

import { useUserLevel } from "@/hooks/use-user-level";

export const HeaderComponent = () => {
  const { data: userLevel } = useUserLevel();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Devvo</Text>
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
    },
  });
