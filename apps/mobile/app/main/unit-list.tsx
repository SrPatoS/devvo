import { useTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { CheckCircle2, ChevronLeft, Lock, Star, Play } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { IconComponent } from "@/components/icons/icon.component";
import { ProgressComponent } from "@/components/ui/progress.component";
import { Unit, useUnit } from "@/hooks/use-unit";

export default function UnitListScreen() {
  const { language, title } = useLocalSearchParams();
  const { data: unitList, refetch } = useUnit(language as string);
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const insets = useSafeAreaInsets();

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

  const renderModule = ({ item, index }: { item: Unit; index: number }) => {
    // ... (keep existing renderModule logic but simpler to just not touch it if possible, but I need to replace the component body start)
    const isCompleted = item.status === "completed";
    const isLocked = item.status === "locked";
    const isInProgress = item.status === "in-progress"; // Fix: Restore this line
    const isCurrent = item.status === "available" || isInProgress;
    const isFirst = index === 0;
    const isLast = index === (unitList?.length ?? 0) - 1;

    return (
      <View style={styles.timelineItem}>
        <View style={styles.timelineConnector}>
          <View 
            style={[
              styles.timelineLineAbsolute,
              isFirst && { top: 24 },
              isLast && { bottom: undefined, height: 24 }
            ]} 
          />
          <View
            style={[
              styles.timelineIconContainer,
              isCompleted && styles.timelineIconCompleted,
              isLocked && styles.timelineIconLocked,
              isCurrent && styles.timelineIconCurrent,
            ]}
          >
            {isCompleted && <CheckCircle2 size={24} color="white" />}
            {isLocked && <Lock size={24} color={colors.text} />}
            {isCurrent && <Play size={20} color="white" fill="white" style={{ marginLeft: 2 }} />}
          </View>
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
              <View style={{ width: "80%" }}>
                <ProgressComponent value={item.progress} />
              </View>
            )}
            {isLocked && (
              <View style={styles.moduleStatus}>
                <Lock size={14} color={colors.text} style={{ opacity: 0.5 }} />
                <Text style={[styles.moduleStatusText, { opacity: 0.5 }]}>
                  Bloqueado
                </Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="light" />
      <LinearGradient 
        colors={["#00A8E8", "#0077B6"]} 
        style={[styles.header, { paddingTop: insets.top + 20 }]}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft color="white" size={24} />
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title || "Trilha"}</Text>
      </LinearGradient>
      
      <FlatList
        data={unitList}
        renderItem={renderModule}
        keyExtractor={(item) => item.id}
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
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 24,
    },
    backButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        marginBottom: 16,
    },
    backText: {
        color: "white",
        fontSize: 14,
        fontFamily: "SpaceGroteskBold",
    },
    headerTitle: {
        fontSize: 24,
        fontFamily: "SpaceGroteskBold",
        color: "white",
    },
    // Timeline Module
    timelineItem: {
      flexDirection: "row",
      alignItems: "stretch",
      gap: 12,
    },
    timelineConnector: {
      alignItems: "center",
      width: 40,
    },
    timelineLine: { // Keep for reference or remove if unused, but absolute is preferred
      flex: 1,
      width: 2,
      backgroundColor: colors.border,
    },
    timelineLineAbsolute: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        width: 2,
        left: 19, // (40 width - 2 width) / 2 = 19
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
    timelineIconCurrent: {
      backgroundColor: colors.primary,
      borderWidth: 2,
      borderColor: colors.primary,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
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
      fontFamily: "InterRegular",
    },
  });
