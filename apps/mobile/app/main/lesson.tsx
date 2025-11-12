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
import { useTheme } from "@react-navigation/native";

import { useRouter } from "expo-router";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { StatusBar } from "expo-status-bar";

import { AltButtonComponent } from "@/components/ui/alt-button.component";

import { useLessonByUnit } from "@/hooks/use-lesson-by-unit";
import { ContentBlock, Unit } from "@/hooks/use-unit";

const FormattedText = ({ text, baseStyle, boldStyle, codeStyle }) => {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g).filter(Boolean);

  return (
    <Text style={baseStyle}>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <Text key={index} style={boldStyle}>
              {part.slice(2, -2)}
            </Text>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <Text key={index} style={codeStyle}>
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
  const searchParams = useLocalSearchParams();
  const unitData = JSON.parse(searchParams.unitData) as Unit;
  const router = useRouter();
  const { data: lesson } = useLessonByUnit(unitData.id);
  const { colors } = useTheme();
  const styles = getStyles(colors, unitData.color);

  const navigateToPractice = () => {
    router.push({
      pathname: "/main/practice",
      params: {
        lessonData: JSON.stringify(lesson),
        unitData: JSON.stringify(unitData),
      },
    });
  };

  const handleLinkPress = async (url) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Erro", `Não foi possível abrir a URL: ${url}`);
    }
  };

  const renderContentBlock = (block, index) => {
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
            text={block.content}
            baseStyle={styles.paragraph}
            boldStyle={styles.boldText}
            codeStyle={styles.inlineCodeText}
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
              <FormattedText
                text={item}
                baseStyle={styles.listItemText}
                boldStyle={styles.boldText}
                codeStyle={styles.inlineCodeText}
              />
            </View>
          ));
        }
        return null;
      default:
        return null;
    }
  };

  if (!lesson) {
    return null;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: unitData.color }}>
      <StatusBar style="light" backgroundColor={unitData.color} />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerContainer}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ChevronLeft color="white" size={20} />
            <Text style={styles.backText}>Voltar</Text>
          </TouchableOpacity>

          <View style={styles.lessonHeader}>
            <View style={styles.lessonTitleRow}>
              <View style={styles.lessonIconBox}>
                <Code2 color={unitData.color} size={28} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
              </View>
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
            renderContentBlock(block, index)
          )}

          {lesson.tips.map((tip, idx) => (
            <View key={idx} style={styles.tipBox}>
              <Lightbulb color={colors.primary} size={18} />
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
                  renderContentBlock(block, index)
                )}
              </View>
            ))}
          </View>
        )}

        {lesson.externalResources?.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.iconBox, { backgroundColor: colors.notification }]}>
                <FileText color="white" size={22} />
              </View>
              <Text style={styles.sectionTitle}>Quer Aprender Mais?</Text>
            </View>
            <Text style={styles.sectionSubtitle}>
              Confira estes recursos externos para aprofundar seu conhecimento.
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
                    <Text style={styles.resourceTitle}>{resource.title}</Text>
                    <Text style={styles.resourceDescription}>
                      {resource.description}
                    </Text>
                  </View>
                  <ExternalLink color={colors.text} size={18} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <AltButtonComponent
          style={{ width: "95%", height: 60 }}
          colors={colors.primary}
          onPress={navigateToPractice}
        >
          <Play size={20} color="white" style={{ marginRight: 6 }} />
          <Text style={{ color: "white", fontWeight: "600", fontSize: 16 }}>
            Começar Exercícios
          </Text>
        </AltButtonComponent>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (colors, unitColor) =>
  StyleSheet.create({
    scrollContainer: {
      paddingBottom: 100,
      alignItems: "center",
      gap: 15,
      backgroundColor: colors.background,
    },
    headerContainer: {
      backgroundColor: unitColor,
      width: "100%",
    },
    backButton: {
      flexDirection: "row",
      alignItems: "center",
      padding: 10,
    },
    backText: { color: "white", marginLeft: 4 },
    lessonHeader: {
      borderRadius: 16,
      padding: 16,
      marginBottom: 0,
    },
    lessonTitleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
    lessonIconBox: {
      padding: 8,
      borderRadius: 10,
      marginRight: 8,
      backgroundColor: "white",
    },
    lessonTitle: { color: "white", fontSize: 20, fontWeight: "600" },
    section: {
      backgroundColor: colors.card,
      borderColor: colors.border,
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
    iconBox: {
      padding: 8,
      borderRadius: 10,
      marginRight: 8,
      backgroundColor: colors.primary,
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "600",
      marginBottom: 10,
    },
    sectionSubtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 13,
      marginBottom: 16,
    },
    heading1: {
      color: colors.text,
      fontSize: 22,
      fontWeight: "600",
      marginBottom: 8,
      marginTop: 12,
    },
    heading2: {
      color: colors.primary,
      fontSize: 18,
      fontWeight: "600",
      marginBottom: 8,
      marginTop: 10,
    },
    heading3: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "600",
      marginBottom: 6,
      marginTop: 8,
    },
    paragraph: {
      color: colors.text,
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
      color: colors.primary,
      marginRight: 8,
      fontSize: 14,
      lineHeight: 22,
    },
    listItemText: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 14,
      lineHeight: 22,
      flex: 1,
    },
    boldText: {
      fontWeight: "bold",
      color: colors.primary,
    },
    inlineCodeText: {
      backgroundColor: "rgba(128, 128, 128, 0.2)",
      color: colors.text,
      fontFamily: "monospace",
      borderRadius: 4,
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
      color: colors.text,
      opacity: 0.8,
      fontSize: 13,
      flex: 1,
      lineHeight: 18,
    },
    exampleBox: {
      backgroundColor: "rgba(128, 128, 128, 0.1)",
      borderRadius: 16,
      padding: 12,
      marginTop: 14,
    },
    exampleTitle: { color: colors.text, fontWeight: "500", marginBottom: 8 },
    codeBox: {
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      borderRadius: 15,
      padding: 12,
      marginBottom: 6,
      borderWidth: 1,
      borderColor: colors.border,
    },
    codeText: { color: "#49CC02", fontFamily: "monospace", fontSize: 13 },
    resourceListContainer: {
      gap: 12,
    },
    resourceBox: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "rgba(128, 128, 128, 0.1)",
      borderColor: colors.border,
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
      color: colors.text,
      fontWeight: "600",
      fontSize: 14,
      marginBottom: 2,
    },
    resourceDescription: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 12,
    },
  });