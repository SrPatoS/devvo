import { useTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import React, { useCallback, useState, useMemo, useRef, useEffect } from "react";
import {
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FlashList } from "@shopify/flash-list";

import { LessonNodeComponent } from "@/components/ui/lesson-node.component";
import { Unit, useUnit } from "@/hooks/use-unit";

export default function UnitListScreen() {
  const { language, title } = useLocalSearchParams();
  const { data: unitList, refetch } = useUnit(language as string);
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const insets = useSafeAreaInsets();
  
  const flashListRef = useRef<any>(null);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    if (unitList && unitList.length > 0 && !hasScrolled) {
      // Encontra a unidade atual (disponível ou em progresso)
      const currentIndex = unitList.findIndex(
        (u) => u.status === "available" || u.status === "in-progress"
      );

      if (currentIndex !== -1) {
        setTimeout(() => {
          flashListRef.current?.scrollToIndex({
            index: currentIndex,
            animated: true,
            viewPosition: 0.5, // Centraliza o item na tela
          });
        }, 500); // Aguarda a listagem renderizar
        setHasScrolled(true);
      }
    }
  }, [unitList, hasScrolled]);

  const totalProgress = useMemo(() => {
    if (!unitList || unitList.length === 0) return 0;
    const completed = unitList.filter((u) => u.status === "completed").length;
    return Math.round((completed / unitList.length) * 100);
  }, [unitList]);

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  }, [refetch]);

  const onNavigateToLesson = (data: Unit) => {
    if (data.status !== "locked") {
      router.navigate({
        pathname: "/main/lesson",
        params: { unitData: JSON.stringify(data) },
      });
    }
  };

  const renderModule = ({ item, index }: { item: Unit; index: number }) => {
    return (
      <LessonNodeComponent
        unit={item}
        index={index}
        isLast={index === (unitList?.length ?? 0) - 1}
        onPress={() => onNavigateToLesson(item)}
      />
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="auto" />
      
      {/* Premium Sticky Header */}
      <View style={[styles.headerWrapper, { paddingTop: insets.top }]}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => router.navigate("/main/(tabs)/dashboard")} style={styles.backIconButton}>
            <ChevronLeft color={colors.text} size={28} />
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={styles.headerSubtitle}>Trilha de Estudo</Text>
            <Text style={styles.headerTitle}>{title || "Carregando..."}</Text>
          </View>
          <View style={styles.statsContainer}>
             <View style={styles.progressBadge}>
                <Text style={styles.progressBadgeText}>{totalProgress}%</Text>
             </View>
          </View>
        </View>
        {/* Track Progress Bar */}
        <View style={styles.trackProgressOuter}>
          <View style={[styles.trackProgressInner, { width: `${totalProgress}%` }]} />
        </View>
      </View>
      
      <FlashList
        ref={flashListRef}
        data={unitList}
        renderItem={renderModule}
        estimatedItemSize={180}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContainer, { paddingTop: 10, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
        onScrollToIndexFailed={(info) => {
          // Fallback caso o index não esteja renderizado ainda
          setTimeout(() => {
            flashListRef.current?.scrollToIndex({
              index: info.index,
              animated: true,
              viewPosition: 0.5,
            });
          }, 100);
        }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        CellRendererComponent={({ index, style, ...props }: any) => (
          <View style={[style, { zIndex: index, elevation: index }]} {...props} />
        )}
      />
    </View>
  );
}

const getStyles = (colors: Record<string, any>) =>
  StyleSheet.create({
    listContainer: {
        paddingHorizontal: 20,
        paddingBottom: 60,
        paddingTop: 20,
    },
    headerWrapper: {
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        zIndex: 100,
    },
    headerContent: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 12,
        justifyContent: "space-between",
    },
    backIconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: -8,
    },
    titleContainer: {
        flex: 1,
        alignItems: "center",
        paddingRight: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontFamily: "SpaceGroteskBold",
        color: colors.text,
        marginTop: -2,
    },
    headerSubtitle: {
        fontSize: 12,
        fontFamily: "InterMedium",
        color: colors.text,
        opacity: 0.5,
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    statsContainer: {
        minWidth: 45,
        alignItems: "flex-end",
    },
    progressBadge: {
        backgroundColor: colors.primary + "15",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.primary + "30",
    },
    progressBadgeText: {
        fontSize: 13,
        fontFamily: "SpaceGroteskBold",
        color: colors.primary,
    },
    trackProgressOuter: {
        height: 4,
        backgroundColor: colors.border,
        width: "100%",
    },
    trackProgressInner: {
        height: "100%",
        backgroundColor: colors.primary,
        borderTopRightRadius: 2,
        borderBottomRightRadius: 2,
    },
  });
