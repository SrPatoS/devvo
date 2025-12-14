import { useTheme } from "@react-navigation/native";
import { Clock, Trophy } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";

import { RankingSkeleton } from "@/components/ui/ranking-skeleton.component";

import { LeaderboardEntry, useLeaderboard } from "@/hooks/use-leaderboard";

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
  const daysLeft = Math.ceil(
    (endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
  );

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
}: {
  item: LeaderboardEntry;
  isCurrentUser: boolean;
  promotionCutoff?: number;
  demotionCutoff?: number;
}) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const isPromoting = promotionCutoff && item.rank <= promotionCutoff;
  const isDemoting = demotionCutoff && item.rank > demotionCutoff;

  return (
    <View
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
    </View>
  );
};

export default function RankingScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data, refetch, isLoading } = useLeaderboard();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <FlatList
          data={data?.ranking}
          keyExtractor={(item) => item.rank.toString()}
          renderItem={({ item }) => (
            <>
              {data?.promotionCutoff !== undefined &&
                data.promotionCutoff > 0 &&
                item.rank === data.promotionCutoff + 1 && (
                  <View style={styles.zoneDivider}>
                    <Text style={styles.zoneText}>Zona de Promoção</Text>
                    <View style={styles.zoneLine} />
                  </View>
                )}
              {data?.demotionCutoff !== undefined &&
                data.demotionCutoff > 0 &&
                item.rank === data.demotionCutoff + 1 && (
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
                item={item}
                isCurrentUser={item.rank === data?.userRank}
                promotionCutoff={data?.promotionCutoff}
                demotionCutoff={data?.demotionCutoff}
              />
            </>
          )}
          ListHeaderComponent={
            <View style={styles.headerContainer}>
              <Text style={styles.title}>Ranking</Text>
              {data && (
                <LeagueBanner
                  league={data.league}
                  seasonEndsAt={data.seasonEndsAt}
                />
              )}
            </View>
          }
          contentContainerStyle={styles.listContent}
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
                  {data?.league === "Sem Liga"
                    ? "Bem-vindo ao Ranking!"
                    : "Nenhum participante encontrado"}
                </Text>
                <Text style={styles.emptyText}>
                  {data?.league === "Sem Liga"
                    ? "Complete algumas lições para entrar em uma liga e competir com outros jogadores!"
                    : "Nenhum participante encontrado nesta liga."}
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
    title: {
      fontSize: 24,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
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
    listContent: {
      paddingHorizontal: 20,
      paddingBottom: 20,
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
