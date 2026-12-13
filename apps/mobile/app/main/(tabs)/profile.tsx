import React from "react";
import { useTheme } from "expo-router";
import { Bell, Code, Coins, History, LogOut, Search, Star, Target, TrendingUp, Trophy, Users, ChevronRight } from "lucide-react-native";
import {
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Linking,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useRouter } from "expo-router";

import { IconComponent } from "@/components/icons/icon.component";
import { AppBackground } from "@/components/ui/app-background.component";
import { ProfileSkeleton } from "@/components/ui/profile-skeleton.component";
import { ProgressComponent } from "@/components/ui/progress.component";

import { useActivityStats } from "@/hooks/use-activity-stats";
import { useAuth } from "@/hooks/use-auth";
import { GamifiedAvatar } from "@/components/ui/gamified-avatar.component";
import { useUserAchievements } from "@/hooks/use-user-achievements";
import { useUserProfile } from "@/hooks/use-user-profile";
import { useReferences } from "@/hooks/use-references";
import { useImpulse } from "@/hooks/use-impulse";
import { Flame } from "lucide-react-native";
import {
  useFriends,
  useFriendsRanking,
  usePendingRequests,
} from "@/hooks/use-friendship";

// unused width removed

const StatCard = ({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: any;
  label: string;
  value: string | number;
  color: string;
}) => {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);

  return (
    <View style={styles.statCard}>
      <View style={[styles.statIconContainer, { backgroundColor: color }]}>
        <Icon color="white" size={20} />
      </View>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
};

const DailyGoal = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: activityStats } = useActivityStats();

  const current = activityStats?.dailyXp || 0;
  const goal = activityStats?.dailyGoal || 100;
  const progress = Math.min((current / goal) * 100, 100);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Target color={colors.primary} size={20} />
        <Text style={styles.sectionTitle}>Meta Diária</Text>
      </View>
      <Text style={styles.goalText}>
        {current} / {goal} XP hoje
      </Text>
      <ProgressComponent value={progress} />
    </View>
  );
};

const DailyStreak = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: impulse } = useImpulse();
  
  const currentStreak = impulse?.currentStreak ?? 0;
  const streakHistory = impulse?.streakHistory ?? [false, false, false, false, false, false, false];
  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S']; // Optional days labels

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Flame color="#FF9500" size={20} fill="#FF9500" />
        <Text style={styles.sectionTitle}>Ofensiva</Text>
      </View>
      
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6, marginBottom: 16 }}>
        <Text style={{ fontSize: 32, fontFamily: "SpaceGroteskBold", color: colors.text, lineHeight: 36 }}>
            {currentStreak}
        </Text>
        <Text style={{ fontSize: 16, fontFamily: "InterMedium", color: colors.text, opacity: 0.6, marginBottom: 4 }}>
            dias seguidos
        </Text>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
          {streakHistory.map((isActive, idx) => (
              <View key={idx} style={{ alignItems: 'center', gap: 8 }}>
                  <View style={{ 
                      width: 28, 
                      height: 28, 
                      borderRadius: 14, 
                      backgroundColor: isActive ? "#FF9500" : colors.border,
                      justifyContent: 'center',
                      alignItems: 'center'
                  }}>
                      {isActive && <Flame color="#FFF" size={14} fill="#FFF" />}
                  </View>
                  <Text style={{ fontSize: 10, fontFamily: "SpaceGroteskBold", color: colors.text, opacity: isActive ? 1 : 0.4 }}>
                      {daysOfWeek[idx]}
                  </Text>
              </View>
          ))}
      </View>
    </View>
  );
};

const WeeklyActivity = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data: activityStats } = useActivityStats();

  const weekData = activityStats?.weeklyActivity || [];
  const maxXp = Math.max(...weekData.map((d) => d.xp), 1);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <TrendingUp color={colors.primary} size={20} />
        <Text style={styles.sectionTitle}>Atividade Semanal</Text>
      </View>
      <View style={styles.chartContainer}>
        {weekData.map((item, index) => (
          <View key={index} style={styles.barContainer}>
            <View style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${(item.xp / maxXp) * 100}%`,
                    backgroundColor:
                      item.xp > 0 ? colors.primary : colors.border,
                  },
                ]}
              />
            </View>
            <Text style={styles.barLabel}>{item.day}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const LEVEL_THRESHOLDS: Record<number, number> = {
  1: 100,
  2: 300,
  3: 700,
  4: 1500,
  5: 3000,
  6: 5000,
  7: 8000,
  8: 12000,
  9: 20000,
};

export default function ProfileScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { data: profile, isLoading, refetch: refetchProfile } = useUserProfile();
  const { refetch: refetchStats } = useActivityStats();
  const { data: achievements, refetch: refetchAchievements } = useUserAchievements();
  const { data: references } = useReferences();
  const { data: friends, refetch: refetchFriends } = useFriends();
  const { data: pendingRequests, refetch: refetchPendingRequests } = usePendingRequests();
  const { data: friendsRanking, refetch: refetchFriendsRanking } = useFriendsRanking();
  const { signOut } = useAuth();

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([
      refetchProfile(),
      refetchStats(),
      refetchAchievements(),
      refetchFriends(),
      refetchPendingRequests(),
      refetchFriendsRanking(),
    ]);
    setRefreshing(false);
  }, [
    refetchProfile,
    refetchStats,
    refetchAchievements,
    refetchFriends,
    refetchPendingRequests,
    refetchFriendsRanking,
  ]);

  if (isLoading || !profile) {
    return (
      <AppBackground>
      <SafeAreaView style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: 130 + insets.bottom }]}
          showsVerticalScrollIndicator={false}
        >
            <View style={{ marginTop: 20 }}>
                <ProfileSkeleton />
            </View>
        </ScrollView>
      </SafeAreaView>
      </AppBackground>
    );
  }

  const nextLevelXp = profile.nextLevelXp || LEVEL_THRESHOLDS[profile.level] || 100;
  const progressPercent = Math.min(100, (profile.xp / nextLevelXp) * 100);
  const currentFriendRank = friendsRanking?.find((item) => item.isCurrentUser);

  return (
    <AppBackground>
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      >
        <View style={styles.profileHeader}>
          <GamifiedAvatar
            uri={profile.profilePicture}
            size={82}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{profile.name}</Text>
            {profile.username && (
              <Text style={styles.username}>@{profile.username}</Text>
            )}

            {profile.leagueTitle && (
              <View style={styles.leagueBadge}>
                <Trophy size={14} color="#FFD700" />
                <Text style={styles.leagueText}>{profile.leagueTitle}</Text>
              </View>
            )}

            {profile.bio && <Text style={styles.bio}>{profile.bio}</Text>}
          </View>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => router.push("/main/edit-profile")}
          >
            <Text style={styles.editButtonText}>Editar</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.groupTitle}>Resumo</Text>
        <View style={styles.levelContainer}>
            <View style={styles.levelHeader}>
                <Text style={styles.levelText}>Nível {profile.level}</Text>
                <Text style={styles.xpText}>{profile.xp} / {nextLevelXp} XP</Text>
            </View>
            <View style={styles.progressBarBg}>
                <View 
                    style={[
                        styles.progressBarFill, 
                        { width: `${progressPercent}%` }
                    ]} 
                />
            </View>
            <Text style={styles.xpLeftText}>
                Faltam {Math.max(0, nextLevelXp - profile.xp)} XP para o próximo nível
            </Text>
        </View>

        <View style={styles.statsContainer}>
          <StatCard
            icon={Star}
            label="Estrelas"
            value={profile.stars}
            color="#FFD700"
          />
          <StatCard
            icon={Trophy}
            label="Conquistas"
            value={achievements?.length || 0}
            color="#7F5AF0"
          />
          <StatCard
            icon={Coins}
            label="Bits"
            value={profile.points || 0}
            color="#F59E0B"
          />
        </View>

        <Text style={styles.groupTitle}>Social</Text>
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { justifyContent: "space-between" }]}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Users color={colors.primary} size={20} />
              <Text style={styles.sectionTitle}>Amigos</Text>
            </View>
            <TouchableOpacity
              onPress={() =>
                router.push({ pathname: "/main/friends", params: { tab: "friends" } })
              }
            >
              <Text style={{ color: colors.primary, fontFamily: "SpaceGroteskBold", fontSize: 14 }}>
                Abrir
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.friendsStatsRow}>
            <View style={styles.friendsStatBox}>
              <Text style={styles.friendsStatValue}>{friends?.length || 0}</Text>
              <Text style={styles.friendsStatLabel}>amigos</Text>
            </View>
            <View style={styles.friendsStatBox}>
              <Text style={styles.friendsStatValue}>{pendingRequests?.length || 0}</Text>
              <Text style={styles.friendsStatLabel}>convites</Text>
            </View>
            <View style={styles.friendsStatBox}>
              <Text style={styles.friendsStatValue}>
                {currentFriendRank ? `#${currentFriendRank.rank}` : "--"}
              </Text>
              <Text style={styles.friendsStatLabel}>ranking</Text>
            </View>
          </View>

          <View style={styles.friendsActionsRow}>
            <TouchableOpacity
              style={styles.friendsAction}
              onPress={() =>
                router.push({ pathname: "/main/friends", params: { tab: "add" } })
              }
            >
              <Search color={colors.primary} size={18} />
              <Text style={styles.friendsActionText}>Buscar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.friendsAction}
              onPress={() =>
                router.push({ pathname: "/main/friends", params: { tab: "requests" } })
              }
            >
              <Bell color={colors.primary} size={18} />
              <Text style={styles.friendsActionText}>Convites</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.friendsAction}
              onPress={() =>
                router.push({ pathname: "/main/friends", params: { tab: "ranking" } })
              }
            >
              <Trophy color={colors.primary} size={18} />
              <Text style={styles.friendsActionText}>Ranking</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.groupTitle}>Progresso</Text>
        <DailyStreak />

        <DailyGoal />

        <WeeklyActivity />

        <Text style={styles.groupTitle}>Aprendizado</Text>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Code color={colors.primary} size={20} />
            <Text style={styles.sectionTitle}>Linguagens de Interesse</Text>
          </View>
          <View style={styles.languagesContainer}>
            {profile.interestedLanguages && profile.interestedLanguages.length > 0 ? (
              profile.interestedLanguages.map((langId: string, index: number) => {
                const langDetails = references?.languages.find(l => l.id === langId);
                // If language not found in references, we could show ID or nothing. Let's show ID as fallback or nothing.
                if (!langDetails) return null;

                return (
                  <View key={index} style={[styles.languageBadge, { borderColor: langDetails.color, backgroundColor: langDetails.color + "10", flexDirection: "row", alignItems: "center", gap: 6 }]}>
                    <IconComponent icon={langDetails.icon || "Code"} size={14} color={langDetails.color} />
                    <Text style={[styles.languageText, { color: langDetails.color }]}>{langDetails.name}</Text>
                  </View>
                );
              })
            ) : (
              <Text style={styles.emptyText}>Nenhuma linguagem selecionada.</Text>
            )}
          </View>
        </View>

        <TouchableOpacity
          style={styles.historyButton}
          onPress={() => router.push("/main/unit-history")}
        >
          <History color={colors.text} size={20} />
          <Text style={styles.historyButtonText}>Histórico de Unidades</Text>
          <ChevronRight color={colors.text} size={20} style={{ marginLeft: "auto" }} />
        </TouchableOpacity>

        <Text style={styles.groupTitle}>Coleção</Text>
        <View style={styles.section}>
            <View style={[styles.sectionHeader, { justifyContent: "space-between" }]}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <Trophy color={colors.primary} size={20} />
                    <Text style={styles.sectionTitle}>Conquistas</Text>
                </View>
                <TouchableOpacity onPress={() => router.push("/main/achievements")}>
                    <Text style={{ color: colors.primary, fontFamily: "SpaceGroteskBold", fontSize: 14 }}>Ver Todas</Text>
                </TouchableOpacity>
            </View>

            {achievements && achievements.length > 0 ? (
                <View style={styles.achievementsGrid}>
                {achievements.slice(0, 6).map((achievement, index) => (
                    <View key={index} style={styles.achievementCard}>
                    <View style={styles.achievementIconContainer}>
                        <IconComponent icon={achievement.icon} color="#FFD700" size={24} />
                    </View>
                    <Text style={styles.achievementLabel} numberOfLines={2}>{achievement.name}</Text>
                    </View>
                ))}
                </View>
            ) : (
                <Text style={styles.emptyText}>
                Nenhuma conquista desbloqueada ainda.
                </Text>
            )}
        </View>
        <Text style={styles.groupTitle}>Conta</Text>
        <View style={styles.accountSection}>
          <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
            <LogOut color={colors.text} size={20} style={{ opacity: 0.7 }} />
            <Text style={styles.logoutText}>Sair</Text>
          </TouchableOpacity>

          <View style={styles.creditsContainer}>
            <Text style={styles.creditsText}>
              Efeitos Sonoros por{" "}
              <Text 
                style={styles.linkText} 
                onPress={() => Linking.openURL("https://pixabay.com/pt/users/freesound_community-46691455")}
              >
                freesound_community
              </Text>{" "}
              criados no{" "}
              <Text 
                style={styles.linkText} 
                onPress={() => Linking.openURL("https://pixabay.com/")}
              >
                Pixabay
              </Text>
            </Text>
            <Text style={[styles.creditsText, { marginTop: 2, fontSize: 8 }]}>IDs: 46134, 43894, 6081, 39660</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
    </AppBackground>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "transparent",
    },
    scrollView: {
      flex: 1,
      marginBottom: 20,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingBottom: 120,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    loadingText: {
      color: colors.text,
      fontSize: 16,
    },
    profileHeader: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 18,
      gap: 14,
    },
    profileInfo: {
      flex: 1,
      minWidth: 0,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors.border,
    },
    name: {
      fontSize: 24,
      lineHeight: 28,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    username: {
      fontSize: 16,
      color: colors.text,
      opacity: 0.7,
      fontFamily: "InterMedium",
    },
    bio: {
      fontSize: 14,
      color: colors.text,
      opacity: 0.6,
      marginTop: 4,
      fontFamily: "InterRegular",
    },
    editButton: {
      paddingHorizontal: 14,
      paddingVertical: 9,
      backgroundColor: colors.primary,
      borderRadius: 8,
    },
    editButtonText: {
      color: "white",
      fontSize: 14,
      fontFamily: "SpaceGroteskBold",
    },
    logoutButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginTop: 16,
      padding: 8,
    },
    logoutText: {
      fontSize: 14,
      color: colors.text,
      opacity: 0.7,
      fontFamily: "InterMedium",
    },
    statsContainer: {
      flexDirection: "row",
      gap: 12,
      marginBottom: 16,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.surface || colors.card,
      borderRadius: 8,
      padding: 16,
      alignItems: "center",
      gap: 8,
    },
    statIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
    },
    statLabel: {
      fontSize: 12,
      color: colors.text,
      opacity: 0.7,
      fontFamily: "InterMedium",
    },
    statValue: {
      fontSize: 24,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    groupTitle: {
      color: colors.accent || colors.primary,
      fontSize: 12,
      fontFamily: "SpaceGroteskBold",
      textTransform: "uppercase",
      letterSpacing: 0,
      marginBottom: 8,
      marginTop: 4,
    },
    friendsStatsRow: {
      flexDirection: "row",
      gap: 10,
      marginBottom: 12,
    },
    friendsStatBox: {
      flex: 1,
      minHeight: 62,
      borderRadius: 8,
      backgroundColor: String(colors.background) + "99",
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    friendsStatValue: {
      color: colors.accent || colors.primary,
      fontSize: 20,
      fontFamily: "SpaceGroteskBold",
    },
    friendsStatLabel: {
      color: colors.mutedText || colors.text,
      fontSize: 11,
      fontFamily: "InterMedium",
      marginTop: 2,
    },
    friendsActionsRow: {
      flexDirection: "row",
      gap: 10,
    },
    friendsAction: {
      flex: 1,
      minHeight: 48,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
      backgroundColor: String(colors.primary) + "12",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: 6,
    },
    friendsActionText: {
      color: colors.text,
      fontSize: 12,
      fontFamily: "SpaceGroteskBold",
    },
    section: {
      backgroundColor: colors.surface || colors.card,
      borderRadius: 8,
      padding: 16,
      marginBottom: 16,
    },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginBottom: 12,
    },
    sectionTitle: {
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    goalText: {
      fontSize: 14,
      color: colors.text,
      marginBottom: 8,
      fontFamily: "InterMedium",
    },
    chartContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
      height: 120,
      marginTop: 8,
    },
    barContainer: {
      flex: 1,
      alignItems: "center",
      gap: 4,
    },
    barWrapper: {
      flex: 1,
      width: "70%",
      justifyContent: "flex-end",
    },
    bar: {
      width: "100%",
      borderRadius: 4,
      minHeight: 4,
    },
    barLabel: {
      fontSize: 10,
      color: colors.text,
      opacity: 0.6,
      fontFamily: "InterRegular",
    },
    achievementsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
    },
    achievementCard: {
      width: "31%",
      aspectRatio: 1,
      backgroundColor: colors.surface || colors.card,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
      justifyContent: "center",
      alignItems: "center",
      padding: 10,
      marginBottom: 12,
    },
    achievementIconContainer: {
      width: 46,
      height: 46,
      borderRadius: 8,
      backgroundColor: "#FFD70015",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 10,
    },
    achievementLocked: {
      borderColor: colors.grid || colors.border,
      opacity: 0.5,
    },
    achievementLabel: {
      fontSize: 10,
      color: colors.text,
      textAlign: "center",
      lineHeight: 12,
      fontFamily: "InterMedium",
    },
    emptyText: {
      color: colors.text,
      opacity: 0.5,
      textAlign: "center",
      fontSize: 14,
      padding: 20,
      fontFamily: "InterRegular",
    },
    languagesContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
    },
    languageBadge: {
      backgroundColor: colors.surface || colors.card,
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 6,
    },
    languageText: {
      color: colors.text,
      fontSize: 12,
      fontFamily: "InterMedium",
    },
    historyButton: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface || colors.card,
      padding: 16,
      borderRadius: 8,
      marginBottom: 20,
      gap: 12,
    },
    historyButtonText: {
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    leagueBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      backgroundColor: colors.surface || colors.card,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 8,
      marginTop: 8,
      borderWidth: 1,
      borderColor: "#FFD700",
      alignSelf: "flex-start",
    },
    leagueText: {
      fontSize: 12,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    levelContainer: {
        backgroundColor: colors.surface || colors.card,
        borderRadius: 8,
        padding: 16,
        marginBottom: 20,
    },
    levelHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
        alignItems: "center",
    },
    levelText: {
        fontSize: 16,
        fontFamily: "SpaceGroteskBold",
        color: colors.text,
    },
    xpText: {
        fontSize: 12,
        color: colors.text,
        opacity: 0.7,
        fontFamily: "InterMedium",
    },
    progressBarBg: {
        height: 12,
        backgroundColor: colors.border,
        borderRadius: 6,
        overflow: "hidden",
    },
    progressBarFill: {
        height: "100%",
        backgroundColor: "#2CB67D",
        borderRadius: 6,
    },
    xpLeftText: {
        marginTop: 8,
        fontSize: 12,
        color: colors.text,
        opacity: 0.6,
        textAlign: "center",
        fontFamily: "InterRegular",
    },
    creditsContainer: {
      marginTop: 16,
      alignItems: "center",
      width: "100%",
    },
    accountSection: {
      flex: 1,
      alignItems: "center",
      marginBottom: 30,
      backgroundColor: colors.surface || colors.card,
      borderRadius: 8,
      padding: 16,
    },
    creditsText: {
      fontSize: 10,
      color: colors.text,
      opacity: 0.3,
      textAlign: "center",
      fontFamily: "InterRegular",
    },
    linkText: {
      textDecorationLine: "underline",
    },
  });
