import {
  BookOpen,
  ChevronLeft,
  Code2,
  ExternalLink,
  FileText,
  Lightbulb,
  Play,
} from "lucide-react-native";
import React from "react";
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "@/constants/theme";
import { useRouter } from "expo-router";
import { useLocalSearchParams } from "expo-router/build/hooks";

import { AltButtonComponent } from "@/components/ui/alt-button.component";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { ProgressComponent } from "@/components/ui/progress.component";
import { StatusBatComponent } from "@/components/ui/status-bat.component";

import { useLessonByUnit } from "@/hooks/use-lesson-by-unit";
import { ContentBlock, Unit } from "@/hooks/use-unit";

const FormattedText = ({ text, baseStyle }: Record<string, any>) => {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g).filter(Boolean);

  return (
    <Text style={baseStyle}>
      {parts.map((part: string, index: number) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <Text key={index} style={styles.boldText}>
              {part.slice(2, -2)}
            </Text>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <Text key={index} style={styles.inlineCodeText}>
              {part.slice(1, -1)}
            </Text>
          );
        }
        return <Text key={index}>{part}</Text>;
      })}
    </Text>
  );
};

export default function LessonPage() {
  const searchParams = useLocalSearchParams() as any;
  const unitData = JSON.parse(searchParams.unitData) as Unit;
  const router = useRouter();
  const { data: lesson } = useLessonByUnit(unitData.id);

  const navigateToPractice = () => {
    router.push({
      pathname: "/main/practice",
      params: {
        lessonData: JSON.stringify(lesson),
        unitData: JSON.stringify(unitData),
      },
    });
  };

  const handleLinkPress = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Erro", `Não foi possível abrir a URL: ${url}`);
    }
  };

  const renderContentBlock = (block: ContentBlock, index: number) => {
    switch (block.type) {
      case "heading":
        const headingStyle =
          styles[`heading${block.level || 2}`] || styles.heading2;
        return (
          <Text key={index} style={headingStyle}>
            {block.content}
          </Text>
        );
      case "paragraph":
        return (
          <FormattedText
            key={index}
            text={block.content as string}
            baseStyle={styles.paragraph}
          />
        );
      case "code":
        return (
          <View key={index} style={[styles.codeBox, { marginVertical: 8 }]}>
            <Text style={styles.codeText}>{block.content}</Text>
          </View>
        );
      case "list":
        if (Array.isArray(block.content)) {
          return block.content.map((item, i) => (
            <View key={`${index}-${i}`} style={styles.listItemContainer}>
              <Text style={styles.listItemBullet}>•</Text>
              <FormattedText text={item} baseStyle={styles.listItemText} />
            </View>
          ));
        }
        return null;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.primary }}>
      <StatusBatComponent
        statusBarColor={"light"}
        statusBarBgColor={unitData.color}
      />
      {lesson && (
        <FloatingBackgroundComponent
          statusBarColor="light"
          statusBarBgColor={unitData.color}
        >
          <ScrollView
            contentContainerStyle={{
              paddingBottom: 100,
              alignItems: "center",
              gap: 15,
            }}
            showsVerticalScrollIndicator={false}
          >
            <View style={{ backgroundColor: unitData.color, width: "100%" }}>
              <TouchableOpacity
                onPress={() => router.push("/main/dashboard")}
                style={styles.backButton}
              >
                <ChevronLeft color="white" size={20} />
                <Text style={styles.backText}>Voltar aos Módulos</Text>
              </TouchableOpacity>

              <View style={styles.lessonHeader}>
                <View style={styles.lessonTitleRow}>
                  <View style={[styles.iconBox, { backgroundColor: "white" }]}>
                    <Code2 color={unitData.color} size={28} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.lessonTitle}>{lesson.title}</Text>
                  </View>
                </View>
                <View
                  style={{
                    marginTop: 10,
                    backgroundColor: "white",
                    padding: 15,
                    borderRadius: 15,
                    elevation: 3,
                  }}
                >
                  <View style={styles.progressRow}>
                    <Text style={styles.progressLabel}>Progresso da Lição</Text>
                    <Text style={styles.progressPercent}>
                      {unitData.progress * 100}%
                    </Text>
                  </View>
                  <ProgressComponent value={unitData.progress} />
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={styles.iconBox}>
                  <BookOpen color="white" size={22} />
                </View>
                <Text style={styles.sectionTitle}>Teoria</Text>
              </View>

              {lesson.content.map((block, index) =>
                renderContentBlock(block, index),
              )}

              {lesson.tips.map((tip, idx) => (
                <View key={idx} style={styles.tipBox}>
                  <Lightbulb color={theme.primary} size={18} />
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </View>

            {lesson.codeExamples.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Exemplos Práticos</Text>
                {lesson.codeExamples.map((ex, idx) => (
                  <View key={idx} style={styles.exampleBox}>
                    <Text style={styles.exampleTitle}>{ex.title}</Text>
                    <View style={styles.codeBox}>
                      <Text style={styles.codeText}>{ex.code}</Text>
                    </View>
                    {ex.explanation.map((block, index) =>
                      renderContentBlock(block, index),
                    )}
                  </View>
                ))}
              </View>
            )}

            {lesson.externalResources?.length > 0 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <View
                    style={[
                      styles.iconBox,
                      { backgroundColor: theme.colors.neonPurple },
                    ]}
                  >
                    <FileText color="white" size={22} />
                  </View>
                  <Text style={styles.sectionTitle}>Quer Aprender Mais?</Text>
                </View>
                <Text style={styles.sectionSubtitle}>
                  Confira estes recursos externos para aprofundar seu
                  conhecimento.
                </Text>

                <View style={styles.resourceListContainer}>
                  {lesson.externalResources.map((resource, idx) => (
                    <TouchableOpacity
                      key={idx}
                      style={styles.resourceBox}
                      onPress={() => handleLinkPress(resource.url)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.resourceIcon}>{resource.icon}</Text>
                      <View style={styles.resourceTextContainer}>
                        <Text style={styles.resourceTitle}>
                          {resource.title}
                        </Text>
                        <Text style={styles.resourceDescription}>
                          {resource.description}
                        </Text>
                      </View>
                      <ExternalLink color={theme.secondaryFont} size={18} />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            <AltButtonComponent
              style={{ width: "95%", height: 60 }}
              colors={theme.secondary}
              onPress={navigateToPractice}
            >
              <Play size={20} color="white" style={{ marginRight: 6 }} />
              <Text style={{ color: "white", fontWeight: "600", fontSize: 16 }}>
                Começar Exercícios
              </Text>
            </AltButtonComponent>
          </ScrollView>
        </FloatingBackgroundComponent>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  backText: { color: "white", marginLeft: 4 },
  lessonHeader: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  lessonTitleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  iconBox: {
    padding: 8,
    borderRadius: 10,
    marginRight: 8,
    backgroundColor: theme.indicator,
  },
  moduleLabel: { color: "white", fontSize: 12 },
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
  progressLabel: { color: theme.secondaryFont, fontSize: 13 },
  progressPercent: { color: theme.font, fontSize: 13, marginTop: 5 },
  section: {
    backgroundColor: "white",
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    width: "95%",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    color: theme.font,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  sectionSubtitle: {
    color: theme.secondaryFont,
    fontSize: 13,
    marginBottom: 16,
  },
  heading1: {
    color: theme.font,
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 12,
  },
  heading2: {
    color: theme.primary,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 10,
  },
  heading3: {
    color: theme.font,
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 8,
  },
  paragraph: {
    color: theme.font,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "justify",
    marginBottom: 16,
  },
  listItemContainer: {
    flexDirection: "row",
    marginBottom: 8,
    paddingLeft: 4,
  },
  listItemBullet: {
    color: theme.primary,
    marginRight: 8,
    fontSize: 14,
    lineHeight: 22,
  },
  listItemText: {
    color: theme.secondaryFont,
    fontSize: 14,
    lineHeight: 22,
    flex: 1,
  },
  boldText: {
    fontWeight: "bold",
    color: theme.primary,
  },
  inlineCodeText: {
    backgroundColor: theme.codeBackground,
    color: theme.codeText,
    fontFamily: "monospace",
    borderRadius: 15,
    paddingHorizontal: 5,
    marginHorizontal: 2,
  },
  tipBox: {
    flexDirection: "row",
    backgroundColor: "rgba(252, 211, 77, 0.1)",
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
    borderColor: "rgba(252, 211, 77, 0.3)",
    borderWidth: 1,
    gap: 10,
    alignItems: "center",
  },
  tipText: {
    color: theme.secondaryFont,
    fontSize: 13,
    flex: 1,
    lineHeight: 18,
  },
  exampleBox: {
    backgroundColor: theme.container,
    borderRadius: 16,
    padding: 12,
    marginTop: 14,
  },
  exampleTitle: { color: theme.font, fontWeight: "500", marginBottom: 8 },
  codeBox: {
    backgroundColor: theme.codeBackground,
    borderRadius: 15,
    padding: 12,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: theme.border,
  },
  codeText: { color: theme.codeText, fontFamily: "monospace", fontSize: 13 },
  practiceBox: {
    borderRadius: 16,
    padding: 16,
    borderColor: "rgba(124, 58, 237, 0.5)",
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
  practiceTitle: { color: theme.font, fontSize: 18, fontWeight: "700" },
  practiceText: { color: theme.font, fontSize: 13, textAlign: "justify" },
  rocketBox: {
    backgroundColor: "#1e1b4b",
    padding: 12,
    borderRadius: 16,
  },
  resourceListContainer: {
    gap: 12,
  },
  resourceBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.container,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
  resourceIcon: {
    fontSize: 24,
  },
  resourceTextContainer: {
    flex: 1,
  },
  resourceTitle: {
    color: theme.font,
    fontWeight: "600",
    fontSize: 14,
    marginBottom: 2,
  },
  resourceDescription: {
    color: theme.secondaryFont,
    fontSize: 12,
  },
});
