import { useTheme } from "@react-navigation/native";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Trophy,
} from "lucide-react-native";
import React, { useCallback, useState } from "react";
import {
  RefreshControl,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { FlashList } from "@shopify/flash-list";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import { RankingSkeleton } from "@/components/ui/ranking-skeleton.component";

import {
  LeaderboardEntry,
  LeaderboardResponse,
  useLeaderboard,
} from "@/hooks/use-leaderboard";

import { useGlobalRanking, GlobalLeaderboardEntry } from "@/hooks/use-global-ranking";

import { useSounds } from "@/contexts/sound.context";

const RankingStatusBanner = ({ data }: { data: LeaderboardResponse }) => {
  const { colors } = useTheme();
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

  // Lógica de Promoção
  if (data.promotionCutoff > 0) {
    if (user.rank <= data.promotionCutoff) {
        // Está na zona de promoção (Rank)
        if (xpNeeded > 0) {
            // MAS falta XP Total
            type = "warning";
            Icon = AlertTriangle;
            message = "Falta XP para garantir a promoção!";
            subMessage = `Você tem a posição, mas precisa de +${xpNeeded} XP Total.`;
        } else {
             // Tem Rank E XP
            type = "success";
            Icon = CheckCircle;
            message = "Você está na zona de promoção!";
            
            const firstOut = data.ranking.find(
                (r) => r.rank === data.promotionCutoff + 1,
            );
            if (firstOut) {
                const diff = user.xp - firstOut.xp;
                subMessage = `${diff} XP à frente da zona de corte.`;
            }
        }
    } else {
      // Quer subir (Fora do Rank)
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

  // Lógica de Rebaixamento (Se não estivermos focados na promoção)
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
      case "success":
        return { bg: "#2CB67D20", border: "#2CB67D", text: "#2CB67D" };
      case "warning":
        return { bg: "#ff950020", border: "#ff9500", text: "#ff9500" };
      case "danger":
        return { bg: "#ff5e3a20", border: "#ff5e3a", text: "#ff5e3a" };
      case "info":
      default:
        return { bg: colors.card, border: colors.primary, text: colors.text };
    }
  };

  const theme = getColors();

  return (
    <View
      style={[
        styles.statusBanner,
        { backgroundColor: theme.bg, borderColor: theme.border },
      ]}
    >
      <View
        style={[
            styles.statusIconContainer, 
            { backgroundColor: type === 'info' ? colors.primary : theme.text }
        ]}
      >
        <Icon size={20} color={type === 'info' ? "white" : "white"} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.statusTitle, { color: theme.text }]}>
          {message}
        </Text>
        {subMessage ? (
          <Text style={styles.statusSubtitle}>{subMessage}</Text>
        ) : null}
      </View>
    </View>
  );
};

const LeagueBanner = ({
  league,
  seasonEndsAt,
}: {
  league: string;
  seasonEndsAt: string;
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const endDate = new Date(seasonEndsAt);
  const now = new Date();
  const diffTime = Math.max(0, endDate.getTime() - now.getTime());
  const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <LinearGradient
      colors={["#7F5AF0", "#2CB67D"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.leagueBanner}
    >
      <View style={styles.leagueInfo}>
        <Trophy color="white" size={32} />
        <View>
          <Text style={styles.leagueLabel}>Liga Atual</Text>
          <Text style={styles.leagueName}>{league}</Text>
        </View>
      </View>
      <View style={styles.seasonInfo}>
        <Clock color="white" size={16} />
        <Text style={styles.seasonText}>
          {daysLeft} {daysLeft === 1 ? "dia restante" : "dias restantes"}
        </Text>
      </View>
    </LinearGradient>
  );
};

const RankingItem = ({
  item,
  isCurrentUser,
  promotionCutoff,
  demotionCutoff,
  onPress,
}: {
  item: LeaderboardEntry;
  isCurrentUser: boolean;
  promotionCutoff?: number;
  demotionCutoff?: number;
  onPress: () => void;
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const isPromoting = promotionCutoff && item.rank <= promotionCutoff;
  const isDemoting = demotionCutoff && item.rank > demotionCutoff;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.rankingItem,
        isCurrentUser ? styles.rankingItemCurrentUser : undefined,
        isPromoting ? styles.rankingItemPromoting : undefined,
        isDemoting ? styles.rankingItemDemoting : undefined,
      ]}
    >
      <Text style={[styles.rankNumber, isCurrentUser && styles.textHighlight]}>
        {item.rank}
      </Text>
      <Image
        source={{
          uri:
            item.profilePicture ||
            "https://avatars.githubusercontent.com/u/112360235?v=4",
        }}
        style={styles.avatar}
      />
      <View style={styles.userInfo}>
        <Text style={[styles.userName, isCurrentUser && styles.textHighlight]}>
          {item.name}
        </Text>
        <Text style={styles.userXp}>{item.xp} XP</Text>
      </View>
      {item.rank <= 3 && (
        <Trophy
          size={20}
          color={
            item.rank === 1
              ? "#FFD700"
              : item.rank === 2
                ? "#C0C0C0"
                : "#CD7F32"
          }
        />
      )}
    </TouchableOpacity>
  );
};

export default function RankingScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const { data: leagueData, refetch: refetchLeague, isLoading: isLoadingLeague } = useLeaderboard();
  const { data: globalData, refetch: refetchGlobal, isLoading: isLoadingGlobal } = useGlobalRanking();
  const insets = useSafeAreaInsets();
  
  const [rankingMode, setRankingMode] = useState<"league" | "global">("league");
  const [refreshing, setRefreshing] = useState(false);
  const { playSound } = useSounds();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    if (rankingMode === "league") {
      await refetchLeague();
    } else {
      await refetchGlobal();
    }
    setRefreshing(false);
  }, [refetchLeague, refetchGlobal, rankingMode]);

  const isLoading = rankingMode === "league" ? isLoadingLeague : isLoadingGlobal;
  const currentData = (rankingMode === "league" ? leagueData?.ranking : globalData) as any[];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <FlashList
          data={currentData}
          estimatedItemSize={80}
          keyExtractor={(item) => (rankingMode === "league" ? (item as any).rank.toString() : (item as GlobalLeaderboardEntry).userId)}
          renderItem={({ item }) => {
            if (rankingMode === "league") {
              const leagueItem = item as any;
              return (
                <>
                  {leagueData?.promotionCutoff !== undefined &&
                    leagueData.promotionCutoff > 0 &&
                    leagueItem.rank === leagueData.promotionCutoff + 1 && (
                      <View style={styles.zoneDivider}>
                        <Text style={styles.zoneText}>Zona de Promoção</Text>
                        <View style={styles.zoneLine} />
                      </View>
                    )}
                  {leagueData?.demotionCutoff !== undefined &&
                    leagueData.demotionCutoff > 0 &&
                    leagueItem.rank === leagueData.demotionCutoff + 1 && (
                      <View style={styles.zoneDivider}>
                        <Text style={[styles.zoneText, { color: "#ff5e3a" }]}>
                          Zona de Rebaixamento
                        </Text>
                        <View
                          style={[styles.zoneLine, { backgroundColor: "#ff5e3a" }]}
                        />
                      </View>
                    )}
                  <RankingItem
                    item={leagueItem}
                    isCurrentUser={leagueItem.rank === leagueData?.userRank}
                    promotionCutoff={leagueData?.promotionCutoff}
                    demotionCutoff={leagueData?.demotionCutoff}
                    onPress={() => {
                      playSound("click");
                      router.push(`/main/friend-profile/${leagueItem.userId}`);
                    }}
                  />
                </>
              );
            } else {
              const globalItem = item as GlobalLeaderboardEntry;
              return (
                <TouchableOpacity
                  onPress={() => {
                    playSound("click");
                    router.push(`/main/friend-profile/${globalItem.userId}`);
                  }}
                  activeOpacity={0.7}
                  style={[
                    styles.rankingItem,
                    globalItem.isCurrentUser ? styles.rankingItemCurrentUser : undefined,
                  ]}
                >
                  <Text style={[styles.rankNumber, globalItem.isCurrentUser && styles.textHighlight]}>
                    {globalItem.rank}
                  </Text>
                  <Image
                    source={{
                      uri:
                        globalItem.profilePicture ||
                        "https://avatars.githubusercontent.com/u/112360235?v=4",
                    }}
                    style={styles.avatar}
                  />
                  <View style={styles.userInfo}>
                    <Text style={[styles.userName, globalItem.isCurrentUser && styles.textHighlight]}>
                      {globalItem.name}
                    </Text>
                    <Text style={styles.userXp}>Nível {globalItem.level} • {globalItem.xp} XP</Text>
                  </View>
                  {globalItem.rank <= 3 && (
                    <Trophy
                      size={20}
                      color={
                        globalItem.rank === 1
                          ? "#FFD700"
                          : globalItem.rank === 2
                            ? "#C0C0C0"
                            : "#CD7F32"
                      }
                    />
                  )}
                </TouchableOpacity>
              );
            }
          }}
          ListHeaderComponent={
            <View style={styles.headerContainer}>
              <View style={styles.titleRow}>
                <Text style={styles.title}>Ranking</Text>
                <View style={styles.modeToggle}>
                  <TouchableOpacity 
                    style={[styles.toggleBtn, rankingMode === "league" && styles.toggleBtnActive]}
                    onPress={() => {
                      playSound("click");
                      setRankingMode("league");
                    }}
                  >
                    <Text style={[styles.toggleText, rankingMode === "league" && styles.toggleTextActive]}>Liga</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.toggleBtn, rankingMode === "global" && styles.toggleBtnActive]}
                    onPress={() => {
                      playSound("click");
                      setRankingMode("global");
                    }}
                  >
                    <Text style={[styles.toggleText, rankingMode === "global" && styles.toggleTextActive]}>Global</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {rankingMode === "league" && leagueData && (
                <>
                  <LeagueBanner
                    league={leagueData.league}
                    seasonEndsAt={leagueData.seasonEndsAt}
                  />
                  <RankingStatusBanner data={leagueData} />
                </>
              )}
            </View>
          }
          contentContainerStyle={[styles.listContent, { paddingBottom: 130 + insets.bottom }]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            isLoading ? (
              <RankingSkeleton />
            ) : (
              <View style={styles.emptyContainer}>
                <Trophy
                  color={colors.text}
                  size={48}
                  style={{ opacity: 0.3 }}
                />
                <Text style={styles.emptyTitle}>
                  {rankingMode === "league" && leagueData?.league === "Sem Liga"
                    ? "Bem-vindo ao Ranking!"
                    : "Nenhum participante encontrado"}
                </Text>
                <Text style={styles.emptyText}>
                  {rankingMode === "league" && leagueData?.league === "Sem Liga"
                    ? "Complete algumas lições para entrar em uma liga e competir com outros jogadores!"
                    : "Aguardando sincronização de dados..."}
                </Text>
              </View>
            )
          }
        />
      </View>
    </SafeAreaView>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      marginTop: 20,
    },
    headerContainer: {
      marginBottom: 20,
      gap: 16,
    },
    titleRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      fontSize: 24,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    modeToggle: {
      flexDirection: "row",
      backgroundColor: colors.card,
      padding: 4,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    toggleBtn: {
      paddingHorizontal: 16,
      paddingVertical: 6,
      borderRadius: 8,
    },
    toggleBtnActive: {
      backgroundColor: colors.primary,
    },
    toggleText: {
      fontSize: 12,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
      opacity: 0.6,
    },
    toggleTextActive: {
      color: "white",
      opacity: 1,
    },
    leagueBanner: {
      padding: 20,
      borderRadius: 16,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    leagueInfo: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    leagueLabel: {
      color: "rgba(255, 255, 255, 0.8)",
      fontSize: 12,
      fontWeight: "600",
    },
    leagueName: {
      color: "white",
      fontSize: 20,
      fontFamily: "SpaceGroteskBold",
    },
    seasonInfo: {
      alignItems: "flex-end",
      gap: 4,
    },
    seasonText: {
      color: "white",
      fontSize: 12,
      fontWeight: "600",
    },
    // Status Banner
    statusBanner: {
      flexDirection: "row",
      alignItems: "center",
      padding: 12,
      borderRadius: 12,
      borderWidth: 1,
      gap: 12,
    },
    statusIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
    },
    statusTitle: {
      fontSize: 14,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 2,
    },
    statusSubtitle: {
      fontSize: 12,
      color: colors.text,
      opacity: 0.8,
      fontFamily: "InterRegular",
    },
    listContent: {
      paddingHorizontal: 20,
    },
    rankingItem: {
      flexDirection: "row",
      alignItems: "center",
      padding: 16,
      backgroundColor: colors.card,
      borderRadius: 12,
      marginBottom: 8,
      gap: 12,
    },
    rankingItemCurrentUser: {
      borderWidth: 2,
      borderColor: colors.primary,
      backgroundColor: colors.background,
    },
    rankNumber: {
      fontSize: 18,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
      width: 30,
      textAlign: "center",
    },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.border,
    },
    userInfo: {
      flex: 1,
    },
    userName: {
      fontSize: 16,
      fontFamily: "InterMedium",
      color: colors.text,
    },
    userXp: {
      fontSize: 14,
      color: colors.text,
      opacity: 0.7,
      fontFamily: "InterRegular",
    },
    textHighlight: {
      color: colors.primary,
    },
    rankingItemPromoting: {
      borderLeftWidth: 4,
      borderLeftColor: "#2CB67D",
    },
    rankingItemDemoting: {
      borderLeftWidth: 4,
      borderLeftColor: "#ff5e3a",
    },
    zoneDivider: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginVertical: 8,
      paddingHorizontal: 4,
    },
    zoneText: {
      fontSize: 12,
      fontFamily: "SpaceGroteskBold",
      color: "#2CB67D",
      textTransform: "uppercase",
    },
    zoneLine: {
      flex: 1,
      height: 1,
      backgroundColor: "#2CB67D",
      opacity: 0.5,
    },
    emptyContainer: {
      padding: 40,
      alignItems: "center",
      gap: 12,
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 18,
      fontFamily: "SpaceGroteskBold",
      textAlign: "center",
      marginTop: 16,
    },
    emptyText: {
      color: colors.text,
      opacity: 0.5,
      textAlign: "center",
      fontSize: 14,
      fontFamily: "InterRegular",
    },
  });
