import {
  Award,
  ChevronRight,
  Lock,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react-native";
import React, { useCallback, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import { IconComponent } from "@/components/icons/icon.component";
import { AltButtonComponent } from "@/components/ui/alt-button.component";
import { AvatarComponent } from "@/components/ui/avatar.component";
import { ConnectionStatusBannerComponent } from "@/components/ui/connection-status-banner.component";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { ProgressComponent } from "@/components/ui/progress.component";

import { Unit, useUnit } from "@/hooks/use-unit";

const mockUrl =
  "https://static.wikia.nocookie.net/dublagempedia/images/9/9b/Maxresdefault_%282%29lk.jpg/revision/latest?cb=20220929174018&path-prefix=pt-br";

const ModulesHeader = () => {
  const onNavigateToProfile = () => {};

  return (
    <>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Sua Jornada</Text>
          <Text style={styles.subtitle}>
            Continue explorando o mundo do código
          </Text>
        </View>
        <TouchableOpacity
          onPress={onNavigateToProfile}
          style={styles.profileBtn}
        >
          <AvatarComponent src={mockUrl} fallback={"EX"} />
        </TouchableOpacity>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Trophy color="#facc15" size={24} />
          <Text style={styles.statValue}>5</Text>
          <Text style={styles.statLabel}>Estrelas</Text>
        </View>
        <View style={styles.statItem}>
          <Award color="#facc15" size={24} />
          <Text style={styles.statValue}>Nível 2</Text>
          <Text style={styles.statLabel}>Explorador</Text>
        </View>
        <View style={styles.statItem}>
          <Sparkles color="#facc15" size={24} />
          <Text style={styles.statValue}>320 XP</Text>
          <Text style={styles.statLabel}>Pontos</Text>
        </View>
      </View>
    </>
  );
};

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
      params: { moduleData: JSON.stringify(data) },
    });
  };

  const renderModule = ({ item }: { item: Unit }) => (
    <View
      style={[styles.moduleCard, item.status === "locked" && { opacity: 0.5 }]}
    >
      <View style={styles.moduleHeader}>
        <LinearGradient colors={item.color} style={styles.moduleIcon}>
          {item.status === "locked" ? (
            <Lock size={28} color="#fff" />
          ) : (
            <IconComponent icon={item.icon} />
          )}
        </LinearGradient>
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
            <Lock size={16} color="#fff" />
            <Text style={styles.btnText}> Bloqueado</Text>
          </>
        )}
        {item.status === "available" && (
          <>
            <Text style={styles.btnText}>Começar </Text>
            <ChevronRight size={16} color="#fff" />
          </>
        )}
        {item.status === "in-progress" && (
          <>
            <Text style={styles.btnText}>Continuar </Text>
            <ChevronRight size={16} color="#fff" />
          </>
        )}
        {item.status === "completed" && (
          <>
            <Text style={styles.btnText}>Revisar </Text>
            <ChevronRight size={16} color="#fff" />
          </>
        )}
      </AltButtonComponent>
    </View>
  );

  return (
    <FloatingBackgroundComponent>
      <FlatList
        data={unitList}
        renderItem={renderModule}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<ModulesHeader />}
        contentContainerStyle={{ padding: 16, paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#fde68a"
          />
        }
      />
      <ConnectionStatusBannerComponent />
    </FloatingBackgroundComponent>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#fde68a",
  },
  profileBtn: {
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 6,
  },
  statsCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "rgba(252, 211, 77, 0.1)",
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(252, 211, 77, 0.3)",
    marginBottom: 20,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  statLabel: {
    color: "#ddd",
    fontSize: 12,
  },
  moduleCard: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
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
    color: "#fff",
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
    color: "#ddd",
    fontSize: 12,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
});
