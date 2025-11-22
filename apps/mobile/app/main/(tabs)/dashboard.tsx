import { useTheme } from "@react-navigation/native";
import { CheckCircle2, Flame, Lock, Star } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import { IconComponent } from "@/components/icons/icon.component";
import { HeaderComponent } from "@/components/ui/header.component";
import { ProgressComponent } from "@/components/ui/progress.component";
import { Skeleton } from "@/components/ui/skeleton.component";

import { useActivityStats } from "@/hooks/use-activity-stats";
import { useDashboardIndicators } from "@/hooks/use-dashboard-indicators";
import { Unit, useUnit } from "@/hooks/use-unit";
import { useUserAchievements } from "@/hooks/use-user-achievements";

const OverallProgress = ({ progress }: { progress: number }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  return (
    <View style={styles.overallProgressContainer}>
      <Text style={styles.sectionTitle}>Progresso Geral</Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <View style={{ flex: 1 }}>
          <ProgressComponent value={progress} />
        </View>
        <Text style={styles.progressText}>{progress}%</Text>
      </View>
    </View>
  );
};

const DailyChallenge = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: activityStats, isLoading } = useActivityStats();

  if (isLoading) {
    return (
      <LinearGradient
        colors={["#ff9500", "#ff5e3a"]}
        style={styles.dailyChallengeContainer}
      >
        <View style={styles.dailyChallengeHeader}>
          <Flame color="white" size={20} />
          <Text style={styles.dailyChallengeTitle}>Desafio Diário</Text>
        </View>
        <Skeleton width={180} height={20} style={{ marginBottom: 8 }} />
        <Skeleton width="100%" height={8} borderRadius={4} />
      </LinearGradient>
    );
  }

  const completed = activityStats?.dailyChallenge?.completed ?? 0;
  const goal = activityStats?.dailyChallenge?.goal ?? 3;
  const progress = Math.min(100, Math.round((completed / goal) * 100));

  return (
    <LinearGradient
      colors={["#ff9500", "#ff5e3a"]}
      style={styles.dailyChallengeContainer}
    >
      <View style={styles.dailyChallengeHeader}>
        <Flame color="white" size={20} />
        <Text style={styles.dailyChallengeTitle}>Desafio Diário</Text>
      </View>
      <Text style={styles.dailyChallengeSubtitle}>
        Resolva {goal} exercícios hoje!
      </Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <View style={{ flex: 1 }}>
          <ProgressComponent value={progress} />
        </View>
        <Text style={styles.dailyChallengeProgressText}>
          {completed}/{goal} completos
        </Text>
      </View>
    </LinearGradient>
  );
};

const RecentAchievements = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: achievements, isLoading } = useUserAchievements();

  // Get only the 3 most recent achievements
  const recentAchievements = achievements?.slice(0, 3) || [];

  if (isLoading) {
    return (
      <View style={styles.achievementsContainer}>
        <Skeleton width={180} height={24} style={{ marginBottom: 16 }} />
        <View style={{ flexDirection: "row", gap: 12 }}>
          <Skeleton width={100} height={100} borderRadius={12} />
          <Skeleton width={100} height={100} borderRadius={12} />
          <Skeleton width={100} height={100} borderRadius={12} />
        </View>
      </View>
    );
  }

  if (recentAchievements.length === 0) {
    return null;
  }

  return (
    <View style={styles.achievementsContainer}>
      <Text style={styles.sectionTitle}>Conquistas Recentes</Text>
      <View style={styles.achievementsGrid}>
        {recentAchievements.map((ach, index) => (
          <View key={index} style={styles.achievementCard}>
            <View style={styles.achievementIconContainer}>
              <IconComponent icon={ach.icon} size={20} />
            </View>
            <Text style={styles.achievementLabel}>{ach.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default function Modules() {
  const { data: unitList, refetch } = useUnit();
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: indicators } = useDashboardIndicators();

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  }, [refetch]);

  const onNavigateToLesson = (data: Unit) => {
    if (data.status !== "locked") {
      router.push({
        pathname: "/main/lesson",
        params: { unitData: JSON.stringify(data) },
      });
    }
  };

  const renderModule = ({ item, index }: { item: Unit; index: number }) => {
    const isCompleted = item.status === "completed";
    const isLocked = item.status === "locked";
    const isInProgress = item.status === "in-progress";

    return (
      <View style={styles.timelineItem}>
        <View style={styles.timelineConnector}>
          {index !== 0 && <View style={styles.timelineLine} />}
          <View
            style={[
              styles.timelineIconContainer,
              isCompleted && styles.timelineIconCompleted,
              isLocked && styles.timelineIconLocked,
            ]}
          >
            {isCompleted && <CheckCircle2 size={24} color="white" />}
            {isLocked && <Lock size={24} color={colors.text} />}
          </View>
          {index !== (unitList?.length ?? 0) - 1 && (
            <View style={styles.timelineLine} />
          )}
        </View>

        <TouchableOpacity
          style={[styles.moduleCard, isLocked && styles.moduleCardLocked]}
          onPress={() => onNavigateToLesson(item)}
          activeOpacity={0.7}
        >
          <View style={[styles.moduleIcon, { backgroundColor: item.color }]}>
            <IconComponent icon={item.icon} />
          </View>
          <View style={styles.moduleContent}>
            <Text style={styles.moduleTitle}>{item.title}</Text>
            <Text style={styles.moduleSubtitle}>{item.description}</Text>
            {isCompleted && (
              <View style={styles.moduleStatus}>
                <Star size={14} color="#ffc700" fill="#ffc700" />
                <Star size={14} color="#ffc700" fill="#ffc700" />
                <Star size={14} color="#ffc700" fill="#ffc700" />
                <Text style={styles.moduleStatusText}>Completo!</Text>
              </View>
            )}
            {isInProgress && (
              <View style={{ width: "80%" }}>
                <ProgressComponent value={item.progress} />
              </View>
            )}
            {isLocked && (
              <View style={styles.moduleStatus}>
                <Lock size={14} color={colors.text} style={{ opacity: 0.5 }} />
                <Text style={[styles.moduleStatusText, { opacity: 0.5 }]}>
                  Bloqueado
                </Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={unitList}
        renderItem={renderModule}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <HeaderComponent />
            <OverallProgress progress={indicators?.adherence ?? 0} />
          </>
        }
        ListFooterComponent={
          <>
            <DailyChallenge />
            <RecentAchievements />
          </>
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
      />
    </SafeAreaView>
  );
}

const getStyles = (colors: Record<string, any>) =>
  StyleSheet.create({
    listContainer: {
      paddingHorizontal: 20,
      paddingBottom: 60,
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 12,
    },
    progressText: {
      color: colors.text,
      opacity: 0.7,
    },
    // Overall Progress
    overallProgressContainer: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 20,
    },
    // Timeline Module
    timelineItem: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 12,
    },
    timelineConnector: {
      alignItems: "center",
      width: 40,
    },
    timelineLine: {
      flex: 1,
      width: 2,
      backgroundColor: colors.border,
    },
    timelineIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.border,
      justifyContent: "center",
      alignItems: "center",
      marginVertical: 4,
    },
    timelineIconCompleted: {
      backgroundColor: "#00c853",
    },
    timelineIconLocked: {
      backgroundColor: colors.card,
      borderWidth: 2,
      borderColor: colors.border,
    },
    moduleCard: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
      marginBottom: 20,
      borderWidth: 2,
      borderColor: colors.border,
    },
    moduleCardLocked: {
      backgroundColor: colors.card,
      opacity: 0.6,
    },
    moduleIcon: {
      width: 56,
      height: 56,
      borderRadius: 16,
      justifyContent: "center",
      alignItems: "center",
    },
    moduleContent: {
      flex: 1,
      gap: 4,
    },
    moduleTitle: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "bold",
    },
    moduleSubtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 14,
    },
    moduleStatus: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      marginTop: 4,
    },
    moduleStatusText: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 12,
    },
    // Daily Challenge
    dailyChallengeContainer: {
      borderRadius: 20,
      padding: 16,
      marginBottom: 20,
      gap: 8,
    },
    dailyChallengeHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    dailyChallengeTitle: {
      color: "white",
      fontSize: 18,
      fontWeight: "bold",
    },
    dailyChallengeSubtitle: {
      color: "white",
      opacity: 0.8,
    },
    dailyChallengeProgressText: {
      color: "white",
      fontSize: 12,
    },
    // Recent Achievements
    achievementsContainer: {
      marginBottom: 20,
    },
    achievementsGrid: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 12,
    },
    achievementCard: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      alignItems: "center",
      gap: 8,
    },
    achievementIconContainer: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.primary,
      justifyContent: "center",
      alignItems: "center",
    },
    achievementLabel: {
      color: colors.text,
      fontSize: 12,
      textAlign: "center",
    },
  });
