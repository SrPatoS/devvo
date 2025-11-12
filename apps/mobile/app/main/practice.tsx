import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Rocket,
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
import { useTheme } from "@react-navigation/native";

import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { AltButtonComponent } from "@/components/ui/alt-button.component";
import { ProgressComponent } from "@/components/ui/progress.component";

import { Lesson } from "@/hooks/use-lesson-by-unit";
import { usePracticeByLesson } from "@/hooks/use-practice-by-lesson";
import {
  AnswerPayload,
  PracticeResultPayload,
  useSavePractice,
} from "@/hooks/use-save-practice";
import { Unit } from "@/hooks/use-unit";

export default function PracticePage() {
  const router = useRouter();
  const searchParams = useLocalSearchParams();
  const lessonData = JSON.parse(searchParams.lessonData) as Lesson;
  const unitData = JSON.parse(searchParams.unitData) as Unit;
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [isCompleted, setIsCompleted] = useState(false);
  const [recordedAnswers, setRecordedAnswers] = useState<AnswerPayload[]>([]);
  const [saveAttempted, setSaveAttempted] = useState(false);

  const { data: practiceData } = usePracticeByLesson(lessonData._id);

  const {
    mutateAsync: save,
    isPending,
    isSuccess,
    isError,
  } = useSavePractice();

  const navigateToLesson = () =>
    router.push({
      pathname: "/main/lesson",
      params: { unitData: JSON.stringify(lessonData) },
    });

  const navigateToModules = () => router.push("/main/dashboard");

  const executeSave = useCallback(async () => {
    const finalScore = Math.round(score);
    const totalStars =
      finalScore >= 80 ? 3 : finalScore >= 60 ? 2 : finalScore >= 40 ? 1 : 0;
    const xpEarned = Math.round((finalScore / 100) * lessonData.practiceXP);

    const payload: PracticeResultPayload = {
      unitId: unitData.id,
      lessonId: lessonData._id,
      practiceId: practiceData!._id,
      score: finalScore,
      stars: totalStars,
      xpEarned,
      answers: recordedAnswers,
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
    return null;
  }

  const question = practiceData.questions[currentQuestionIndex];
  const progress =
    ((currentQuestionIndex + 1) / practiceData.questions.length) * 100;
  const isCorrect = selectedAnswer === question.correctAnswer;
  const pointsPerQuestion = 100 / practiceData.questions.length;

  const handleAnswerSelect = (index: number) => {
    if (showFeedback) return;

    setSelectedAnswer(index);
    setShowFeedback(true);

    const isAnswerCorrect = index === question.correctAnswer;
    const selectedText = question.options[index];

    setRecordedAnswers((prev) => [
      ...prev,
      {
        questionOrder: question.order,
        questionText: question.question,
        selectedAnswerIndex: index,
        selectedAnswerText: selectedText,
        isCorrect: isAnswerCorrect,
      },
    ]);

    if (isAnswerCorrect) {
      setScore((prev) => prev + pointsPerQuestion);
    } else {
      if (hearts > 1) {
        setHearts((prev) => prev - 1);
      } else {
        setHearts(0);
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
      <SafeAreaView
        style={{ backgroundColor: colors.notification, height: "100%" }}
      >
        <StatusBar style="light" backgroundColor={colors.notification} />
        <View style={styles.completionContainer}>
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
                  color={
                    star <= totalStars ? colors.notification : colors.border
                  }
                  fill={
                    star <= totalStars ? colors.notification : "transparent"
                  }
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
                  <Text style={[styles.btnText, { color: "white" }]}>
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
                <Text style={[styles.statusText, { color: colors.notification }]}>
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
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ backgroundColor: unitData.color, flex: 1 }}>
      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 100, gap: 15 }}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ChevronLeft color="white" size={20} />
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>

        <View style={styles.headerProgress}>
          <View style={styles.headerInfo}>
            <View style={styles.statItem}>
              <Rocket color={colors.primary} size={20} />
              <Text style={styles.headerText}>
                Questão {currentQuestionIndex + 1}/
                {practiceData.questions.length}
              </Text>
            </View>
            <View style={styles.statItem}>
              <View style={styles.scoreBadge}>
                <Zap color={colors.primary} size={16} />
                <Text style={styles.scoreText}>{Math.round(score)}</Text>
              </View>
              <View style={styles.heartsContainer}>
                {Array.from({ length: 3 }).map((_, i) => (
                  <Heart
                    key={i}
                    size={20}
                    color={i < hearts ? colors.notification : colors.border}
                    fill={i < hearts ? colors.notification : "transparent"}
                  />
                ))}
              </View>
            </View>
          </View>
          <ProgressComponent value={progress} />
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.questionCard}>
            <Text style={styles.questionText}>{question.question}</Text>
            {question.code && (
              <View style={styles.codeBox}>
                <Text style={styles.codeText}>{question.code}</Text>
              </View>
            )}
          </View>

          <View style={{ gap: 12 }}>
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
                    showCorrect && styles.correctOption,
                    showIncorrect && styles.incorrectOption,
                    isSelected && !showFeedback && styles.selectedOption,
                  ]}
                >
                  <Text style={styles.optionText}>{option}</Text>
                  {showCorrect && (
                    <CheckCircle2 color={colors.primary} size={24} />
                  )}
                  {showIncorrect && (
                    <XCircle color={colors.notification} size={24} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {showFeedback && (
          <View style={{ backgroundColor: colors.background, borderRadius: 30 }}>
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
                colors={colors.primary}
                style={{ marginTop: 12 }}
              >
                <Text style={[styles.btnText, { color: "white" }]}>
                  {currentQuestionIndex < practiceData.questions.length - 1
                    ? "Próxima Questão"
                    : "Ver Resultados"}
                </Text>
                <ChevronRight color="white" size={20} />
              </AltButtonComponent>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    contentContainer: { backgroundColor: colors.card, padding: 20, borderRadius: 30 },
    backButton: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 16,
    },
    backText: { color: "white", marginLeft: 4, fontSize: 16 },
    headerProgress: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    headerInfo: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 8,
    },
    headerText: { color: colors.text, fontSize: 16 },
    scoreBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      backgroundColor: "rgba(128, 128, 128, 0.1)",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    scoreText: { color: colors.primary, fontWeight: "bold" },
    heartsContainer: { flexDirection: "row", gap: 4 },
    questionCard: {
      borderRadius: 30,
      padding: 16,
      marginBottom: 24,
    },
    questionText: {
      color: colors.text,
      fontSize: 24,
      lineHeight: 24,
      textAlign: "center",
    },
    codeBox: {
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      borderRadius: 10,
      padding: 12,
      marginTop: 12,
    },
    codeText: { color: "#49CC02", fontFamily: "monospace", fontSize: 14 },
    optionButton: {
      backgroundColor: colors.background,
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: colors.border,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    selectedOption: {
      borderColor: colors.primary,
    },
    correctOption: {
      borderColor: colors.primary,
      backgroundColor: "rgba(34,197,94,0.2)",
    },
    incorrectOption: {
      borderColor: colors.notification,
      backgroundColor: "rgba(239,68,68,0.2)",
    },
    optionText: { color: colors.text, fontSize: 16, flex: 1 },
    feedbackBox: {
      borderRadius: 30,
      padding: 16,
      borderWidth: 2,
    },
    correctFeedback: {
      backgroundColor: "rgba(34,197,94,0.2)",
      borderColor: colors.primary,
    },
    incorrectFeedback: {
      backgroundColor: "rgba(239,68,68,0.2)",
      borderColor: colors.notification,
    },
    feedbackTitle: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 8,
    },
    feedbackText: { color: colors.text, fontSize: 14, lineHeight: 20 },
    btnText: { color: colors.text, fontWeight: "600", fontSize: 16 },
    completionContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 16,
    },
    completionCard: {
      backgroundColor: colors.card,
      borderRadius: 24,
      padding: 24,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: "center",
      width: "100%",
    },
    completionTrophyCircle: {
      backgroundColor: colors.primary,
      borderRadius: 50,
      padding: 16,
      marginBottom: 16,
      elevation: 8,
    },
    completionTitle: {
      color: colors.text,
      fontSize: 28,
      fontWeight: "bold",
    },
    completionSubtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 16,
      marginBottom: 24,
    },
    completionStars: {
      flexDirection: "row",
      gap: 8,
      marginBottom: 24,
    },
    completionStats: {
      width: "100%",
      borderRadius: 16,
      padding: 16,
      marginBottom: 24,
      gap: 12,
    },
    statRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "rgba(128, 128, 128, 0.1)",
      padding: 15,
      borderRadius: 15,
      borderColor: colors.border,
      borderWidth: 1,
    },
    statItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    statLabel: { color: colors.text, fontSize: 16 },
    statValue: { color: colors.primary, fontSize: 16, fontWeight: "bold" },
    reviewButton: {
      marginTop: 12,
      padding: 12,
    },
    reviewButtonText: {
      color: colors.primary,
      fontSize: 16,
      fontWeight: "600",
    },
    statusContainer: {
      alignItems: "center",
      gap: 8,
      minHeight: 80,
      justifyContent: "center",
    },
    statusText: {
      color: colors.primary,
      fontSize: 16,
      fontWeight: "600",
    },
  });