import { useTheme } from "@react-navigation/native";
import { Flame, ChevronRight, Code, Check } from "lucide-react-native";
import { FlashList } from "@shopify/flash-list";
import React, { useCallback, useState, useMemo } from "react";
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
import { IconComponent } from "@/components/icons/icon.component";
import { Skeleton } from "@/components/ui/skeleton.component";

import { useActivityStats } from "@/hooks/use-activity-stats";
import { useUserProfile } from "@/hooks/use-user-profile";
import { useReferences } from "@/hooks/use-references";
import { useUnit } from "@/hooks/use-unit";
import { useImpulse } from "@/hooks/use-impulse";

const DailySummary = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: activityStats, isLoading: isStatsLoading } = useActivityStats();
  const { data: impulse, isLoading: isImpulseLoading } = useImpulse();

  const weekDays = ["D", "S", "T", "Q", "Q", "S", "S"];
  const today = new Date().getDay();
  const displayDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
        const dayIdx = (today - (6 - i) + 7) % 7;
        return {
          label: weekDays[dayIdx],
          active: impulse?.streakHistory ? impulse.streakHistory[i] : false,
          isToday: i === 6
        };
      });
  }, [impulse, today]);

  if (isStatsLoading || isImpulseLoading) {
    return <Skeleton width="100%" height={120} borderRadius={24} style={{ marginBottom: 20 }} />;
  }

  const completed = activityStats?.dailyChallenge?.completed ?? 0;
  const goal = activityStats?.dailyChallenge?.goal ?? 3;
  const progress = Math.min(100, Math.round((completed / goal) * 100));

  return (
    <View style={styles.summaryContainer}>
      <View style={styles.summaryTop}>
        <View style={styles.summaryMainInfo}>
          <View style={styles.streakIndicator}>
            <Flame color="#FF9500" size={20} fill="#FF9500" />
            <Text style={styles.streakText}>{impulse?.currentStreak || 0} dias</Text>
          </View>
          <View style={styles.summaryDividerVertical} />
          <View style={styles.challengeContainer}>
            <Text style={styles.summaryLabel}>Desafio Diário</Text>
            <View style={styles.miniProgressRow}>
              <View style={styles.miniProgressBarBg}>
                <View style={[styles.miniProgressBarFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.miniProgressText}>{completed}/{goal}</Text>
            </View>
          </View>
        </View>
      </View>
      
      <View style={styles.summaryDivider} />
      
      <View style={styles.miniCalendarRow}>
        {displayDays.map((day, index) => (
          <View key={index} style={styles.miniDayColumn}>
            <View style={[
              styles.miniDayDot,
              day.active && styles.miniDayDotActive,
              day.isToday && !day.active && styles.miniDayDotToday
            ]}>
              {day.active && <Check size={10} color="white" strokeWidth={3} />}
            </View>
            <Text style={[styles.miniDayLabel, day.isToday && { color: colors.primary, fontFamily: 'SpaceGroteskBold' }]}>
              {day.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const PracticeButton = ({ onPress }: { onPress: () => void }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  return (
    <TouchableOpacity style={styles.practiceButton} onPress={onPress} activeOpacity={0.8}>
        <View style={styles.practiceIconCircle}>
            <Code color="white" size={24} />
        </View>
        <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={styles.practiceTitle}>Pratique Agora</Text>
                <View style={{ backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 4, paddingHorizontal: 4, paddingVertical: 2 }}>
                    <Text style={{ color: 'white', fontSize: 10, fontFamily: 'SpaceGroteskBold' }}>BETA</Text>
                </View>
            </View>
            <Text style={styles.practiceSubtitle}>Desafios de código rápidos</Text>
        </View>
        <ChevronRight color="white" size={24} opacity={0.8} />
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

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refetchUnits();
    setIsRefreshing(false);
  }, [refetchUnits]);

  const userTracks = useMemo(() => references?.languages.filter(lang => userProfile?.interestedLanguages?.includes(lang.id)) || [], [references, userProfile]);
  
  const tracksProgress = useMemo(() => {
    if (!allUnits) return {};
    const stats: Record<string, { total: number; completed: number }> = {};
    allUnits.forEach((unit) => {
      const lang = unit.languageId || unit.language || "unknown"; 
      if (!stats[lang]) stats[lang] = { total: 0, completed: 0 };
      stats[lang].total += 1;
      if (unit.status === "completed") stats[lang].completed += 1;
    });
    return stats;
  }, [allUnits]);

  const renderTrack = ({ item }: { item: any }) => {
    const stats = tracksProgress[item.id] || { total: 0, completed: 0 };
    const progress = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
    return (
      <TouchableOpacity 
        style={styles.trackCard} 
        onPress={() => router.navigate({ pathname: "/main/unit-list", params: { language: item.id, title: item.name } })} 
        activeOpacity={0.7}
      >
        <View style={[styles.trackIconContainer, { backgroundColor: item.color + "15" }]}>
            <IconComponent icon={item.icon || "Code"} size={26} color={item.color} />
        </View>
        <View style={styles.trackInfo}>
          <Text style={styles.trackTitle}>{item.name}</Text>
          <View style={styles.progressBarContainer}>
            <View style={{ flex: 1, height: 6, backgroundColor: colors.border, borderRadius: 3, overflow: "hidden" }}>
                <View style={{ width: `${progress}%`, height: "100%", backgroundColor: item.color }} />
            </View>
            <Text style={styles.trackProgressText}>{progress}%</Text>
          </View>
          <Text style={styles.trackSubtitle}>{stats.completed}/{stats.total} módulos finalizados</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FlashList
        data={userTracks}
        renderItem={renderTrack}
        estimatedItemSize={120}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <HeaderComponent />
            <DailySummary />
            {/* <PracticeButton onPress={() => router.navigate("/main/sandbox" as any)} /> */}
            <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionTitle}>Suas Trilhas</Text>
                <TouchableOpacity onPress={() => router.navigate("/main/unit-history" as any)}>
                    <Text style={styles.seeAllText}>Histórico</Text>
                </TouchableOpacity>
            </View>
          </>
        }
        ListFooterComponent={<View style={{ height: 40 }} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      />
    </SafeAreaView>
  );
}

const getStyles = (colors: Record<string, any>) => StyleSheet.create({
    listContainer: { paddingHorizontal: 20, paddingBottom: 40 },
    sectionTitle: { color: colors.text, fontSize: 20, fontFamily: "SpaceGroteskBold" },
    sectionHeaderRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16, marginTop: 8 },
    seeAllText: { color: colors.primary, fontSize: 14, fontFamily: "InterMedium" },
    trackCard: { backgroundColor: colors.card, borderRadius: 24, padding: 16, marginBottom: 12, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: colors.border },
    trackInfo: { flex: 1 },
    trackTitle: { color: colors.text, fontSize: 18, fontFamily: "SpaceGroteskBold", marginBottom: 6 },
    trackSubtitle: { color: colors.text, opacity: 0.5, fontSize: 13, fontFamily: "InterMedium" },
    trackProgressText: { color: colors.text, fontSize: 12, fontFamily: "SpaceGroteskBold", width: 35, textAlign: "right" },
    trackIconContainer: { width: 56, height: 56, borderRadius: 18, justifyContent: "center", alignItems: "center", marginRight: 16 },
    summaryContainer: { backgroundColor: colors.card, borderRadius: 24, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: colors.border },
    summaryTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
    summaryMainInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    summaryDividerVertical: { width: 1, height: 40, backgroundColor: colors.border, marginHorizontal: 20, opacity: 0.3 },
    streakIndicator: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    streakText: { fontSize: 18, fontFamily: "SpaceGroteskBold", color: "#FF9500" },
    challengeContainer: { flex: 1 },
    summaryLabel: { fontSize: 12, fontFamily: "InterMedium", color: colors.text, opacity: 0.6, marginBottom: 4, textTransform: 'uppercase' },
    miniProgressRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    miniProgressBarBg: { flex: 1, height: 6, backgroundColor: colors.border, borderRadius: 3, overflow: 'hidden' },
    miniProgressBarFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 3 },
    miniProgressText: { fontSize: 12, fontFamily: "SpaceGroteskBold", color: colors.text },
    summaryDivider: { height: 1, backgroundColor: colors.border, marginVertical: 12, opacity: 0.5 },
    miniCalendarRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    miniDayColumn: { alignItems: 'center', gap: 6 },
    miniDayDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.border, justifyContent: 'center', alignItems: 'center' },
    miniDayDotActive: { backgroundColor: "#FF9500" },
    miniDayDotToday: { borderWidth: 2, borderColor: colors.primary, backgroundColor: 'transparent' },
    miniDayLabel: { fontSize: 10, fontFamily: "InterMedium", color: colors.text, opacity: 0.5 },
    practiceButton: { backgroundColor: "#7F5AF0", borderRadius: 24, padding: 16, marginBottom: 20, flexDirection: "row", alignItems: "center", gap: 16 },
    practiceIconCircle: { width: 40, height: 40, borderRadius: 12, backgroundColor: "rgba(255,255,255,0.2)", justifyContent: "center", alignItems: "center" },
    practiceTitle: { fontSize: 16, fontFamily: "SpaceGroteskBold", color: "white" },
    practiceSubtitle: { fontSize: 13, fontFamily: "InterMedium", color: "rgba(255,255,255,0.7)" },
    progressBarContainer: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 },
});
