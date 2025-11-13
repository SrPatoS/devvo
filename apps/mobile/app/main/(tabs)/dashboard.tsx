import { useTheme } from "@react-navigation/native";
import {
  CheckCircle2,
  Lock,
  Star,
  Trophy,
  Flame,
  BookOpen,
  Zap,
} from "lucide-react-native";
import React, { useCallback, useMemo, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

import { IconComponent } from "@/components/icons/icon.component";
import { HeaderComponent } from "@/components/ui/header.component";
import { ProgressComponent } from "@/components/ui/progress.component";
import { Unit, useUnit } from "@/hooks/use-unit";

// --- New Components ---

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
        Resolva 3 exercícios hoje!
      </Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <View style={{ flex: 1 }}>
          <ProgressComponent value={66} />
        </View>
        <Text style={styles.dailyChallengeProgressText}>2/3 completos</Text>
      </View>
    </LinearGradient>
  );
};

const RecentAchievements = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const achievements = [
    { icon: "🏆", label: "Primeira Vitória" },
    { icon: "✅", label: "5 Dias Seguidos" },
    { icon: "⭐", label: "Perfeccionista" },
  ];
  return (
    <View style={styles.achievementsContainer}>
      <Text style={styles.sectionTitle}>Conquistas Recentes</Text>
      <View style={styles.achievementsGrid}>
        {achievements.map((ach, index) => (
          <View key={index} style={styles.achievementCard}>
            <Text style={styles.achievementIcon}>{ach.icon}</Text>
            <Text style={styles.achievementLabel}>{ach.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

// --- Main Component ---

export default function Modules() {
  const { data: unitList, refetch } = useUnit();
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { colors } = useTheme();
  const styles = getStyles(colors);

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

  const overallProgress = useMemo(() => {
    if (!unitList || unitList.length === 0) return 0;
    const totalProgress = unitList.reduce((sum, unit) => sum + unit.progress, 0);
    return Math.round(totalProgress / unitList.length);
  }, [unitList]);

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
              <View style={{width: '80%'}}>
                <ProgressComponent value={item.progress} />
              </View>
            )}
            {isLocked && (
              <View style={styles.moduleStatus}>
                <Lock size={14} color={colors.text} style={{opacity: 0.5}}/>
                <Text style={[styles.moduleStatusText, {opacity: 0.5}]}>Bloqueado</Text>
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
            <OverallProgress progress={overallProgress} />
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
      borderRadius: 16,
      padding: 16,
      alignItems: "center",
      gap: 8,
    },
    achievementIcon: {
      fontSize: 24,
    },
    achievementLabel: {
      color: colors.text,
      fontSize: 12,
      textAlign: "center",
    },
  });