import { useTheme } from "expo-router";
import { AlertTriangle, CheckCircle, Clock, TrendingUp, Trophy, Users } from "lucide-react-native";
import { useCallback, useState, useEffect } from "react";
import * as Haptics from "expo-haptics";
import {
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FlashList } from "@shopify/flash-list";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { GamifiedAvatar, getAvatarUrl } from "@/components/ui/gamified-avatar.component";
import { Image } from "expo-image";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import { RankingSkeleton } from "@/components/ui/ranking-skeleton.component";
import { AppBackground } from "@/components/ui/app-background.component";

import {
  LeaderboardEntry,
  LeaderboardResponse,
  useLeaderboard,
} from "@/hooks/use-leaderboard";

import { useGlobalRanking, GlobalLeaderboardEntry } from "@/hooks/use-global-ranking";
import { useSounds } from "@/contexts/sound.context";

const RankingStatusBanner = ({ data }: { data: LeaderboardResponse }) => {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);

  const user = data.ranking.find((r) => r.rank === data.userRank);

  if (!user) return null;

  let message = "";
  let subMessage = "";
  let type: "success" | "warning" | "danger" | "info" = "info";
  let Icon = TrendingUp;

  const xpNeeded =
    data.nextLeagueMinXp !== undefined && data.userTotalXp !== undefined
      ? Math.max(0, data.nextLeagueMinXp - data.userTotalXp)
      : 0;

  if (data.promotionCutoff > 0) {
    if (user.rank <= data.promotionCutoff) {
        if (xpNeeded > 0) {
            type = "warning";
            Icon = AlertTriangle;
            message = "Falta XP para garantir a promoção!";
            subMessage = `Você tem a posição, mas precisa de +${xpNeeded} XP Total.`;
        } else {
            type = "success";
            Icon = CheckCircle;
            message = "Você está na zona de promoção!";
            const firstOut = data.ranking.find((r) => r.rank === data.promotionCutoff + 1);
            if (firstOut) {
                const diff = user.xp - firstOut.xp;
                subMessage = `${diff} XP à frente da zona de corte.`;
            }
        }
    } else {
      const target = data.ranking.find((r) => r.rank === data.promotionCutoff);
      if (target) {
        const diff = target.xp - user.xp;
        type = "info";
        Icon = TrendingUp;
        if (xpNeeded > 0) {
           message = "Suba no Ranking e ganhe XP!";
           subMessage = `Faltam ${diff + 1} XP no Ranking e ${xpNeeded} XP Total.`;
        } else {
           message = `Faltam ${diff + 1} XP para subir de rank!`; 
           subMessage = "Entre no Top 5 para ser promovido.";
        }
      }
    }
  }

  if (type !== "success" && type !== "warning" && data.demotionCutoff > 0) {
    if (user.rank > data.demotionCutoff) {
      const target = data.ranking.find((r) => r.rank === data.demotionCutoff);
      if (target) {
        const diff = target.xp - user.xp;
        message = "Zona de Rebaixamento!";
        subMessage = `Ganhe ${diff + 1} XP para se salvar.`;
        type = "danger";
        Icon = AlertTriangle;
      }
    }
  }

  const getColors = () => {
    switch (type) {
      case "success": return { bg: String(colors.success || colors.primary) + "20", border: colors.success || colors.primary, text: colors.success || colors.primary };
      case "warning": return { bg: String(colors.warning || colors.accent) + "20", border: colors.warning || colors.accent, text: colors.warning || colors.accent };
      case "danger": return { bg: String(colors.danger || colors.notification) + "20", border: colors.danger || colors.notification, text: colors.danger || colors.notification };
      default: return { bg: colors.surface || colors.card, border: colors.primary, text: colors.text };
    }
  };

  const theme = getColors();

  return (
    <View style={[styles.statusBanner, { backgroundColor: theme.bg, borderColor: theme.border }]}>
      <View style={[styles.statusIconContainer, { backgroundColor: type === 'info' ? colors.primary : theme.text }]}>
        <Icon size={20} color="white" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.statusTitle, { color: theme.text }]}>{message}</Text>
        {!!subMessage && <Text style={styles.statusSubtitle}>{subMessage}</Text>}
      </View>
    </View>
  );
};

const LeagueBanner = ({ league, seasonEndsAt }: { league: string; seasonEndsAt: string; }) => {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);
  const endDate = new Date(seasonEndsAt);
  const now = new Date();
  const diffTime = Math.max(0, endDate.getTime() - now.getTime());
  const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <LinearGradient colors={[String(colors.glow || colors.primary), String(colors.success || colors.primary)]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.leagueBanner}>
      <View style={styles.leagueInfo}>
        <Trophy color="white" size={32} />
        <View>
          <Text style={styles.leagueLabel}>Liga Atual</Text>
          <Text style={styles.leagueName}>{league}</Text>
        </View>
      </View>
      <View style={styles.seasonInfo}>
        <Clock color="white" size={16} />
        <Text style={styles.seasonText}>{daysLeft} {daysLeft === 1 ? "dia restante" : "dias restantes"}</Text>
      </View>
    </LinearGradient>
  );
};

const RankingItem = ({ item, isCurrentUser, promotionCutoff, demotionCutoff, onPress }: { item: LeaderboardEntry; isCurrentUser: boolean; promotionCutoff?: number; demotionCutoff?: number; onPress: () => void; }) => {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);
  const isPromoting = Boolean(promotionCutoff && item.rank <= promotionCutoff);
  const isDemoting = Boolean(demotionCutoff && item.rank > demotionCutoff);

  return (
    <View>
      <TouchableOpacity
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPress();
        }}
        activeOpacity={0.7}
        style={[styles.rankingItem, isCurrentUser && styles.rankingItemCurrentUser, isPromoting && styles.rankingItemPromoting, isDemoting && styles.rankingItemDemoting]}
      >
        <View style={[styles.rankBadge, isCurrentUser && styles.rankBadgeActive]}>
          <Text style={[styles.rankNumber, isCurrentUser && styles.textHighlight]}>
            #{item.rank}
          </Text>
        </View>
        <GamifiedAvatar uri={item.profilePicture} size={40} />
        <View style={styles.userInfo}>
          <Text style={[styles.userName, isCurrentUser && styles.textHighlight]}>{item.name}</Text>
          <Text style={styles.userXp}>{item.xp} XP</Text>
        </View>
        {item.rank <= 3 && <Trophy size={20} color={item.rank === 1 ? colors.accent || "#FFD700" : item.rank === 2 ? colors.mutedText || "#C0C0C0" : "#CD7F32"} />}
      </TouchableOpacity>
    </View>
  );
};

export default function RankingScreen() {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);
  const router = useRouter();
  const { data: leagueData, refetch: refetchLeague, isLoading: isLoadingLeague } = useLeaderboard();
  const { data: globalData, refetch: refetchGlobal, isLoading: isLoadingGlobal } = useGlobalRanking();
  const insets = useSafeAreaInsets();
  const { playSound } = useSounds();
  
  const [rankingMode, setRankingMode] = useState<"league" | "global">("league");
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    if (rankingMode === "league") await refetchLeague();
    else await refetchGlobal();
    setRefreshing(false);
  }, [refetchLeague, refetchGlobal, rankingMode]);

  useEffect(() => {
    if (leagueData?.ranking) {
      const urls = leagueData.ranking
        .map(u => u.profilePicture ? getAvatarUrl(u.profilePicture) : null)
        .filter((url): url is string => !!url);
      Image.prefetch(urls);
    }
    if (globalData) {
      const urls = globalData
        .map(u => u.profilePicture ? getAvatarUrl(u.profilePicture) : null)
        .filter((url): url is string => !!url);
      Image.prefetch(urls);
    }
  }, [leagueData, globalData]);

  const isLoading = rankingMode === "league" ? isLoadingLeague : isLoadingGlobal;
  const currentData = (rankingMode === "league" ? leagueData?.ranking : globalData) || [];
  const podiumData = currentData.slice(0, 3);
  const listData = currentData.slice(3);

  const openProfile = (item: any) => {
    const userId = rankingMode === "league" ? item.userId : item.userId;
    if (!userId) return;
    playSound("click");
    router.push(`/main/friend-profile/${userId}`);
  };

  return (
    <AppBackground>
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <FlashList
          data={listData as any}
          keyExtractor={(item: any) => (rankingMode === "league" ? item.rank.toString() : item.userId)}
          renderItem={({ item }) => {
            if (rankingMode === "league") {
              const leagueItem = item as any;
              return (
                <View>
                  {!!leagueData?.promotionCutoff && leagueItem.rank === leagueData.promotionCutoff + 1 && (
                    <View style={styles.zoneDivider}>
                      <Text style={styles.zoneText}>Zona de Promoção</Text>
                      <View style={styles.zoneLine} />
                    </View>
                  )}
                  {!!leagueData?.demotionCutoff && leagueItem.rank === leagueData.demotionCutoff + 1 && (
                    <View style={styles.zoneDivider}>
                      <Text style={[styles.zoneText, { color: "#ff5e3a" }]}>Zona de Rebaixamento</Text>
                      <View style={[styles.zoneLine, { backgroundColor: "#ff5e3a" }]} />
                    </View>
                  )}
                  <RankingItem
                    item={leagueItem}
                    isCurrentUser={leagueItem.rank === leagueData?.userRank}
                    promotionCutoff={leagueData?.promotionCutoff}
                    demotionCutoff={leagueData?.demotionCutoff}
                    onPress={() => {
                        openProfile(leagueItem);
                    }}
                  />
                </View>
              );
            } else {
              const globalItem = item as GlobalLeaderboardEntry;
              return (
                <View>
                  <TouchableOpacity
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      openProfile(globalItem);
                    }}
                    activeOpacity={0.7}
                    style={[styles.rankingItem, globalItem.isCurrentUser && styles.rankingItemCurrentUser]}
                  >
                    <View style={[styles.rankBadge, globalItem.isCurrentUser && styles.rankBadgeActive]}>
                      <Text style={[styles.rankNumber, globalItem.isCurrentUser && styles.textHighlight]}>
                        #{globalItem.rank}
                      </Text>
                    </View>
                    <GamifiedAvatar uri={globalItem.profilePicture ?? undefined} size={40} />
                    <View style={styles.userInfo}>
                      <Text style={[styles.userName, globalItem.isCurrentUser && styles.textHighlight]}>{globalItem.name}</Text>
                      <Text style={styles.userXp}>Nível {globalItem.level} • {globalItem.xp} XP</Text>
                    </View>
                    {globalItem.rank <= 3 && <Trophy size={20} color={globalItem.rank === 1 ? "#FFD700" : globalItem.rank === 2 ? "#C0C0C0" : "#CD7F32"} />}
                  </TouchableOpacity>
                </View>
              );
            }
          }}
          ListHeaderComponent={
            <View style={styles.headerContainer}>
              <View style={styles.topBar}>
                <View>
                  <Text style={styles.kicker}>Arena</Text>
                  <Text style={styles.title}>Ranking</Text>
                </View>
                <View style={styles.modeToggle}>
                  <TouchableOpacity 
                    style={[styles.toggleBtn, rankingMode === "league" && styles.toggleBtnActive]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                      playSound("click");
                      setRankingMode("league");
                    }}
                  >
                    <Trophy size={16} color={rankingMode === "league" ? "#FFFFFF" : colors.mutedText || colors.text} />
                    <Text style={[styles.toggleText, rankingMode === "league" && styles.toggleTextActive]}>Liga</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.toggleBtn, rankingMode === "global" && styles.toggleBtnActive]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                      playSound("click");
                      setRankingMode("global");
                    }}
                  >
                    <Users size={16} color={rankingMode === "global" ? "#FFFFFF" : colors.mutedText || colors.text} />
                    <Text style={[styles.toggleText, rankingMode === "global" && styles.toggleTextActive]}>Global</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {podiumData.length > 0 && (
                <View style={styles.podiumRow}>
                  {podiumData.map((item: any, index) => {
                    const rank = item.rank ?? index + 1;
                    const isCurrentUser = Boolean(item.isCurrentUser || rank === leagueData?.userRank);
                    return (
                      <TouchableOpacity
                        key={`${rank}-${item.userId || item.name}`}
                        activeOpacity={0.75}
                        onPress={() => openProfile(item)}
                        style={[
                          styles.podiumCard,
                          podiumData.length === 1 && styles.podiumCardSingle,
                          index === 0 && styles.podiumCardFirst,
                          isCurrentUser && styles.podiumCardActive,
                        ]}
                      >
                        <Trophy
                          color={index === 0 ? colors.accent || "#FFD700" : colors.mutedText || colors.text}
                          size={20}
                        />
                        <GamifiedAvatar uri={item.profilePicture ?? undefined} size={index === 0 ? 58 : 48} />
                        <Text style={styles.podiumRank}>#{rank}</Text>
                        <Text style={styles.podiumName} numberOfLines={1}>{item.name}</Text>
                        <Text style={styles.podiumXp}>{item.xp} XP</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}
              {rankingMode === "league" && leagueData && (
                <>
                  <LeagueBanner league={leagueData.league} seasonEndsAt={leagueData.seasonEndsAt} />
                  <RankingStatusBanner data={leagueData} />
                </>
              )}
            </View>
          }
          contentContainerStyle={[styles.listContent, { paddingBottom: 130 + insets.bottom }] as any}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
          ListEmptyComponent={
            isLoading ? <RankingSkeleton /> : currentData.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Trophy color={colors.text} size={48} style={{ opacity: 0.3 }} />
                <Text style={styles.emptyTitle}>{rankingMode === "league" && leagueData?.league === "Sem Liga" ? "Bem-vindo ao Ranking!" : "Nenhum participante encontrado"}</Text>
                <Text style={styles.emptyText}>{rankingMode === "league" && leagueData?.league === "Sem Liga" ? "Complete algumas lições para entrar em uma liga e competir com outros jogadores!" : "Aguardando sincronização de dados..."}</Text>
              </View>
            ) : null
          }
        />
      </View>
    </SafeAreaView>
    </AppBackground>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: "transparent" },
  content: { flex: 1, marginTop: 8 },
  headerContainer: { marginBottom: 16, gap: 12 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 8,
  },
  kicker: {
    color: colors.accent || colors.primary,
    fontSize: 12,
    fontFamily: "SpaceGroteskBold",
    textTransform: "uppercase",
    letterSpacing: 0,
  },
  title: { fontSize: 34, lineHeight: 38, fontFamily: "SpaceGroteskBold", color: colors.text },
  modeToggle: { width: 156, flexDirection: "row", backgroundColor: colors.surface || colors.card, padding: 4, borderRadius: 8, borderWidth: 1, borderColor: colors.grid || colors.border },
  toggleBtn: { flex: 1, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6, paddingVertical: 9, borderRadius: 8 },
  toggleBtnActive: { backgroundColor: colors.primary },
  toggleText: { fontSize: 12, fontFamily: "SpaceGroteskBold", color: colors.text, opacity: 0.6 },
  toggleTextActive: { color: "white", opacity: 1 },
  podiumRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 8,
    minHeight: 174,
  },
  podiumCard: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 142,
    paddingHorizontal: 8,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.surface || colors.card,
    borderWidth: 1,
    borderColor: colors.grid || colors.border,
  },
  podiumCardSingle: {
    flex: 0,
    width: "58%",
  },
  podiumCardFirst: {
    minHeight: 170,
    borderColor: colors.accent || colors.primary,
    backgroundColor: colors.surface || colors.card,
  },
  podiumCardActive: {
    borderColor: colors.primary,
  },
  podiumRank: {
    marginTop: 8,
    color: colors.accent || colors.primary,
    fontSize: 17,
    fontFamily: "SpaceGroteskBold",
  },
  podiumName: {
    color: colors.text,
    fontSize: 13,
    fontFamily: "SpaceGroteskBold",
    maxWidth: "100%",
  },
  podiumXp: {
    color: colors.mutedText || colors.text,
    opacity: 0.8,
    fontSize: 12,
    fontFamily: "InterRegular",
  },
  leagueBanner: { padding: 12, borderRadius: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderWidth: 1, borderColor: "rgba(255,255,255,0.14)" },
  leagueInfo: { flexDirection: "row", alignItems: "center", gap: 12 },
  leagueLabel: { color: "rgba(255, 255, 255, 0.8)", fontSize: 12, fontWeight: "600" },
  leagueName: { color: "white", fontSize: 20, fontFamily: "SpaceGroteskBold" },
  seasonInfo: { alignItems: "flex-end", gap: 4 },
  seasonText: { color: "white", fontSize: 12, fontWeight: "600" },
  statusBanner: { flexDirection: "row", alignItems: "center", padding: 10, borderRadius: 8, borderWidth: 1, gap: 10 },
  statusIconContainer: { width: 32, height: 32, borderRadius: 16, justifyContent: "center", alignItems: "center" },
  statusTitle: { fontSize: 14, fontFamily: "SpaceGroteskBold", marginBottom: 2 },
  statusSubtitle: { fontSize: 12, color: colors.text, opacity: 0.8, fontFamily: "InterRegular" },
  listContent: { paddingHorizontal: 16 },
  rankingItem: { flexDirection: "row", alignItems: "center", padding: 14, backgroundColor: colors.surface || colors.card, borderRadius: 8, marginBottom: 10, gap: 12, borderWidth: 1, borderColor: colors.grid || colors.border },
  rankingItemCurrentUser: { borderWidth: 2, borderColor: colors.primary, backgroundColor: colors.card },
  rankBadge: {
    width: 46,
    height: 38,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: String(colors.accent || colors.primary) + "16",
    borderWidth: 1,
    borderColor: String(colors.accent || colors.primary) + "42",
  },
  rankBadgeActive: {
    backgroundColor: String(colors.primary) + "22",
    borderColor: colors.primary,
  },
  rankNumber: { fontSize: 14, fontFamily: "SpaceGroteskBold", color: colors.accent || colors.text, textAlign: "center" },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.border },
  userInfo: { flex: 1 },
  userName: { fontSize: 16, fontFamily: "InterMedium", color: colors.text },
  userXp: { fontSize: 13, color: colors.mutedText || colors.text, opacity: 0.9, fontFamily: "InterRegular" },
  textHighlight: { color: colors.primary },
  rankingItemPromoting: { borderLeftWidth: 4, borderLeftColor: colors.success || colors.primary },
  rankingItemDemoting: { borderLeftWidth: 4, borderLeftColor: colors.danger || colors.notification },
  zoneDivider: { flexDirection: "row", alignItems: "center", gap: 8, marginVertical: 8, paddingHorizontal: 4 },
  zoneText: { fontSize: 12, fontFamily: "SpaceGroteskBold", color: colors.success || colors.primary, textTransform: "uppercase" },
  zoneLine: { flex: 1, height: 1, backgroundColor: colors.success || colors.primary, opacity: 0.5 },
  emptyContainer: { padding: 40, alignItems: "center", gap: 12 },
  emptyTitle: { color: colors.text, fontSize: 18, fontFamily: "SpaceGroteskBold", textAlign: "center", marginTop: 16 },
  emptyText: { color: colors.text, opacity: 0.5, textAlign: "center", fontSize: 14, fontFamily: "InterRegular" },
});
