import { useTheme } from "@react-navigation/native";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
  Star,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react-native";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useLocalSearchParams, useRouter } from "expo-router";

import { AltButtonComponent } from "@/components/ui/alt-button.component";
import { ConnectionStatusBannerComponent } from "@/components/ui/connection-status-banner.component";
import { ProgressComponent } from "@/components/ui/progress.component";

import { Lesson } from "@/hooks/use-lesson-by-unit";
import { usePracticeByLesson } from "@/hooks/use-practice-by-lesson";
import {
  AnswerPayload,
  PracticeResultPayload,
  useSavePractice,
} from "@/hooks/use-save-practice";
import { Unit } from "@/hooks/use-unit";
import { useSounds } from "@/contexts/sound.context";

export default function PracticePage() {
  const router = useRouter();
  const searchParams = useLocalSearchParams();
  const lessonData = JSON.parse(searchParams.lessonData as string) as Lesson;
  const unitData = JSON.parse(searchParams.unitData as string) as Unit;
  const { colors } = useTheme();
  const styles = getStyles(colors, unitData.color);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [isCompleted, setIsCompleted] = useState(false);
  const [recordedAnswers, setRecordedAnswers] = useState<AnswerPayload[]>([]);
  const [saveAttempted, setSaveAttempted] = useState(false);
  
  const { playSound } = useSounds();

  const { data: practiceData } = usePracticeByLesson(lessonData._id);
  const {
    mutateAsync: save,
    isPending,
    isSuccess,
    isError,
  } = useSavePractice();

  const navigateToLesson = () => router.back();
  const navigateToModules = () => router.replace("/main/dashboard");

  useEffect(() => {
    if (isCompleted) {
      playSound("success");
    }
  }, [isCompleted]);

  const executeSave = useCallback(async () => {
    const finalScore = Math.round(score);
    const totalStars =
      finalScore >= 80 ? 3 : finalScore >= 60 ? 2 : finalScore >= 40 ? 1 : 0;
    const xpEarned = Math.round((finalScore / 100) * lessonData.practiceXP);

    const now = new Date();
    now.setHours(now.getHours() - 3);

    const payload: PracticeResultPayload = {
      unitId: unitData.id,
      lessonId: lessonData._id,
      practiceId: practiceData!._id,
      score: finalScore,
      stars: totalStars,
      xpEarned,
      answers: recordedAnswers,
      date: now,
    };

    await save(payload);
  }, [score, recordedAnswers, lessonData, unitData, practiceData, save]);

  useEffect(() => {
    if (isCompleted && !saveAttempted) {
      executeSave();
      setSaveAttempted(true);
    }
  }, [isCompleted, saveAttempted, executeSave]);

  if (!practiceData) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator color={colors.primary} />
      </SafeAreaView>
    );
  }

  const question = practiceData.questions[currentQuestionIndex];
  const progress =
    ((currentQuestionIndex + 1) / practiceData.questions.length) * 100;
  const isCorrect = selectedAnswer === question.correctAnswer;
  const pointsPerQuestion = 100 / practiceData.questions.length;

  const handleAnswerSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
  };

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return;
    
    setShowFeedback(true);

    const isAnswerCorrect = selectedAnswer === question.correctAnswer;

    const answerData: AnswerPayload = {
      questionOrder: currentQuestionIndex,
      questionText: question.question,
      selectedAnswerIndex: selectedAnswer,
      selectedAnswerText: question.options[selectedAnswer],
      isCorrect: isAnswerCorrect,
    };
    setRecordedAnswers((prev) => [...prev, answerData]);

    if (isAnswerCorrect) {
      setScore((prev) => prev + pointsPerQuestion);
    } else {
      setHearts((prev) => Math.max(0, prev - 1));
      if (hearts <= 1) {
        setIsCompleted(true);
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < practiceData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setIsCompleted(true);
    }
  };

  if (isCompleted) {
    const finalScore = Math.round(score);
    const totalStars =
      finalScore >= 80 ? 3 : finalScore >= 60 ? 2 : finalScore >= 40 ? 1 : 0;
    const xpEarned = Math.round((finalScore / 100) * lessonData.practiceXP);

    return (
      <SafeAreaView style={styles.completionSafeArea}>
        <ScrollView contentContainerStyle={styles.completionContainer}>
          <View style={styles.completionCard}>
            <View style={styles.completionTrophyCircle}>
              <Trophy size={64} color="white" />
            </View>
            <Text style={styles.completionTitle}>Lição Concluída!</Text>
            <Text style={styles.completionSubtitle}>
              Você arrasou, explorador!
            </Text>

            <View style={styles.completionStars}>
              {[1, 2, 3].map((star) => (
                <Star
                  key={star}
                  size={48}
                  color={star <= totalStars ? "#ffc700" : colors.border}
                  fill={star <= totalStars ? "#ffc700" : "transparent"}
                />
              ))}
            </View>

            <View style={styles.completionStats}>
              <View style={styles.statRow}>
                <View style={styles.statItem}>
                  <Zap color={colors.primary} size={20} />
                  <Text style={styles.statLabel}>Pontuação</Text>
                </View>
                <Text style={styles.statValue}>{finalScore}/100</Text>
              </View>
              <View style={styles.statRow}>
                <View style={styles.statItem}>
                  <Sparkles color={colors.primary} size={20} />
                  <Text style={styles.statLabel}>XP Conquistado</Text>
                </View>
                <Text style={styles.statValue}>+{xpEarned} XP</Text>
              </View>
            </View>

            {isPending && (
              <View style={styles.statusContainer}>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={styles.statusText}>Salvando seu progresso...</Text>
              </View>
            )}
            {isSuccess && (
              <>
                <AltButtonComponent
                  onPress={navigateToModules}
                  colors={colors.primary}
                >
                  <Trophy size={20} color="white" />
                  <Text style={{ color: "white", fontFamily: "SpaceGroteskBold" }}>
                    Continuar Aprendendo
                  </Text>
                </AltButtonComponent>
                <TouchableOpacity
                  onPress={navigateToLesson}
                  style={styles.reviewButton}
                >
                  <Text style={styles.reviewButtonText}>Revisar Lição</Text>
                </TouchableOpacity>
              </>
            )}
            {isError && (
              <View style={styles.statusContainer}>
                <Text
                  style={[styles.statusText, { color: colors.notification }]}
                >
                  Erro ao salvar.
                </Text>
                <AltButtonComponent
                  onPress={executeSave}
                  colors={colors.primary}
                  style={{ marginTop: 12 }}
                >
                  <Text style={[styles.btnText, { color: colors.text }]}>
                    Tentar Novamente
                  </Text>
                </AltButtonComponent>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ChevronLeft color="white" size={24} />
        </TouchableOpacity>
        <View style={{ flex: 1, paddingHorizontal: 10 }}>
          <ProgressComponent value={progress} />
        </View>
        <View style={styles.heartsContainer}>
          {Array.from({ length: 3 }).map((_, i) => (
            <Heart
              key={i}
              size={24}
              color={i < hearts ? "#ff4d4d" : colors.border}
              fill={i < hearts ? "#ff4d4d" : "transparent"}
            />
          ))}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.questionText}>{question.question}</Text>
        {question.code && (
          <View style={styles.codeBox}>
            <Text style={styles.codeText}>{question.code}</Text>
          </View>
        )}

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectOption = index === question.correctAnswer;
            const showCorrect = showFeedback && isCorrectOption;
            const showIncorrect = showFeedback && isSelected && !isCorrect;

            return (
              <TouchableOpacity
                key={index}
                disabled={showFeedback}
                onPress={() => handleAnswerSelect(index)}
                style={[
                  styles.optionButton,
                  isSelected && styles.selectedOption,
                  showCorrect && styles.correctOption,
                  showIncorrect && styles.incorrectOption,
                ]}
              >
                <Text style={styles.optionText}>{option}</Text>
                {showCorrect && <CheckCircle2 color={"#00c853"} size={24} />}
                {showIncorrect && <XCircle color={"#ff4d4d"} size={24} />}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {!showFeedback && (
        <View style={styles.footerContainer}>
          <AltButtonComponent
            onPress={handleCheckAnswer}
            colors={selectedAnswer !== null ? colors.primary : colors.border}
            disabled={selectedAnswer === null}
            style={{ opacity: selectedAnswer !== null ? 1 : 0.5 }}
          >
            <Text style={{ color: "white", fontFamily: "SpaceGroteskBold", fontSize: 16 }}>
              Verificar
            </Text>
          </AltButtonComponent>
        </View>
      )}

      {showFeedback && (
        <View
          style={[
            styles.feedbackBox,
            isCorrect ? styles.correctFeedback : styles.incorrectFeedback,
          ]}
        >
          <Text style={styles.feedbackTitle}>
            {isCorrect ? "Correto! 🎉" : "Ops! Não foi dessa vez"}
          </Text>
          <Text style={styles.feedbackText}>{question.explanation}</Text>
          <AltButtonComponent
            onPress={handleNextQuestion}
            colors={isCorrect ? "#00c853" : "#ff4d4d"}
            style={{ marginTop: 12 }}
          >
            <Text style={{ color: "white", fontFamily: "SpaceGroteskBold" }}>
              {currentQuestionIndex < practiceData.questions.length - 1
                ? "Próxima Questão"
                : "Ver Resultados"}
            </Text>
            <ChevronRight color="white" size={20} />
          </AltButtonComponent>
        </View>
      )}
      <ConnectionStatusBannerComponent />
    </SafeAreaView>
  );
}

const getStyles = (colors: Record<string, any>, unitColor: string) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: unitColor },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 10,
    },
    backButton: { padding: 4 },
    heartsContainer: { flexDirection: "row", gap: 6 },
    contentContainer: {
      flexGrow: 1,
      backgroundColor: colors.background,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 20,
      paddingTop: 30,
    },
    questionText: {
      color: colors.text,
      fontSize: 22,
      fontFamily: "SpaceGroteskBold",
      textAlign: "center",
      marginBottom: 20,
    },
    codeBox: {
      backgroundColor: "#000",
      borderRadius: 12,
      padding: 16,
      marginVertical: 12,
    },
    codeText: { color: "#49CC02", fontFamily: "JetBrainsMonoRegular", fontSize: 14 },
    optionsContainer: { gap: 12, marginTop: 20 },
    optionButton: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      borderWidth: 2,
      borderColor: colors.border,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    selectedOption: { borderColor: colors.primary },
    correctOption: { borderColor: "#00c853" },
    incorrectOption: { borderColor: "#ff4d4d" },
    optionText: { color: colors.text, fontSize: 16, flex: 1, fontFamily: "InterMedium" },
    feedbackBox: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      padding: 20,
      paddingBottom: 50,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
    },
    correctFeedback: { backgroundColor: "#00c853" },
    incorrectFeedback: { backgroundColor: "#ff4d4d" },
    feedbackTitle: {
      color: "white",
      fontSize: 20,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 8,
    },
    feedbackText: {
      color: "white",
      fontSize: 15,
      lineHeight: 22,
      opacity: 0.9,
      fontFamily: "InterRegular",
    },
    btnText: { color: colors.text, fontFamily: "SpaceGroteskBold", fontSize: 16 },
    completionSafeArea: { flex: 1, backgroundColor: colors.background },
    completionContainer: { flexGrow: 1, justifyContent: "center", padding: 20 },
    completionCard: {
      backgroundColor: colors.card,
      borderRadius: 24,
      padding: 24,
      alignItems: "center",
    },
    completionTrophyCircle: {
      backgroundColor: colors.primary,
      width: 100,
      height: 100,
      borderRadius: 50,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 20,
    },
    completionTitle: {
      color: colors.text,
      fontSize: 28,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 8,
    },
    completionSubtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 16,
      marginBottom: 24,
      textAlign: "center",
      fontFamily: "InterRegular",
    },
    completionStars: { flexDirection: "row", gap: 8, marginBottom: 24 },
    completionStats: { width: "100%", gap: 12, marginBottom: 24 },
    statRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: colors.background,
      padding: 16,
      borderRadius: 16,
    },
    statItem: { flexDirection: "row", alignItems: "center", gap: 8 },
    statLabel: { color: colors.text, fontSize: 16, fontFamily: "InterMedium" },
    statValue: { color: colors.primary, fontSize: 16, fontFamily: "SpaceGroteskBold" },
    reviewButton: { marginTop: 12, padding: 12 },
    reviewButtonText: {
      color: colors.primary,
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
    },
    statusContainer: {
      alignItems: "center",
      gap: 8,
      minHeight: 80,
      justifyContent: "center",
    },
    statusText: { color: colors.primary, fontSize: 16, fontFamily: "InterMedium" },
    footerContainer: {
      padding: 20,
      backgroundColor: colors.background,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
  });
