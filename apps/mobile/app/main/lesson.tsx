import { useTheme } from "@react-navigation/native";
import {
    BookOpen,
    ChevronLeft,
    Code2,
    ExternalLink,
    FileText,
    Lightbulb,
    Play,
    Square,
    Volume2
} from "lucide-react-native";
import React from "react";
import {
    Linking,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useLocalSearchParams, useRouter } from "expo-router";

import { AltButtonComponent } from "@/components/ui/alt-button.component";
import { ConnectionStatusBannerComponent } from "@/components/ui/connection-status-banner.component";
import { useColorScheme } from "@/components/useColorScheme";

import { useCustomAlert } from "@/hooks/use-custom-alert";
import { useLessonByUnit } from "@/hooks/use-lesson-by-unit";
import { ContentBlock, Unit } from "@/hooks/use-unit";
import { useTextToSpeech } from "@/hooks/use-text-to-speech";

const FormattedText = ({ text, baseStyle, boldStyle, codeStyle }: { text: string; baseStyle?: any; boldStyle?: any; codeStyle?: any }) => {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g).filter(Boolean);

  return (
    <Text style={baseStyle}>
      {parts.map((part: string, index: number) => {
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
  const unitData = JSON.parse(searchParams.unitData as string) as Unit;
  const router = useRouter();
  const { data: lesson } = useLessonByUnit(unitData.id);
  const { colors } = useTheme();
  const colorScheme = useColorScheme();
  const styles = getStyles(colors, unitData.color);
  const { showAlert, AlertComponent } = useCustomAlert();
  const { isSpeaking, toggle } = useTextToSpeech();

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
      showAlert({
        title: "Erro",
        message: `Não foi possível abrir a URL: ${url}`,
      });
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
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar
        barStyle={colorScheme === "dark" ? "light-content" : "dark-content"}
        backgroundColor={colors.card}
      />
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
            <Text style={[styles.backText, { color: "white" }]}>Voltar</Text>
          </TouchableOpacity>

          <View style={styles.lessonHeader}>
            <View style={styles.lessonTitleRow}>
              <View style={styles.lessonIconBox}>
                <Code2 color={unitData.color} size={28} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.lessonTitle, { color: "white" }]}>
                  {lesson.title}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                   const textToRead = [
                     lesson.title,
                     "Teoria",
                     ...lesson.content.map(b => typeof b.content === 'string' ? b.content.replace(/\*\*/g, '').replace(/`/g, '') : ''),
                     lesson.tips.length > 0 ? "Dicas Importantes" : "",
                     ...lesson.tips
                   ].join(". ");
                   toggle(textToRead);
                }}
                style={styles.ttsButton}
              >
                  {isSpeaking ? (
                      <Square size={24} color="white" fill="white" />
                  ) : (
                      <Volume2 size={24} color="white" />
                  )}
              </TouchableOpacity>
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
              <Lightbulb color={colors.notification} size={18} />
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
                style={[styles.iconBox, { backgroundColor: colors.primary }]}
              >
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
      <ConnectionStatusBannerComponent />
      <AlertComponent />
    </SafeAreaView>
  );
}

const getStyles = (colors: Record<string, any>, unitColor: string) =>
  StyleSheet.create({
    scrollContainer: {
      paddingBottom: 40,
      alignItems: "center",
      gap: 15,
    },
    headerContainer: {
      backgroundColor: unitColor,
      borderRadius: 20,
      paddingBottom: 10,
      width: "95%",
    },
    backButton: {
      flexDirection: "row",
      alignItems: "center",
      padding: 10,
    },
    backText: { color: "white", marginLeft: 4, fontFamily: "SpaceGroteskBold", fontSize: 16 },
    lessonHeader: {
      paddingHorizontal: 16,
    },
    lessonTitleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
    lessonIconBox: {
      padding: 12,
      borderRadius: 16,
      backgroundColor: colors.card,
    },
    ttsButton: {
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
    },
    lessonTitle: { color: "white", fontSize: 24, fontFamily: "SpaceGroteskBold", flex: 1 },
    section: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 20,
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
      borderRadius: 12,
      marginRight: 12,
      backgroundColor: colors.primary,
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 20,
      fontFamily: "SpaceGroteskBold",
    },
    sectionSubtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 14,
      marginBottom: 16,
      fontFamily: "InterRegular",
    },
    heading1: {
      color: colors.text,
      fontSize: 22,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 8,
      marginTop: 12,
    },
    heading2: {
      color: colors.primary,
      fontSize: 18,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 8,
      marginTop: 10,
    },
    heading3: {
      color: colors.text,
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 6,
      marginTop: 8,
    },
    paragraph: {
      color: colors.text,
      fontSize: 15,
      lineHeight: 24,
      opacity: 0.8,
      fontFamily: "InterMedium",
    },
    listItemContainer: {
      flexDirection: "row",
      marginBottom: 8,
      paddingLeft: 4,
    },
    listItemBullet: {
      color: colors.primary,
      marginRight: 8,
      fontSize: 15,
      lineHeight: 24,
      fontFamily: "SpaceGroteskBold",
    },
    listItemText: {
      color: colors.text,
      opacity: 0.8,
      fontSize: 15,
      lineHeight: 24,
      flex: 1,
      fontFamily: "InterMedium",
    },
    boldText: {
      fontFamily: "SpaceGroteskBold",
      color: colors.primary,
    },
    inlineCodeText: {
      backgroundColor: colors.border,
      color: colors.text,
      fontFamily: "JetBrainsMonoRegular",
      borderRadius: 4,
      paddingHorizontal: 5,
      marginHorizontal: 2,
    },
    tipBox: {
      flexDirection: "row",
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginTop: 16,
      borderColor: colors.notification,
      borderWidth: 1,
      gap: 12,
      alignItems: "center",
    },
    tipText: {
      color: colors.text,
      opacity: 0.8,
      fontSize: 14,
      flex: 1,
      lineHeight: 20,
      fontFamily: "InterMedium",
    },
    exampleBox: {
      backgroundColor: colors.background,
      borderRadius: 16,
      padding: 12,
      marginTop: 14,
    },
    exampleTitle: { color: colors.text, fontFamily: "SpaceGroteskBold", marginBottom: 8 },
    codeBox: {
      backgroundColor: "#000",
      borderRadius: 12,
      padding: 16,
      marginBottom: 6,
    },
    codeText: { color: "#49CC02", fontFamily: "JetBrainsMonoRegular", fontSize: 14 },
    resourceListContainer: {
      gap: 12,
    },
    resourceBox: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.background,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 16,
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
      fontFamily: "SpaceGroteskBold",
      fontSize: 15,
      marginBottom: 2,
    },
    resourceDescription: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 12,
      fontFamily: "InterRegular",
    },
  });
