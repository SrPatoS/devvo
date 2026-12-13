import { useTheme } from "expo-router";
import {
  ChevronDown,
  ChevronLeft,
  Flame,
  Gift,
  Target,
} from "lucide-react-native";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Alert,
  Linking,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Animated as RNAnimated,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInRight } from "react-native-reanimated";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { FlashList } from "@shopify/flash-list";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";

import { IconComponent } from "@/components/icons/icon.component";
import { AppBackground } from "@/components/ui/app-background.component";
import { HeaderComponent } from "@/components/ui/header.component";
import { LessonNodeComponent } from "@/components/ui/lesson-node.component";
import { Skeleton } from "@/components/ui/skeleton.component";

import { useActivityStats } from "@/hooks/use-activity-stats";
import { AppBanner, useBanners, useCompleteBanner } from "@/hooks/use-banners";
import { useImpulse } from "@/hooks/use-impulse";
import { useReferences } from "@/hooks/use-references";
import { Unit, useUnit } from "@/hooks/use-unit";
import { useUserProfile } from "@/hooks/use-user-profile";

const DailySummary = () => {
  const { colors, dark } = useTheme();
  const { data: activityStats, isLoading: isStatsLoading } = useActivityStats();

  if (isStatsLoading) {
    return (
      <View style={{ paddingHorizontal: 40, marginBottom: 30 }}>
        <Skeleton width="100%" height={20} borderRadius={10} />
      </View>
    );
  }

  const completed = activityStats?.dailyChallenge?.completed ?? 0;
  const goal = activityStats?.dailyChallenge?.goal ?? 3;
  const progress = Math.min(100, Math.round((completed / goal) * 100));

  return (
    <View
      style={{
        paddingHorizontal: 50,
        marginBottom: 10,
        marginTop: 10,
        alignItems: "center",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          marginBottom: 8,
        }}
      >
        <Target color="#FF9500" size={16} />
        <Text
          style={{
            fontSize: 12,
            fontFamily: "SpaceGroteskBold",
            color: colors.text,
            opacity: 0.8,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          Desafio Diário: {completed}/{goal}
        </Text>
      </View>
      <View
        style={{
          width: "100%",
          height: 6,
          backgroundColor: dark ? "#333333" : "#E5E5E5",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            height: "100%",
            width: `${progress}%`,
            backgroundColor: "#FF9500",
            borderRadius: 3,
          }}
        />
      </View>
    </View>
  );
};

export default function Modules() {
  const router = useRouter();
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const insets = useSafeAreaInsets();
  const styles = getStyles(colors);

  const { data: userProfile } = useUserProfile();
  const { data: references } = useReferences();
  const { data: allUnits, refetch: refetchUnits } = useUnit();
  const { data: banners } = useBanners();
  const completeBanner = useCompleteBanner();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showTrackList, setShowTrackList] = useState(false);
  const [selectedLanguageId, setSelectedLanguageId] = useState<string | null>(
    null,
  );
  const [openedBannerIds, setOpenedBannerIds] = useState<
    Record<string, boolean>
  >({});

  const [isCollapsed, setIsCollapsed] = useState(false);
  const lastOffsetY = useRef(0);
  const hideTimer = useRef<any>(null);
  const summaryAnim = useRef(new RNAnimated.Value(1)).current;

  const expandHeader = useCallback(() => {
    if (isCollapsed) {
      setIsCollapsed(false);
      RNAnimated.spring(summaryAnim, {
        toValue: 1,
        friction: 8,
        useNativeDriver: false,
      }).start();
    }
    resetHideTimer();
  }, [isCollapsed, summaryAnim]);

  const collapseHeader = useCallback(() => {
    if (!isCollapsed) {
      setIsCollapsed(true);
      RNAnimated.timing(summaryAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }).start();
    }
  }, [isCollapsed, summaryAnim]);

  const resetHideTimer = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      collapseHeader();
    }, 4000);
  }, [collapseHeader]);

  useEffect(() => {
    resetHideTimer();
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [resetHideTimer]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;

    if (offsetY < lastOffsetY.current - 10 || offsetY <= 0) {
      expandHeader();
    } else if (offsetY > lastOffsetY.current + 10 && offsetY > 50) {
      collapseHeader();
      if (hideTimer.current) clearTimeout(hideTimer.current);
    }

    lastOffsetY.current = offsetY;
  };

  const { data: requestImpulse } = useImpulse();
  const [showStreakPopup, setShowStreakPopup] = useState(false);
  const hasShownPopupRef = useRef(false);
  const fadeAnim = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    if (requestImpulse !== undefined && !hasShownPopupRef.current) {
      hasShownPopupRef.current = true;
      setShowStreakPopup(true);

      RNAnimated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();

      const timer = setTimeout(() => {
        RNAnimated.timing(fadeAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }).start(() => setShowStreakPopup(false));
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [requestImpulse, fadeAnim]);

  const userTracks = useMemo(
    () =>
      references?.languages.filter((lang) =>
        userProfile?.interestedLanguages?.includes(lang.id),
      ) || [],
    [references, userProfile],
  );

  const activeLanguageId = selectedLanguageId || userTracks[0]?.id;
  const activeLanguage = useMemo(
    () => userTracks.find((t) => t.id === activeLanguageId),
    [userTracks, activeLanguageId],
  );

  const { data: unitList, refetch: refetchActiveUnit } = useUnit(
    activeLanguageId as string,
  );

  const activeDifficultyId =
    unitList?.[0]?.difficultyLevel || userProfile?.difficultyLevel;
  const activeDifficulty = useMemo(
    () =>
      references?.difficulties.find(
        (difficulty) => difficulty.id === activeDifficultyId,
      ),
    [references, activeDifficultyId],
  );

  useEffect(() => {
    if (!showTrackList) {
      setHasScrolledPath(false);
    }
  }, [showTrackList]);

  const pathListRef = useRef<any>(null);
  const [hasScrolledPath, setHasScrolledPath] = useState(false);
  const [activeItemIndex, setActiveItemIndex] = useState<number>(-1);
  const [isFocusVisible, setIsFocusVisible] = useState(true);
  const activeItemIndexRef = useRef<number>(-1);
  const visibleIndicesRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (unitList && unitList.length > 0) {
      const idx = unitList.findIndex(
        (u) => u.status === "available" || u.status === "in-progress",
      );
      setActiveItemIndex(idx);
      activeItemIndexRef.current = idx;
      // Manually check once during update
      if (idx !== -1) {
        setIsFocusVisible(visibleIndicesRef.current.has(idx));
      }
    }
  }, [unitList]);

  const scrollToActive = useCallback(() => {
    if (activeItemIndex !== -1 && pathListRef.current) {
      pathListRef.current.scrollToIndex({
        index: activeItemIndex,
        animated: true,
        viewPosition: 0.5,
      });
    }
  }, [activeItemIndex]);

  useEffect(() => {
    if (!showTrackList && unitList && unitList.length > 0 && !hasScrolledPath) {
      if (activeItemIndex !== -1) {
        setTimeout(() => {
          scrollToActive();
        }, 400);
        setHasScrolledPath(true);
      }
    }
  }, [
    unitList,
    hasScrolledPath,
    showTrackList,
    activeItemIndex,
    scrollToActive,
  ]);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    const indices = new Set<number>(
      viewableItems.map((item: any) => item.index),
    );
    visibleIndicesRef.current = indices;

    if (activeItemIndexRef.current !== -1) {
      setIsFocusVisible(indices.has(activeItemIndexRef.current));
    }
  }).current;

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 10 }).current;

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await Promise.all([refetchUnits(), refetchActiveUnit()]);
    setIsRefreshing(false);
  }, [refetchUnits, refetchActiveUnit]);

  const onNavigateToLesson = (data: Unit) => {
    if (data.status !== "locked") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      router.navigate({
        pathname: "/main/lesson",
        params: { unitData: JSON.stringify(data) },
      });
    }
  };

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

  const renderTrackItem = ({ item, index }: { item: any; index: number }) => {
    const stats = tracksProgress[item.id] || { total: 0, completed: 0 };
    const progress =
      stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
    return (
      <Animated.View
        entering={FadeInRight.delay((index % 6) * 100).duration(500)}
      >
        <TouchableOpacity
          style={styles.trackCard}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setSelectedLanguageId(item.id);
            setShowTrackList(false);
          }}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.trackIconContainer,
              { backgroundColor: item.color + "15" },
            ]}
          >
            <IconComponent
              icon={item.icon || "Code"}
              size={26}
              color={item.color}
            />
          </View>
          <View style={styles.trackInfo}>
            <Text style={styles.trackTitle}>{item.name}</Text>
            <View style={styles.progressBarContainer}>
              <View
                style={{
                  flex: 1,
                  height: 6,
                  backgroundColor: colors.border,
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    width: `${progress}%`,
                    height: "100%",
                    backgroundColor: item.color,
                  }}
                />
              </View>
              <Text style={styles.trackProgressText}>{progress}%</Text>
            </View>
            <Text style={styles.trackSubtitle}>
              {stats.completed}/{stats.total} módulos finalizados
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderPathNode = ({ item, index }: { item: Unit; index: number }) => {
    return (
      <LessonNodeComponent
        unit={item}
        index={index}
        isLast={index === (unitList?.length ?? 0) - 1}
        onPress={() => onNavigateToLesson(item)}
      />
    );
  };

  const activeBanner = useMemo(
    () => banners?.find((banner) => !banner.isCompleted) ?? null,
    [banners],
  );

  const handleOpenBanner = async (banner: AppBanner) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const canOpen = await Linking.canOpenURL(banner.actionUrl);
    if (!canOpen) {
      Alert.alert("Não foi possível abrir o link.");
      return;
    }

    await Linking.openURL(banner.actionUrl);
    setOpenedBannerIds((current) => ({ ...current, [banner.id]: true }));
  };

  const handleCompleteBanner = async (banner: AppBanner) => {
    try {
      await completeBanner.mutateAsync(banner.id);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        "Recompensa resgatada",
        banner.rewardLabel || "Você ganhou uma nova recompensa.",
      );
    } catch (error: any) {
      Alert.alert(
        "Não foi possível resgatar",
        error?.response?.data?.message ||
          "Tente novamente em alguns instantes.",
      );
    }
  };

  const renderHomeBanner = () => {
    if (!activeBanner) return null;

    const hasCustomBackground = Boolean(activeBanner.backgroundColor);
    const accentColor = String(activeBanner.accentColor || colors.primary);
    const backgroundColor = activeBanner.backgroundColor || colors.surface || colors.card;
    const bannerTextColor = hasCustomBackground ? "#FFFFFF" : String(colors.text);
    const bannerBorderColor = activeBanner.accentColor
      ? String(activeBanner.accentColor) + "55"
      : colors.grid || colors.border;
    const canClaim = openedBannerIds[activeBanner.id];

    return (
      <View
        style={[
          styles.homeBanner,
          { backgroundColor, borderColor: bannerBorderColor },
        ]}
      >
        <View
          style={[
            styles.homeBannerIcon,
            { backgroundColor: accentColor + "22" },
          ]}
        >
          <IconComponent
            icon={activeBanner.icon}
            size={24}
            color={accentColor}
          />
        </View>
        <View style={styles.homeBannerContent}>
          <Text style={[styles.homeBannerTitle, { color: bannerTextColor }]}>
            {activeBanner.title}
          </Text>
          <Text
            style={[styles.homeBannerDescription, { color: bannerTextColor }]}
          >
            {activeBanner.description}
          </Text>
          {activeBanner.rewardLabel && (
            <View
              style={[
                styles.rewardPill,
                { backgroundColor: accentColor + "18" },
              ]}
            >
              <Gift color={accentColor} size={14} />
              <Text style={[styles.rewardText, { color: accentColor }]}>
                {activeBanner.rewardLabel}
              </Text>
            </View>
          )}
          <View style={styles.homeBannerActions}>
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={() => handleOpenBanner(activeBanner)}
              style={[styles.bannerButton, { backgroundColor: accentColor }]}
            >
              <Text style={styles.bannerButtonText}>
                {activeBanner.ctaLabel}
              </Text>
            </TouchableOpacity>
            {canClaim && (
              <TouchableOpacity
                activeOpacity={0.75}
                disabled={completeBanner.isPending}
                onPress={() => handleCompleteBanner(activeBanner)}
                style={[styles.claimButton, { borderColor: accentColor }]}
              >
                <Text style={[styles.claimButtonText, { color: accentColor }]}>
                  {completeBanner.isPending ? "Resgatando..." : "Já respondi"}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  };

  const renderDifficultyNotice = () => {
    if (!activeDifficultyId || activeDifficultyId === "BEGINNER") return null;

    const difficultyColor = activeDifficulty?.color || colors.primary;
    const difficultyTitle = activeDifficulty?.title || "novo nível";

    return (
      <View
        style={[
          styles.difficultyNotice,
          {
            borderColor: difficultyColor + "66",
            backgroundColor: difficultyColor + "14",
          },
        ]}
      >
        <View
          style={[
            styles.difficultyIcon,
            { backgroundColor: difficultyColor + "22" },
          ]}
        >
          <IconComponent
            icon={activeDifficulty?.icon || "Trophy"}
            size={22}
            color={difficultyColor}
          />
        </View>
        <View style={styles.difficultyContent}>
          <Text style={styles.difficultyTitle}>
            Módulos de {difficultyTitle}
          </Text>
          <Text style={styles.difficultyText}>
            Sua trilha agora mostra os conteúdos dessa dificuldade.
          </Text>
        </View>
      </View>
    );
  };

  const renderListHeader = () => (
    <>
      {renderDifficultyNotice()}
      {renderHomeBanner()}
    </>
  );

  if (showTrackList || userTracks.length === 0) {
    return (
      <AppBackground>
      <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
        {(FlashList as any) && (
          <FlashList
            data={userTracks as any}
            renderItem={renderTrackItem}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={
              <>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: 20,
                    paddingTop: 10,
                    gap: 12,
                  }}
                >
                  <TouchableOpacity onPress={() => setShowTrackList(false)}>
                    <ChevronLeft color={colors.text} size={28} />
                  </TouchableOpacity>
                  <Text style={styles.sectionTitle}>Suas Trilhas</Text>
                </View>
                <View style={{ height: 20 }} />
              </>
            }
            ListFooterComponent={<View style={{ height: 100 }} />}
            contentContainerStyle={[
              styles.listContent,
              { paddingBottom: 130 + insets.bottom },
            ]}
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>
      </AppBackground>
    );
  }

  return (
    <AppBackground>
    <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
      <View
        style={{
          backgroundColor: "transparent",
          zIndex: 10,
          paddingBottom: 10,
        }}
      >
        <View style={{ paddingHorizontal: 20 }}>
          <HeaderComponent
            hideSubtitle
            leftComponent={
              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                  paddingVertical: 6,
                }}
                onPress={() => setShowTrackList(true)}
              >
                <IconComponent
                  icon={activeLanguage?.icon || "Code"}
                  size={22}
                  color={String(activeLanguage?.color || colors.text)}
                />
                <Text
                  style={{
                    fontSize: 18,
                    fontFamily: "SpaceGroteskBold",
                    color: activeLanguage?.color || colors.text,
                  }}
                >
                  {activeLanguage?.name || "Trilha"}
                </Text>
                <ChevronDown color={colors.text} size={18} opacity={0.5} />
              </TouchableOpacity>
            }
          />
        </View>
        <RNAnimated.View
          style={{
            height: summaryAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 60],
            }),
            opacity: summaryAnim,
            overflow: "hidden",
          }}
        >
          <DailySummary />
        </RNAnimated.View>
      </View>

      <FlashList
        ref={pathListRef}
        data={unitList}
        renderItem={renderPathNode}
        keyExtractor={(item) => item.id}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        ListHeaderComponent={renderListHeader}
        ListFooterComponent={<View style={{ height: 120 }} />}
        contentContainerStyle={[
          styles.listContent,
          { paddingTop: 0, paddingBottom: 120 + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        CellRendererComponent={({ index, style, ...props }: any) => (
          <View
            style={[style, { zIndex: index, elevation: index }]}
            {...props}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
      />
      {!isFocusVisible && activeItemIndex !== -1 && (
        <TouchableOpacity
          onPress={scrollToActive}
          activeOpacity={0.6}
          style={{
            position: "absolute",
            bottom: 100 + insets.bottom,
            right: 20,
            backgroundColor: colors.surface || colors.card,
            borderWidth: 1,
            borderColor: colors.grid || colors.border,
            width: 44,
            height: 44,
            borderRadius: 22,
            justifyContent: "center",
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 3,
            elevation: 4,
            opacity: 0.9,
          }}
        >
          <Target
            color={colors.text}
            opacity={0.6}
            size={20}
            strokeWidth={2.5}
          />
        </TouchableOpacity>
      )}

      {showStreakPopup &&
        requestImpulse?.currentStreak !== undefined &&
        !showTrackList && (
          <RNAnimated.View
            style={{
              position: "absolute",
              bottom: 120 + insets.bottom,
              alignSelf: "center",
              backgroundColor: colors.surface || colors.card,
              paddingVertical: 12,
              paddingHorizontal: 30,
              borderRadius: 30,
              borderWidth: 1,
              borderColor: colors.warning || colors.accent,
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              opacity: fadeAnim,
              elevation: 100,
              zIndex: 9999,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 4,
            }}
          >
            <Flame color={colors.warning || colors.accent} fill={colors.warning || colors.accent} size={20} />
            <Text
              style={{
                fontSize: 16,
                fontFamily: "SpaceGroteskBold",
                color: colors.text,
              }}
            >
              {requestImpulse.currentStreak} dias consecutivos!
            </Text>
          </RNAnimated.View>
        )}
    </SafeAreaView>
    </AppBackground>
  );
}

const getStyles = (colors: Record<string, any>) =>
  StyleSheet.create({
    listContent: { paddingHorizontal: 20 },
    sectionTitle: {
      color: colors.text,
      fontSize: 20,
      fontFamily: "SpaceGroteskBold",
    },
    sectionHeaderRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
      marginTop: 8,
    },
    seeAllText: {
      color: colors.primary,
      fontSize: 14,
      fontFamily: "InterMedium",
    },
    trackCard: {
      backgroundColor: colors.surface || colors.card,
      borderRadius: 8,
      padding: 16,
      marginBottom: 12,
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
    },
    trackInfo: { flex: 1 },
    trackTitle: {
      color: colors.text,
      fontSize: 18,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 6,
    },
    trackSubtitle: {
      color: colors.text,
      opacity: 0.62,
      fontSize: 13,
      fontFamily: "InterMedium",
    },
    trackProgressText: {
      color: colors.text,
      fontSize: 12,
      fontFamily: "SpaceGroteskBold",
      width: 35,
      textAlign: "right",
    },
    trackIconContainer: {
      width: 56,
      height: 56,
      borderRadius: 18,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    progressBarContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginBottom: 4,
    },
    activeTrackHeader: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface || colors.card,
      padding: 12,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.grid || colors.border,
      gap: 12,
    },
    trackHeaderIcon: {
      width: 36,
      height: 36,
      borderRadius: 10,
      justifyContent: "center",
      alignItems: "center",
    },
    activeTrackTitle: {
      flex: 1,
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    changeTrackBadge: {
      backgroundColor: String(colors.primary) + "20",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 8,
    },
    changeTrackText: {
      fontSize: 10,
      fontFamily: "SpaceGroteskBold",
      color: colors.primary,
    },
    homeBanner: {
      borderRadius: 8,
      borderWidth: 1,
      padding: 16,
      marginTop: 8,
      marginBottom: 18,
      flexDirection: "row",
      gap: 12,
    },
    homeBannerIcon: {
      width: 44,
      height: 44,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    },
    homeBannerContent: {
      flex: 1,
    },
    homeBannerTitle: {
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 4,
    },
    homeBannerDescription: {
      opacity: 0.78,
      fontSize: 13,
      fontFamily: "InterMedium",
      lineHeight: 18,
    },
    rewardPill: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      borderRadius: 999,
      paddingHorizontal: 10,
      paddingVertical: 5,
      marginTop: 10,
    },
    rewardText: {
      fontSize: 12,
      fontFamily: "SpaceGroteskBold",
    },
    homeBannerActions: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      marginTop: 12,
    },
    bannerButton: {
      borderRadius: 8,
      paddingHorizontal: 14,
      paddingVertical: 10,
    },
    bannerButtonText: {
      color: "#FFFFFF",
      fontSize: 13,
      fontFamily: "SpaceGroteskBold",
    },
    claimButton: {
      borderRadius: 8,
      borderWidth: 1,
      paddingHorizontal: 14,
      paddingVertical: 10,
    },
    claimButtonText: {
      fontSize: 13,
      fontFamily: "SpaceGroteskBold",
    },
    difficultyNotice: {
      borderRadius: 8,
      borderWidth: 1,
      padding: 14,
      marginTop: 8,
      marginBottom: 14,
      flexDirection: "row",
      gap: 12,
      alignItems: "center",
    },
    difficultyIcon: {
      width: 44,
      height: 44,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    },
    difficultyContent: {
      flex: 1,
      minWidth: 0,
    },
    difficultyTitle: {
      color: colors.text,
      fontSize: 15,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 3,
    },
    difficultyText: {
      color: colors.mutedText || colors.text,
      fontSize: 12,
      lineHeight: 17,
      fontFamily: "InterMedium",
    },
  });
