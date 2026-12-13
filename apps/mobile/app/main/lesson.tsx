import { useTheme } from "expo-router";
import { Bot, ChevronLeft, Code2, Play } from "lucide-react-native";
import {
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
import { AppBackground } from "@/components/ui/app-background.component";
import { Skeleton } from "@/components/ui/skeleton.component";
import { useColorScheme } from "@/components/useColorScheme";

import { Analytics } from "@/libs/analytics";

import { useCustomAlert } from "@/hooks/use-custom-alert";
import { useLessonByUnit } from "@/hooks/use-lesson-by-unit";
import { Unit } from "@/hooks/use-unit";

export default function LessonPage() {
  const searchParams = useLocalSearchParams();
  const unitData = JSON.parse(searchParams.unitData as string) as Unit;
  const router = useRouter();
  const { data: lesson } = useLessonByUnit(unitData.id);
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const colorScheme = useColorScheme();
  const styles = getStyles(colors, unitData.color);
  const { AlertComponent } = useCustomAlert();

  const navigateToPractice = () => {
    router.navigate({
      pathname: "/main/practice",
      params: {
        lessonData: JSON.stringify(lesson),
        unitData: JSON.stringify(unitData),
      },
    });
    Analytics.logEvent("lesson_start", {
      lesson_id: lesson?._id,
      lesson_title: lesson?.title,
      unit_id: unitData.id,
    });
  };

  if (!lesson) {
    return (
      <AppBackground>
      <SafeAreaView style={{ flex: 1, backgroundColor: "transparent", padding: 20 }}>
        <Skeleton width="100%" height={200} borderRadius={20} />
        <View style={{ marginTop: 40, alignItems: 'center' }}>
          <Skeleton width={160} height={160} borderRadius={80} />
          <View style={{ marginTop: 20, width: '100%', alignItems: 'center' }}>
            <Skeleton width="85%" height={80} borderRadius={20} />
          </View>
        </View>
        <View style={{ marginTop: 40, width: '100%', alignItems: 'center' }}>
          <Skeleton width="95%" height={60} borderRadius={16} />
        </View>
      </SafeAreaView>
      </AppBackground>
    );
  }

  return (
    <AppBackground>
    <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }}>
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
            onPress={() => router.navigate("/main/(tabs)/dashboard")}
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
            </View>
          </View>
        </View>

        <View style={styles.mascotContainer}>
          <View
            style={[styles.mascotCircle, { backgroundColor: unitData.color }]}
          >
            <Bot size={100} color="white" />
          </View>
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>
              Olá! Vamos dominar {lesson.title} hoje?
            </Text>
            <View style={styles.speechArrow} />
          </View>
        </View>

        <AltButtonComponent
          style={{ width: "95%", height: 60 }}
          colors={String(colors.primary)}
          onPress={navigateToPractice}
        >
          <Play size={20} color="white" />
          <Text style={{ color: "white", fontWeight: "600", fontSize: 16 }}>
            Começar Exercícios
          </Text>
        </AltButtonComponent>
      </ScrollView>
      <AlertComponent />
    </SafeAreaView>
    </AppBackground>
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
      borderRadius: 8,
      paddingBottom: 10,
      width: "95%",
    },
    backButton: {
      flexDirection: "row",
      alignItems: "center",
      padding: 10,
    },
    backText: {
      color: "white",
      marginLeft: 4,
      fontFamily: "SpaceGroteskBold",
      fontSize: 16,
    },
    lessonHeader: {
      paddingHorizontal: 16,
    },
    lessonTitleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
    lessonIconBox: {
      padding: 12,
      borderRadius: 8,
      backgroundColor: colors.surface || colors.card,
    },

    lessonTitle: {
      color: "white",
      fontSize: 24,
      fontFamily: "SpaceGroteskBold",
      flex: 1,
    },
    mascotContainer: {
      alignItems: "center",
      marginTop: 40,
      marginBottom: 20,
    },
    mascotCircle: {
      width: 160,
      height: 160,
      borderRadius: 80,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 4.65,
      elevation: 8,
    },
    speechBubble: {
      backgroundColor: colors.surface || colors.card,
      padding: 20,
      borderRadius: 8,
      width: "85%",
      borderWidth: 2,
      borderColor: colors.grid || colors.border,
      position: "relative",
    },
    speechText: {
      color: colors.text,
      fontSize: 18,
      fontFamily: "SpaceGroteskBold",
      textAlign: "center",
      lineHeight: 26,
    },
    speechArrow: {
      position: "absolute",
      top: -10,
      alignSelf: "center",
      width: 0,
      height: 0,
      borderLeftWidth: 10,
      borderRightWidth: 10,
      borderBottomWidth: 10,
      borderLeftColor: "transparent",
      borderRightColor: "transparent",
      borderBottomColor: colors.border,
    },
  });
