import React from "react";
import { useTheme } from "expo-router";
import {
  Bell,
  Check,
  ChevronRight,
  Search,
  Trophy,
  UserPlus,
  Users,
  X,
} from "lucide-react-native";
import { useState, useEffect } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import Animated, { FadeInRight, Layout } from "react-native-reanimated";
import { FlashList } from "@shopify/flash-list";
import { GamifiedAvatar, getAvatarUrl } from "@/components/ui/gamified-avatar.component";
import { AppBackground } from "@/components/ui/app-background.component";

import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";

import { useCustomAlert } from "@/hooks/use-custom-alert";
import {
  Friend,
  FriendRanking,
  PendingRequest,
  SearchUser,
  useAcceptRequest,
  useFriends,
  useFriendsRanking,
  usePendingRequests,
  useRejectRequest,
  useSearchUsers,
  useSendFriendRequest,
} from "@/hooks/use-friendship";

type TabType = "friends" | "add" | "requests" | "ranking";

export default function FriendsScreen() {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);
  const router = useRouter();
  const params = useLocalSearchParams<{ tab?: string }>();
  const [activeTab, setActiveTab] = useState<TabType>("friends");
  const [searchQuery, setSearchQuery] = useState("");
  const { showAlert, AlertComponent } = useCustomAlert();

  // Hooks
  const {
    data: friends,
    isLoading: isLoadingFriends,
    refetch: refetchFriends,
  } = useFriends();

  const {
    data: pendingRequests,
    isLoading: isLoadingRequests,
    refetch: refetchRequests,
  } = usePendingRequests();

  const { data: searchResults, isLoading: isLoadingSearch } =
    useSearchUsers(searchQuery);

  const {
    data: ranking,
    isLoading: isLoadingRanking,
    refetch: refetchRanking,
  } = useFriendsRanking();

  // Mutations
  const sendRequestMutation = useSendFriendRequest();
  const acceptRequestMutation = useAcceptRequest();
  const rejectRequestMutation = useRejectRequest();

  useEffect(() => {
    const nextTab = params.tab as TabType | undefined;
    if (
      nextTab === "friends" ||
      nextTab === "add" ||
      nextTab === "requests" ||
      nextTab === "ranking"
    ) {
      setActiveTab(nextTab);
    }
  }, [params.tab]);

  useEffect(() => {
    const allData = [
      ...(friends || []),
      ...(ranking || []),
      ...(pendingRequests || []),
      ...(searchResults || [])
    ];
    
    if (allData.length > 0) {
      const urls = allData
        .map(u => {
          const pic = (u as any).profilePicture || (u as any).requesterProfilePicture;
          return pic ? getAvatarUrl(pic) : null;
        })
        .filter((url): url is string => !!url);
      
      if (urls.length > 0) {
        Image.prefetch([...new Set(urls)]); // Prefetch unique URLs
      }
    }
  }, [friends, ranking, pendingRequests, searchResults]);

  const handleSendRequest = async (friendId: string) => {
    try {
      await sendRequestMutation.mutateAsync(friendId);
      showAlert({ title: "Sucesso", message: "Solicitação enviada!" });
    } catch (error: any) {
      showAlert({
        title: "Erro",
        message: error.response?.data?.message || "Erro ao enviar solicitação",
      });
    }
  };

  const handleAcceptRequest = async (id: string) => {
    try {
      await acceptRequestMutation.mutateAsync(id);
    } catch (error: any) {
      showAlert({ title: "Erro", message: "Erro ao aceitar solicitação" });
    }
  };

  const handleRejectRequest = async (id: string) => {
    try {
      await rejectRequestMutation.mutateAsync(id);
    } catch (error: any) {
      showAlert({ title: "Erro", message: "Erro ao rejeitar solicitação" });
    }
  };

  const renderTabButton = (
    tab: TabType,
    icon: React.ReactNode,
    label: string,
  ) => (
    <TouchableOpacity
      style={[styles.tabButton, activeTab === tab && styles.activeTabButton]}
      onPress={() => setActiveTab(tab)}
    >
      {icon}
      <Text
        style={[styles.tabLabel, activeTab === tab && styles.activeTabLabel]}
      >
        {label}
      </Text>
      {tab === "requests" && pendingRequests && pendingRequests.length > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{pendingRequests.length}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderFriendItem = ({ item, index }: { item: Friend; index: number }) => (
    <Animated.View entering={FadeInRight.delay((index % 10) * 50).duration(400)} layout={Layout.springify()}>
      <TouchableOpacity
        style={styles.friendCard}
        onPress={() => {
          try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch(e) {}
          router.push(`/main/friend-profile/${item.id}`);
        }}
      >
        <GamifiedAvatar uri={item.profilePicture} size={50} />
        <View style={styles.friendInfo}>
          <Text style={styles.friendName}>{item.name}</Text>
          <Text style={styles.friendLevel}>
            Nível {item.level} • {item.levelTitle || "Iniciante"}
          </Text>
          <Text style={styles.friendLeague}>
            {item.leagueTitle || "Sem Liga"}
          </Text>
        </View>
        <View style={styles.chevronBox}>
          <ChevronRight size={18} color={colors.primary} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderSearchItem = ({ item, index }: { item: SearchUser; index: number }) => (
    <Animated.View entering={FadeInRight.delay((index % 8) * 40).duration(400)} layout={Layout.springify()}>
      <TouchableOpacity
        style={styles.friendCard}
        onPress={() => {
          try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch(e) {}
          router.push(`/main/friend-profile/${item.id}`);
        }}
        activeOpacity={0.7}
      >
        <GamifiedAvatar uri={item.profilePicture} size={50} />
        <View style={styles.friendInfo}>
          <Text style={styles.friendName}>{item.name}</Text>
          <Text style={styles.friendLevel}>@{item.username || "user"}</Text>
        </View>
        {item.friendshipStatus === "none" && (
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => {
              try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch(e) {}
              handleSendRequest(item.id);
            }}
            disabled={sendRequestMutation.isPending}
          >
            {sendRequestMutation.isPending ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <UserPlus size={18} color="white" />
            )}
          </TouchableOpacity>
        )}
        {item.friendshipStatus === "pending" && (
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              {item.isRequester ? "Pendente" : "Recebido"}
            </Text>
          </View>
        )}
        {item.friendshipStatus === "friends" && (
          <View style={[styles.statusBadge, { backgroundColor: colors.success || colors.primary }]}>
            <Text style={styles.statusText}>Amigos</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );

  const renderRequestItem = ({ item, index }: { item: PendingRequest; index: number }) => (
    <Animated.View entering={FadeInRight.delay((index % 6) * 50).duration(400)} layout={Layout.springify()}>
      <View style={styles.requestCard}>
        <TouchableOpacity
          style={styles.requestHeader}
          onPress={() => router.push(`/main/friend-profile/${item.requesterId}`)}
          activeOpacity={0.7}
        >
          <GamifiedAvatar
            uri={item.requesterProfilePicture}
            size={50}
          />
          <View style={styles.friendInfo}>
            <Text style={styles.friendName}>{item.requesterName}</Text>
            <Text style={styles.friendLevel}>Nível {item.requesterLevel}</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.requestActions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.rejectButton]}
            onPress={() => {
              try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch(e) {}
              handleRejectRequest(item.id);
            }}
          >
            <X size={20} color="#FF5252" />
            <Text style={styles.rejectText}>Recusar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.acceptButton]}
            onPress={() => {
              try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch(e) {}
              handleAcceptRequest(item.id);
            }}
          >
            <Check size={20} color="white" />
            <Text style={styles.acceptText}>Aceitar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );

  const renderRankingItem = ({
    item,
    index,
  }: {
    item: FriendRanking;
    index: number;
  }) => (
    <Animated.View entering={FadeInRight.delay((index % 10) * 50).duration(400)} layout={Layout.springify()}>
      <TouchableOpacity
        style={[styles.rankingCard, item.isCurrentUser && styles.currentUserCard]}
        onPress={() => {
          try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch(e) {}
          router.push(`/main/friend-profile/${item.id}`);
        }}
        activeOpacity={0.7}
      >
        <View style={styles.rankPosition}>
          {index < 3 ? (
            <Trophy
              size={24}
              color={
                index === 0 ? colors.accent || "#FFD700" : index === 1 ? colors.mutedText || "#C0C0C0" : "#CD7F32"
              }
            />
          ) : (
            <Text style={styles.rankNumber}>#{item.rank}</Text>
          )}
        </View>
        <GamifiedAvatar uri={item.profilePicture} size={50} />
        <View style={styles.friendInfo}>
          <Text
            style={[
              styles.friendName,
              item.isCurrentUser && styles.currentUserName,
            ]}
          >
            {item.name} {item.isCurrentUser && "(Você)"}
          </Text>
          <Text
            style={[
              styles.friendLevel,
              item.isCurrentUser && styles.currentUserText,
            ]}
          >
            {item.xp} XP
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  const insets = useSafeAreaInsets();

  const contentContainerStyle = [
    styles.listContent,
    { paddingBottom: 130 + insets.bottom },
  ] as any;

  return (
    <AppBackground>
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Amigos</Text>
        <Text style={styles.headerSubtitle}>
          {friends?.length || 0} amigos • {pendingRequests?.length || 0} convites
        </Text>
      </View>

      <View style={styles.tabsContainer}>
        {renderTabButton(
          "friends",
          <Users
            size={16}
            color={activeTab === "friends" ? "#FFFFFF" : colors.mutedText || colors.text}
          />,
          "Amigos",
        )}
        {renderTabButton(
          "add",
          <Search
            size={16}
            color={activeTab === "add" ? "#FFFFFF" : colors.mutedText || colors.text}
          />,
          "Buscar",
        )}
        {renderTabButton(
          "requests",
          <Bell
            size={16}
            color={activeTab === "requests" ? "#FFFFFF" : colors.mutedText || colors.text}
          />,
          "Convites",
        )}
        {renderTabButton(
          "ranking",
          <Trophy
            size={16}
            color={activeTab === "ranking" ? "#FFFFFF" : colors.mutedText || colors.text}
          />,
          "Ranking",
        )}
      </View>

      <View style={styles.content}>
        {activeTab === "friends" && (
          <FlashList
            data={friends as any}
            renderItem={renderFriendItem}
            keyExtractor={(item: any) => item.id}
            contentContainerStyle={contentContainerStyle}
            refreshControl={
              <RefreshControl
                refreshing={isLoadingFriends}
                onRefresh={refetchFriends}
                tintColor={colors.primary}
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <View style={styles.emptyStateIconContainer}>
                  <Users size={32} color={colors.text} opacity={0.4} />
                </View>
                <Text style={styles.emptyText}>Você ainda não tem amigos.</Text>
                <TouchableOpacity
                  style={styles.ctaButton}
                  onPress={() => setActiveTab("add")}
                >
                  <Search size={18} color="white" />
                  <Text style={styles.ctaText}>Encontrar amigos</Text>
                </TouchableOpacity>
              </View>
            }
          />
        )}

        {activeTab === "add" && (
          <View style={{ flex: 1 }}>
            <View style={styles.searchContainer}>
              <Search size={20} color={colors.text} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Buscar por nome ou usuário..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor={String(colors.text) + "80"}
              />
            </View>
            {isLoadingSearch ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
              </View>
            ) : (
              <FlashList
                data={searchResults as any}
                renderItem={renderSearchItem}
                keyExtractor={(item: any) => item.id}
                contentContainerStyle={contentContainerStyle}
                ListEmptyComponent={
                  searchQuery.length > 0 ? (
                    <View style={styles.emptyState}>
                      <View style={styles.emptyStateIconContainer}>
                        <Search size={32} color={colors.text} opacity={0.4} />
                      </View>
                      <Text style={styles.emptyText}>
                        Nenhum usuário encontrado.
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.emptyState}>
                      <View style={styles.emptyStateIconContainer}>
                        <Users size={32} color={colors.text} opacity={0.4} />
                      </View>
                      <Text style={styles.emptyText}>
                        Digite para buscar usuários.
                      </Text>
                    </View>
                  )
                }
              />
            )}
          </View>
        )}

        {activeTab === "requests" && (
          <FlashList
            data={pendingRequests as any}
            renderItem={renderRequestItem}
            keyExtractor={(item: any) => item.id}
            contentContainerStyle={contentContainerStyle}
            refreshControl={
              <RefreshControl
                refreshing={isLoadingRequests}
                onRefresh={refetchRequests}
                tintColor={colors.primary}
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <View style={styles.emptyStateIconContainer}>
                   <Bell size={32} color={colors.text} opacity={0.4} />
                </View>
                <Text style={styles.emptyText}>
                  Nenhuma solicitação pendente.
                </Text>
              </View>
            }
          />
        )}

        {activeTab === "ranking" && (
          <FlashList
            data={ranking as any}
            renderItem={renderRankingItem}
            keyExtractor={(item: any) => item.id}
            contentContainerStyle={contentContainerStyle}
            refreshControl={
              <RefreshControl
                refreshing={isLoadingRanking}
                onRefresh={refetchRanking}
                tintColor={colors.primary}
              />
            }
          />
        )}
      </View>

      <AlertComponent />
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
    loadingContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
    },
    header: {
      marginHorizontal: 16,
      marginTop: 8,
      paddingTop: 10,
      paddingBottom: 8,
    },
    headerTitle: {
      fontSize: 34,
      lineHeight: 38,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
      letterSpacing: 0,
    },
    headerSubtitle: {
      fontSize: 16,
      color: colors.mutedText || colors.text,
      opacity: 0.9,
      marginTop: 3,
      fontFamily: "InterRegular",
    },
    tabsContainer: {
      flexDirection: "row",
      backgroundColor: colors.surface || colors.card,
      marginHorizontal: 16,
      marginTop: 10,
      borderRadius: 8,
      padding: 4,
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
    },
    tabButton: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 9,
      borderRadius: 8,
      flexDirection: "row",
      gap: 6,
    },
    activeTabButton: {
      backgroundColor: colors.primary,
    },
    tabLabel: {
      fontSize: 11,
      color: colors.text,
      fontFamily: "SpaceGroteskBold",
    },
    activeTabLabel: {
      color: "#FFFFFF",
    },
    badge: {
      position: "absolute",
      top: 4,
      right: 12,
      backgroundColor: colors.danger || colors.notification,
      borderRadius: 10,
      minWidth: 18,
      height: 18,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 4,
    },
    badgeText: {
      color: "white",
      fontSize: 10,
      fontFamily: "SpaceGroteskBold",
    },
    content: {
      flex: 1,
      paddingTop: 8,
    },
    listContent: {
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 100,
    },
    friendCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface || colors.card,
      padding: 14,
      borderRadius: 8,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
      minHeight: 82,
    },
    avatar: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: colors.border,
    },
    friendInfo: {
      flex: 1,
      marginLeft: 12,
    },
    friendName: {
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    friendLevel: {
      fontSize: 14,
      color: colors.mutedText || colors.text,
      opacity: 0.9,
      fontFamily: "InterRegular",
    },
    friendLeague: {
      fontSize: 12,
      color: colors.accent || colors.primary,
      marginTop: 2,
      fontFamily: "InterMedium",
    },
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface || colors.card,
      marginHorizontal: 16,
      marginTop: 8,
      marginBottom: 8,
      paddingHorizontal: 16,
      borderRadius: 8,
      height: 56,
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
    },
    chevronBox: {
      width: 30,
      height: 30,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: String(colors.primary) + "18",
    },
    searchIcon: {
      marginRight: 10,
    },
    searchInput: {
      flex: 1,
      fontSize: 16,
      color: colors.text,
      fontFamily: "InterMedium",
    },
    addButton: {
      backgroundColor: colors.primary,
      width: 36,
      height: 36,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    },
    statusBadge: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      backgroundColor: colors.warning || colors.accent,
      borderRadius: 8,
    },
    statusText: {
      fontSize: 12,
      color: "white",
      fontFamily: "InterMedium",
    },
    requestCard: {
      backgroundColor: colors.surface || colors.card,
      padding: 16,
      borderRadius: 8,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
    },
    requestHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 12,
    },
    requestActions: {
      flexDirection: "row",
      gap: 12,
    },
    actionButton: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 10,
      borderRadius: 10,
      gap: 6,
    },
    acceptButton: {
      backgroundColor: colors.success || colors.primary,
    },
    rejectButton: {
      backgroundColor: colors.surface || colors.card,
      borderWidth: 1,
      borderColor: colors.danger || colors.notification,
    },
    acceptText: {
      color: "white",
      fontFamily: "SpaceGroteskBold",
    },
    rejectText: {
      color: colors.danger || colors.notification,
      fontFamily: "SpaceGroteskBold",
    },
    rankingCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface || colors.card,
      padding: 14,
      borderRadius: 8,
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: "transparent",
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
    },
    currentUserCard: {
      backgroundColor: colors.surface || colors.card,
      borderLeftColor: colors.accent || colors.primary,
      borderColor: colors.primary,
    },
    rankPosition: {
      width: 40,
      alignItems: "center",
      justifyContent: "center",
    },
    rankNumber: {
      fontSize: 18,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
      opacity: 0.7,
    },
    currentUserName: {
      color: colors.primary,
    },
    currentUserText: {
      color: colors.primary,
      fontFamily: "InterMedium",
    },
    emptyState: {
      alignItems: "center",
      justifyContent: "center",
      padding: 40,
    },
    emptyStateIconContainer: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.surface || colors.card,
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 20,
    },
    emptyText: {
      fontSize: 16,
      color: colors.text,
      opacity: 0.5,
      marginTop: 8,
      textAlign: "center",
      fontFamily: "InterRegular",
    },
    ctaButton: {
      marginTop: 30,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      backgroundColor: colors.primary,
      paddingHorizontal: 24,
      paddingVertical: 14,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.2)"
    },
    ctaText: {
      color: "white",
      fontFamily: "SpaceGroteskBold",
    },
  });
