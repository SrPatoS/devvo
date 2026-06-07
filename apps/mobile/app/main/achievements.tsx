import { useTheme } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FlashList } from "@shopify/flash-list";
import Animated, { FadeInRight } from "react-native-reanimated";

import { useRouter } from "expo-router";

import { IconComponent } from "@/components/icons/icon.component";
import { useUserAchievements } from "@/hooks/use-user-achievements";

const { width } = Dimensions.get("window");

type AchievementItem = {
  icon: string;
  name: string;
};

export default function AchievementsScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const { data: achievements, isLoading } = useUserAchievements();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft color={colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Suas Conquistas</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlashList
        data={(achievements || []) as AchievementItem[]}
        numColumns={3}
        contentContainerStyle={styles.listContent}
        keyExtractor={(_, index) => index.toString()}
        ListEmptyComponent={
          !isLoading ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                Nenhuma conquista desbloqueada ainda.
              </Text>
            </View>
          ) : null
        }
        renderItem={({ item, index }) => (
          <Animated.View 
            entering={FadeInRight.delay((index % 12) * 50).duration(400)}
            style={styles.achievementCard}
          >
            <View style={styles.achievementIconContainer}>
              <IconComponent icon={item.icon} color="#FFD700" size={24} />
            </View>
            <Text style={styles.achievementLabel}>{item.name}</Text>
          </Animated.View>
        )}
      />
    </SafeAreaView>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    backButton: {
      padding: 4,
    },
    headerTitle: {
      fontSize: 18,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    listContent: {
      padding: 10,
    },
    emptyContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 50,
    },
    emptyText: {
        fontSize: 16,
        color: colors.text,
        opacity: 0.6,
        fontFamily: "InterRegular",
    },
    achievementCard: {
      width: (width - 20 - 24) / 3, // (ScreenWidth - PaddingHorizontal - Gaps) / Columns
      aspectRatio: 0.85,
      backgroundColor: colors.background,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      justifyContent: "center",
      alignItems: "center",
      padding: 10,
      margin: 4,
    },
    achievementIconContainer: {
      width: 46,
      height: 46,
      borderRadius: 16,
      backgroundColor: "#FFD70015",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 10,
    },
    achievementLabel: {
      fontSize: 11,
      color: colors.text,
      textAlign: "center",
      lineHeight: 14,
      fontFamily: "InterMedium",
    },
  });
