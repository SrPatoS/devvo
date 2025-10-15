import {
  BookOpen,
  ChevronLeft,
  Code2,
  Lightbulb,
  Play,
  Rocket,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react-native";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useLocalSearchParams, useSearchParams } from "expo-router/build/hooks";

import { AltButtonComponent } from "@/components/ui/alt-button.component";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { ProgressComponent } from "@/components/ui/progress.component";

import { Unit } from "@/hooks/use-unit";

interface LessonScreenProps {
  moduleData: Unit;
}

export default function LessonPage() {
  const searchParams = useLocalSearchParams() as any;
  const moduleData = JSON.parse(searchParams.moduleData) as Unit;
  const router = useRouter();

  const float = useSharedValue(0);
  float.value = withRepeat(
    withSequence(
      withTiming(-10, { duration: 2000 }),
      withTiming(10, { duration: 2000 }),
    ),
    -1,
    true,
  );

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: float.value }],
  }));

  const firstLesson = moduleData.lesson[0];

  return (
    <FloatingBackgroundComponent>
      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Back */}
        <TouchableOpacity onPress={router.back} style={styles.backButton}>
          <ChevronLeft color="#fde68a" size={20} />
          <Text style={styles.backText}>Voltar aos Módulos</Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.lessonHeader}>
          <View style={styles.lessonTitleRow}>
            <LinearGradient colors={moduleData.color} style={styles.iconBox}>
              <Code2 color="#fff" size={22} />
            </LinearGradient>
            <View>
              <Text style={styles.moduleLabel}>Módulo: {moduleData.title}</Text>
              <Text style={styles.lessonTitle}>{firstLesson.title}</Text>
            </View>
          </View>

          <View style={styles.starsRow}>
            {Array.from({ length: moduleData.stars }).map((_, i) => (
              <Star key={i} color="#d8b4fe" size={18} />
            ))}
          </View>

          <View style={{ marginTop: 10 }}>
            <View style={styles.progressRow}>
              <Text style={styles.progressLabel}>Progresso da Lição</Text>
              <Text style={styles.progressPercent}>
                {moduleData.progress * 100}%
              </Text>
            </View>
            <ProgressComponent value={moduleData.progress} />
          </View>
        </View>

        {/* Teoria */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <LinearGradient
              colors={["#facc15", "#fbbf24"]}
              style={styles.iconBox}
            >
              <BookOpen color="#581c87" size={22} />
            </LinearGradient>
            <Text style={styles.sectionTitle}>Teoria</Text>
          </View>

          <Text style={styles.paragraph}>{firstLesson.theoryText}</Text>

          {firstLesson.tips.map((tip, idx) => (
            <View key={idx} style={styles.tipBox}>
              <Lightbulb color="#facc15" size={18} />
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>

        {/* Exemplos de Código */}
        <View style={styles.section}>
          {firstLesson.codeExamples.map((ex, idx) => (
            <View key={idx} style={styles.exampleBox}>
              <Text style={styles.exampleTitle}>{ex.title}</Text>
              <View style={styles.codeBox}>
                <Text style={styles.codeText}>{ex.code}</Text>
              </View>
              <Text style={styles.explanationText}>{ex.explanation}</Text>
            </View>
          ))}
        </View>

        {/* Prática */}
        <LinearGradient
          colors={["#facc15", "#fbbf24"]}
          style={styles.practiceBox}
        >
          <View style={styles.practiceHeader}>
            <View style={{ flex: 1 }}>
              <View style={styles.practiceTitleRow}>
                <View style={styles.practiceIcon}>
                  <Trophy size={24} color="#facc15" />
                </View>
                <Text style={styles.practiceTitle}>Pronto para Praticar?</Text>
              </View>
              <Text style={styles.practiceText}>
                {firstLesson.practiceText}
              </Text>
            </View>
            <View style={styles.rocketBox}>
              <Rocket size={42} color="#facc15" />
            </View>
          </View>

          <AltButtonComponent colors={["#6b21a8", "#7c3aed"]}>
            <Play size={20} color="#facc15" style={{ marginRight: 6 }} />
            <Text style={{ color: "#facc15", fontWeight: "600", fontSize: 16 }}>
              Começar Exercícios
            </Text>
          </AltButtonComponent>
        </LinearGradient>
      </ScrollView>
    </FloatingBackgroundComponent>
  );
}

const styles = StyleSheet.create({
  iconFloat: { position: "absolute", zIndex: 0 },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  backText: { color: "#fde68a", marginLeft: 4 },
  lessonHeader: {
    backgroundColor: "rgba(88, 28, 135, 0.4)",
    borderColor: "rgba(255,255,255,0.2)",
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  lessonTitleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  iconBox: {
    padding: 8,
    borderRadius: 10,
    marginRight: 8,
  },
  moduleLabel: { color: "#ddd6fe", fontSize: 12 },
  lessonTitle: { color: "white", fontSize: 20, fontWeight: "600" },
  starsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressLabel: { color: "#e9d5ff", fontSize: 13 },
  progressPercent: { color: "#fff", fontSize: 13 },
  section: {
    backgroundColor: "rgba(88, 28, 135, 0.4)",
    borderColor: "rgba(255,255,255,0.2)",
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: { color: "white", fontSize: 18, fontWeight: "600" },
  paragraph: { color: "white", fontSize: 14, lineHeight: 20 },
  highlight: { color: "#fde68a", fontWeight: "600" },
  tipBox: {
    flexDirection: "row",
    backgroundColor: "rgba(76,29,149,0.4)",
    borderRadius: 12,
    padding: 10,
    marginTop: 10,
    borderColor: "rgba(168,85,247,0.3)",
    borderWidth: 1,
    gap: 10,
  },
  tipTitle: { color: "#facc15", fontWeight: "500", marginBottom: 2 },
  tipText: { color: "#e9d5ff", fontSize: 13 },
  listItem: { color: "#ddd6fe", fontSize: 13, marginVertical: 2 },
  exampleBox: {
    backgroundColor: "rgba(88, 28, 135, 0.4)",
    borderColor: "rgba(255,255,255,0.2)",
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
  },
  exampleHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  exampleNumber: {
    backgroundColor: "#3b82f6",
    borderRadius: 8,
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  exampleNumberText: { color: "white", fontWeight: "600" },
  exampleTitle: { color: "white", fontWeight: "500" },
  codeBox: {
    backgroundColor: "rgba(17,24,39,0.6)",
    borderRadius: 10,
    padding: 8,
    marginBottom: 6,
  },
  codeText: { color: "#86efac", fontFamily: "monospace", fontSize: 13 },
  explanationBox: {
    backgroundColor: "rgba(76,29,149,0.4)",
    borderRadius: 8,
    padding: 8,
  },
  explanationText: { color: "#e9d5ff", fontSize: 13 },
  practiceBox: {
    borderRadius: 16,
    padding: 16,
    borderColor: "rgba(253,224,71,0.5)",
    borderWidth: 1,
  },
  practiceHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  practiceIcon: {
    backgroundColor: "#1e1b4b",
    borderRadius: 8,
    padding: 6,
    marginRight: 8,
  },
  practiceTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  practiceTitle: { color: "#1e1b4b", fontSize: 18, fontWeight: "700" },
  practiceText: { color: "#1e1b4b", fontSize: 13 },
  rocketBox: {
    backgroundColor: "#1e1b4b",
    padding: 12,
    borderRadius: 16,
  },
});
