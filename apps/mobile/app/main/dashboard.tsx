import {
  Award,
  ChevronRight,
  Code2,
  Lock,
  Rocket,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react-native";
import React, { ReactNode } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { AltButtonComponent } from "@/components/ui/alt-button.component";
import { AvatarComponent } from "@/components/ui/avatar.component";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { ProgressComponent } from "@/components/ui/progress.component";

interface ModulesProps {
  onNavigateToLesson: () => void;
  onNavigateToProfile: () => void;
}

const mockUrl =
  "https://static.wikia.nocookie.net/dublagempedia/images/9/9b/Maxresdefault_%282%29lk.jpg/revision/latest?cb=20220929174018&path-prefix=pt-br";

type Module = {
  id: string;
  title: string;
  icon: ReactNode;
  progress: number;
  stars: number;
  totalStars: number;
  status: "locked" | "available" | "in-progress" | "completed";
  color: [string, string];
};

const modules: Module[] = [
  {
    id: "1",
    title: "Variáveis",
    icon: <Code2 size={28} color="#fff" />,
    progress: 100,
    stars: 3,
    totalStars: 3,
    status: "completed",
    color: ["#3b82f6", "#2563eb"],
  },
  {
    id: "2",
    title: "Estruturas de Controle",
    icon: <Sparkles size={28} color="#fff" />,
    progress: 60,
    stars: 2,
    totalStars: 3,
    status: "in-progress",
    color: ["#22c55e", "#16a34a"],
  },
  {
    id: "3",
    title: "Funções",
    icon: <Rocket size={28} color="#fff" />,
    progress: 0,
    stars: 0,
    totalStars: 3,
    status: "available",
    color: ["#f97316", "#ea580c"],
  },
  {
    id: "4",
    title: "Arrays e Listas",
    icon: <Trophy size={28} color="#fff" />,
    progress: 0,
    stars: 0,
    totalStars: 3,
    status: "locked",
    color: ["#8b5cf6", "#7c3aed"],
  },
];

export default function Modules({
  onNavigateToLesson,
  onNavigateToProfile,
}: ModulesProps) {
  return (
    <FloatingBackgroundComponent>
      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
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

        {/* Stats */}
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

        {/* Modules */}
        {modules.map((m) => (
          <View
            key={m.id}
            style={[
              styles.moduleCard,
              m.status === "locked" && { opacity: 0.5 },
            ]}
          >
            <View style={styles.moduleHeader}>
              <LinearGradient colors={m.color} style={styles.moduleIcon}>
                {m.status === "locked" ? (
                  <Lock size={28} color="#fff" />
                ) : (
                  m.icon
                )}
              </LinearGradient>
              <View style={{ flex: 1 }}>
                <Text style={styles.moduleTitle}>{m.title}</Text>
                <View style={{ flexDirection: "row" }}>
                  {Array.from({ length: m.totalStars }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      color={i < m.stars ? "#facc15" : "#a78bfa"}
                      fill={i < m.stars ? "#facc15" : "transparent"}
                    />
                  ))}
                </View>
              </View>
            </View>

            {m.status !== "locked" && (
              <View style={styles.progressContainer}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressText}>Progresso</Text>
                  <Text style={styles.progressText}>{m.progress}%</Text>
                </View>
                <ProgressComponent value={m.progress} />
              </View>
            )}

            <AltButtonComponent
              onPress={m.status !== "locked" ? onNavigateToLesson : undefined}
              disabled={m.status === "locked"}
              colors={m.color}
            >
              {m.status === "locked" && (
                <>
                  <Lock size={16} color="#fff" />
                  <Text style={styles.btnText}> Bloqueado</Text>
                </>
              )}
              {m.status === "available" && (
                <>
                  <Text style={styles.btnText}>Começar </Text>
                  <ChevronRight size={16} color="#fff" />
                </>
              )}
              {m.status === "in-progress" && (
                <>
                  <Text style={styles.btnText}>Continuar </Text>
                  <ChevronRight size={16} color="#fff" />
                </>
              )}
              {m.status === "completed" && (
                <>
                  <Text style={styles.btnText}>Revisar </Text>
                  <ChevronRight size={16} color="#fff" />
                </>
              )}
            </AltButtonComponent>
          </View>
        ))}
      </ScrollView>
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
  avatar: {
    borderWidth: 2,
    borderColor: "#facc15",
  },
  statsCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "rgba(147,51,234,0.3)",
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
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
    backgroundColor: "rgba(88,28,135,0.4)",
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
  moduleButton: {
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
    backgroundColor: "#3b82f6",
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
});
