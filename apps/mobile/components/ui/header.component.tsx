import { Award, Sparkles, Trophy } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import { StyleSheet } from "react-native";
import { useTheme } from "@react-navigation/native";

import { LogoComponent } from "@/components/ui/logo.component";

import { useUserLevel } from "@/hooks/use-user-level";

import { AvatarComponent } from "./avatar.component";

const mockUrl =
  "https://static.wikia.nocookie.net/dublagempedia/images/9/9b/Maxresdefault_%282%29lk.jpg/revision/latest?cb=20220929174018&path-prefix=pt-br";

export const HeaderComponent = () => {
  const { data: userLevel } = useUserLevel();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const onNavigateToProfile = () => {};

  return (
    <View style={styles.container}>
      <View style={{ width: "95%" }}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Sua Jornada</Text>
            <Text style={styles.subtitle}>
              Continue explorando o mundo do código
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 5,
            }}
          >
            <TouchableOpacity
              onPress={onNavigateToProfile}
              style={styles.profileBtn}
            >
              <AvatarComponent size={58} src={mockUrl} fallback={"EX"} />
            </TouchableOpacity>
            <LogoComponent size={25} />
          </View>
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Trophy color={colors.primary} size={24} />
            <Text style={styles.statValue}>{userLevel?.stars}</Text>
            <Text style={styles.statLabel}>Estrelas</Text>
          </View>
          <View style={styles.statItem}>
            <Award color={colors.primary} size={24} />
            <Text style={styles.statValue}>{userLevel?.level}</Text>
            <Text style={styles.statLabel}>{userLevel?.levelTitle}</Text>
          </View>
          <View style={styles.statItem}>
            <Sparkles color={colors.primary} size={24} />
            <Text style={styles.statValue}>{userLevel?.xp ?? 0}</Text>
            <Text style={styles.statLabel}>Pontos</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.primary,
      alignItems: "center",
      paddingVertical: 10,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
    },
    title: {
      color: "white",
      fontSize: 28,
      fontWeight: "bold",
    },
    subtitle: {
      color: "white",
    },
    profileBtn: {
      borderRadius: 40,
      backgroundColor: "rgba(255,255,255,0.1)",
      padding: 6,
    },
    statsCard: {
      flexDirection: "row",
      justifyContent: "space-between",
      backgroundColor: colors.card,
      borderRadius: 15,
      padding: 12,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 20,
    },
    statItem: {
      alignItems: "center",
      flex: 1,
    },
    statValue: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "600",
    },
    statLabel: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 12,
    },
  });