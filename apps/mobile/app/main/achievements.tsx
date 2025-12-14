import { useTheme } from "@react-navigation/native";
import { ChevronLeft } from "lucide-react-native";
import React from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useRouter } from "expo-router";

import { IconComponent } from "@/components/icons/icon.component";
import { useUserAchievements } from "@/hooks/use-user-achievements";

const { width } = Dimensions.get("window");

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

      <FlatList
        data={achievements}
        numColumns={3}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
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
        renderItem={({ item }) => (
          <View style={styles.achievementCard}>
            <View style={styles.achievementIconContainer}>
              <IconComponent icon={item.icon} />
            </View>
            <Text style={styles.achievementLabel}>{item.name}</Text>
          </View>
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
      padding: 20,
    },
    columnWrapper: {
      gap: 12,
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
      width: (width - 40 - 24) / 3, // (ScreenWidth - PaddingHorizontal - Gaps) / Columns
      aspectRatio: 0.85,
      backgroundColor: colors.card,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: "#FFD700",
      justifyContent: "center",
      alignItems: "center",
      padding: 8,
      marginBottom: 12,
    },
    achievementIconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.primary,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 12,
    },
    achievementLabel: {
      fontSize: 11,
      color: colors.text,
      textAlign: "center",
      lineHeight: 14,
      fontFamily: "InterMedium",
    },
  });
