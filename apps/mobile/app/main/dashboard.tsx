import { ChevronRight, Lock, Star } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "@/constants/theme";
import { useRouter } from "expo-router";

import { IconComponent } from "@/components/icons/icon.component";
import { AltButtonComponent } from "@/components/ui/alt-button.component";
import { ConnectionStatusBannerComponent } from "@/components/ui/connection-status-banner.component";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { HeaderComponent } from "@/components/ui/header.component";
import { ProgressComponent } from "@/components/ui/progress.component";
import { StatusBatComponent } from "@/components/ui/status-bat.component";

import { Unit, useUnit } from "@/hooks/use-unit";

export default function Modules() {
  const { data: unitList, refetch } = useUnit();
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  }, [refetch]);

  const onNavigateToLesson = (data: Unit) => {
    router.push({
      pathname: "/main/lesson",
      params: { unitData: JSON.stringify(data) },
    });
  };

  const renderModule = ({ item }: { item: Unit }) => (
    <View style={{ flex: 1, alignItems: "center", marginTop: 10 }}>
      <View
        style={[
          styles.moduleCard,
          item.status === "locked" && { opacity: 0.5 },
        ]}
      >
        <View style={styles.moduleHeader}>
          <View style={[styles.moduleIcon, { backgroundColor: item.color }]}>
            {item.status === "locked" ? (
              <Lock size={28} color="#fff" />
            ) : (
              <IconComponent icon={item.icon} />
            )}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.moduleTitle}>{item.title}</Text>
            <View style={{ flexDirection: "row" }}>
              {Array.from({ length: item.totalStars }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  color={i < item.stars ? "#facc15" : "#a78bfa"}
                  fill={i < item.stars ? "#facc15" : "transparent"}
                />
              ))}
            </View>
          </View>
        </View>

        {item.status !== "locked" && (
          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>Progresso</Text>
              <Text style={styles.progressText}>{item.progress}%</Text>
            </View>
            <ProgressComponent value={item.progress} />
          </View>
        )}

        <AltButtonComponent
          onPress={() => {
            if (item.status !== "locked") onNavigateToLesson(item);
          }}
          disabled={item.status === "locked"}
          colors={item.color}
        >
          {item.status === "locked" && (
            <>
              <Lock size={16} color="white" />
              <Text style={styles.btnText}> Bloqueado</Text>
            </>
          )}
          {item.status === "available" && (
            <>
              <Text style={styles.btnText}>Começar </Text>
              <ChevronRight size={16} color="white" />
            </>
          )}
          {item.status === "in-progress" && (
            <>
              <Text style={styles.btnText}>Continuar </Text>
              <ChevronRight size={16} color="white" />
            </>
          )}
          {item.status === "completed" && (
            <>
              <Text style={styles.btnText}>Revisar </Text>
              <ChevronRight size={16} color="white" />
            </>
          )}
        </AltButtonComponent>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.primary }}>
      <StatusBatComponent
        statusBarColor={"light"}
        statusBarBgColor={theme.primary}
      />
      <View style={{ flex: 1, backgroundColor: theme.background }}>
        <FloatingBackgroundComponent>
          <FlatList
            data={unitList}
            renderItem={renderModule}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={<HeaderComponent />}
            contentContainerStyle={{
              padding: 0,
              paddingBottom: 60,
            }}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                tintColor={theme.primary}
              />
            }
          />
          <ConnectionStatusBannerComponent />
        </FloatingBackgroundComponent>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  moduleCard: {
    backgroundColor: theme.background,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: theme.border,
    width: "95%",
  },
  moduleHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 12,
  },
  moduleIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  moduleTitle: {
    color: theme.font,
    fontSize: 16,
    fontWeight: "600",
  },
  progressContainer: {
    marginBottom: 12,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressText: {
    color: theme.secondaryFont,
    fontSize: 12,
  },
  btnText: {
    color: "white",
    fontWeight: "600",
  },
});
