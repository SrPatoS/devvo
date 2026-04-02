import { useTheme } from "@react-navigation/native";
import { Flame, ChevronRight, Code } from "lucide-react-native";
import { FlashList } from "@shopify/flash-list";
import React, { useCallback, useState, useMemo, useEffect } from "react";
import {
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useRouter } from "expo-router";

import { HeaderComponent } from "@/components/ui/header.component";
import { IconComponent } from "@/components/icons/icon.component"; // Keep if Recent Achievements uses it
import { Skeleton } from "@/components/ui/skeleton.component";

import { useActivityStats } from "@/hooks/use-activity-stats";
import { useUserAchievements } from "@/hooks/use-user-achievements";
import { useUserProfile } from "@/hooks/use-user-profile";
import { useReferences } from "@/hooks/use-references";
import { useUnit } from "@/hooks/use-unit";
import { useImpulse } from "@/hooks/use-impulse";

const DailyChallenge = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: activityStats, isLoading } = useActivityStats();

  if (isLoading) {
    return (
      <View style={styles.dailyChallengeCompact}>
        <Skeleton width={120} height={16} />
        <Skeleton width={80} height={12} />
      </View>
    );
  }

  const completed = activityStats?.dailyChallenge?.completed ?? 0;
  const goal = activityStats?.dailyChallenge?.goal ?? 3;
  const progress = Math.min(100, Math.round((completed / goal) * 100));

  return (
    <View style={styles.dailyChallengeCompact}>
      <View style={styles.dailyChallengeInfo}>
        <View style={styles.dailyChallengeHeader}>
          <Flame color={colors.primary} size={18} fill={colors.primary} />
          <Text style={styles.dailyChallengeTitle}>Desafio Diário</Text>
        </View>
        <Text style={styles.dailyChallengeSubtitle}>
          {completed}/{goal} completos
        </Text>
      </View>
      <View style={styles.dailyChallengeProgressContainer}>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressPercent}>{progress}%</Text>
      </View>
    </View>
  );
};

const RecentAchievements = ({ enabled = true }: { enabled?: boolean }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: achievements, isLoading } = useUserAchievements(enabled);

  // Get only the 3 most recent achievements
  const recentAchievements = useMemo(() => achievements?.slice(0, 3) || [], [achievements]);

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

const ImpulseCalendar = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: impulse, isLoading } = useImpulse();

  // Last 7 days initials
  const weekDays = ["D", "S", "T", "Q", "Q", "S", "S"];
  
  // Calculate which days to show (last 7 days including today)
  const today = new Date().getDay();
  const displayDays = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const dayIdx = (today - i + 7) % 7;
      days.push({
        label: weekDays[dayIdx],
        // If history has 7 items, map them. Otherwise default to false.
        // History should be [day-6, day-5, ..., today]
        active: impulse?.streakHistory ? impulse.streakHistory[6 - i] : false,
        isToday: i === 0
      });
    }
    return days;
  }, [impulse, today]);

  if (isLoading) return <Skeleton width="100%" height={100} borderRadius={20} style={{ marginBottom: 20 }} />;

  return (
    <View style={styles.impulseContainer}>
      <View style={styles.impulseHeader}>
        <View style={styles.impulseTitleRow}>
          <Flame color={impulse?.isStreakActiveToday ? "#FF9500" : colors.text} size={20} fill={impulse?.isStreakActiveToday ? "#FF9500" : "transparent"} />
          <Text style={styles.impulseTitle}>Meu Ímpeto</Text>
        </View>
        <Text style={styles.impulseCount}>{impulse?.currentStreak || 0} dias</Text>
      </View>
      
      <View style={styles.calendarRow}>
        {displayDays.map((day, index) => (
          <View key={index} style={styles.dayColumn}>
            <View style={[
              styles.dayCircle,
              day.active && styles.dayCircleActive,
              day.isToday && !day.active && styles.dayCircleToday
            ]}>
              {day.active ? (
                <Flame size={16} color="white" fill="white" />
              ) : (
                <Text style={[styles.dayLabel, day.isToday && { color: colors.primary }]}>{day.label}</Text>
              )}
            </View>
            {day.isToday && <View style={styles.todayDot} />}
          </View>
        ))}
      </View>
    </View>
  );
};

// New Component for Practice Button
const PracticeButton = ({ onPress }: { onPress: () => void }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <TouchableOpacity style={styles.practiceButton} onPress={onPress}>
        <View style={styles.practiceIconCircle}>
            <Code color="white" size={24} />
        </View>
        <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={styles.practiceTitle}>Pratique Agora</Text>
                <View style={{ backgroundColor: 'white', borderRadius: 4, paddingHorizontal: 4, paddingVertical: 2 }}>
                    <Text style={{ color: '#7F5AF0', fontSize: 10, fontFamily: 'SpaceGroteskBold' }}>BETA</Text>
                </View>
            </View>
            <Text style={styles.practiceSubtitle}>Desafios de código rápidos</Text>
        </View>
        <ChevronRight color="white" size={24} />
    </TouchableOpacity>
  );
};

export default function Modules() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = getStyles(colors);
  
  const { data: userProfile } = useUserProfile();
  const { data: references } = useReferences();
  const { data: allUnits, refetch: refetchUnits } = useUnit();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [achievementsEnabled, setAchievementsEnabled] = useState(false);

  // Lazy load achievements after 1 second to prioritize more critical data
  useEffect(() => {
    const timer = setTimeout(() => {
        setAchievementsEnabled(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const onNavigateToPractice = () => {
    router.push("/main/sandbox" as any);
  };

  // Filter languages that the user is interested in
  const userTracks = references?.languages.filter(lang => 
    userProfile?.interestedLanguages?.includes(lang.id)
  ) || [];

  const tracksProgress = useMemo(() => {
    if (!allUnits) return {};
    const stats: Record<string, { total: number; completed: number }> = {};
    
    allUnits.forEach((unit) => {
      // Prioritize languageId for grouping, fallback to language name
      const lang = unit.languageId || unit.language || "unknown"; 
      if (!stats[lang]) {
        stats[lang] = { total: 0, completed: 0 };
      }
      stats[lang].total += 1;
      if (unit.status === "completed") {
        stats[lang].completed += 1;
      }
    });

    return stats;
  }, [allUnits]);

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refetchUnits();
    setIsRefreshing(false);
  }, [refetchUnits]);

  const onNavigateToTrack = (languageId: string, languageName: string) => {
    router.push({
        pathname: "/main/unit-list",
        params: { language: languageId, title: languageName }
    });
  };

  const renderTrack = ({ item }: { item: any }) => {
    const stats = tracksProgress[item.id] || { total: 0, completed: 0 };
    const progress = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

    return (
      <TouchableOpacity
        style={styles.trackCard}
        onPress={() => onNavigateToTrack(item.id, item.name)}
        activeOpacity={0.7}
      >
        <View style={[styles.trackIconContainer, { backgroundColor: item.color + "20" }]}>
            <IconComponent icon={item.icon || "Code"} size={24} color={item.color} />
        </View>
        <View style={styles.trackInfo}>
          <Text style={styles.trackTitle}>{item.name}</Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <View style={{ flex: 1, height: 6, backgroundColor: colors.border, borderRadius: 3, overflow: "hidden" }}>
                <View style={{ width: `${progress}%`, height: "100%", backgroundColor: item.color }} />
            </View>
            <Text style={styles.trackProgressText}>{progress}%</Text>
          </View>
          <Text style={styles.trackSubtitle}>{stats.completed}/{stats.total} módulos</Text>
        </View>
        <ChevronRight color={colors.text} size={20} style={{ opacity: 0.5 }} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FlashList
        data={userTracks}
        renderItem={renderTrack}
        estimatedItemSize={100}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <HeaderComponent />
            <ImpulseCalendar />
            <DailyChallenge />
            <PracticeButton onPress={onNavigateToPractice} />
            <Text style={styles.sectionTitle}>Suas Trilhas</Text>
          </>
        }
        ListFooterComponent={
          <>
            <RecentAchievements enabled={achievementsEnabled} />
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
      fontFamily: "SpaceGroteskBold",
      marginBottom: 12,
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
      fontFamily: "SpaceGroteskBold",
    },
    moduleSubtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 14,
      fontFamily: "InterMedium",
    },
  moduleStatusText: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 12,
      fontFamily: "InterRegular",
    },
    // Track Card
    trackCard: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: colors.border,
    },
    trackInfo: {
        flex: 1,
    },
    trackTitle: {
        color: colors.text,
        fontSize: 18,
        fontFamily: "SpaceGroteskBold",
        marginBottom: 4,
    },
    trackSubtitle: {
        color: colors.text,
        opacity: 0.7,
        fontSize: 14,
        fontFamily: "InterMedium",
    },
    trackProgressText: {
        color: colors.text,
        fontSize: 12,
        fontFamily: "SpaceGroteskBold",
    },
    trackIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 16,
    },
    // Daily Challenge Compact
    dailyChallengeCompact: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 12,
      marginBottom: 20,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: 1,
      borderColor: colors.border,
    },
    dailyChallengeInfo: {
      flex: 1,
    },
    dailyChallengeHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginBottom: 2,
    },
    dailyChallengeTitle: {
      color: colors.text,
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
    },
    dailyChallengeSubtitle: {
      color: colors.text,
      opacity: 0.6,
      fontSize: 13,
      fontFamily: "InterMedium",
    },
    dailyChallengeProgressContainer: {
      alignItems: "flex-end",
      gap: 4,
      width: 100,
    },
    progressBarBackground: {
      height: 6,
      backgroundColor: colors.border,
      borderRadius: 3,
      width: "100%",
      overflow: "hidden",
    },
    progressBarFill: {
      height: "100%",
      backgroundColor: colors.primary,
      borderRadius: 3,
    },
    progressPercent: {
      fontSize: 12,
      fontFamily: "SpaceGroteskBold",
      color: colors.primary,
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
      fontFamily: "InterMedium",
    },
    // Practice Button
    practiceButton: {
        backgroundColor: "#7F5AF0", // Purple
        borderRadius: 20,
        padding: 16,
        marginBottom: 20,
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },
    practiceIconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "rgba(255,255,255,0.2)",
        justifyContent: "center",
        alignItems: "center",
    },
    practiceTitle: {
        fontSize: 18,
        fontFamily: "SpaceGroteskBold",
        color: "white",
    },
    practiceSubtitle: {
        fontSize: 14,
        fontFamily: "InterMedium",
        color: "rgba(255,255,255,0.8)",
    },
    // Impulse Calendar
    impulseContainer: {
      backgroundColor: colors.card,
      borderRadius: 20,
      padding: 16,
      marginBottom: 20,
      borderWidth: 1,
      borderColor: colors.border,
    },
    impulseHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    },
    impulseTitleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    impulseTitle: {
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    impulseCount: {
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
      color: colors.primary,
    },
    calendarRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
    },
    dayColumn: {
      alignItems: "center",
      gap: 4,
    },
    dayCircle: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.background,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
    dayCircleActive: {
      backgroundColor: "#FF9500",
      borderColor: "#FF9500",
    },
    dayCircleToday: {
      borderColor: colors.primary,
      borderWidth: 2,
    },
    dayLabel: {
      fontSize: 12,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
      opacity: 0.5,
    },
    todayDot: {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.primary,
    },
  });
