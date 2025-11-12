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

import { theme } from "@/constants/theme";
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
  const searchParams = useLocalSearchParams() as any;
  const lessonData = JSON.parse(searchParams.lessonData) as Lesson;
  const unitData = JSON.parse(searchParams.unitData) as Unit;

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
        style={{ backgroundColor: theme.finishedPractice, height: "100%" }}
      >
        <StatusBar style="light" backgroundColor={theme.finishedPractice} />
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
                    star <= totalStars ? theme.finishedPractice : theme.border
                  }
                  fill={
                    star <= totalStars ? theme.finishedPractice : "transparent"
                  }
                />
              ))}
            </View>

            <View style={styles.completionStats}>
              <View style={styles.statRow}>
                <View style={styles.statItem}>
                  <Zap color={theme.primary} size={20} />
                  <Text style={styles.statLabel}>Pontuação</Text>
                </View>
                <Text style={styles.statValue}>{finalScore}/100</Text>
              </View>
              <View style={styles.statRow}>
                <View style={styles.statItem}>
                  <Sparkles color={theme.primary} size={20} />
                  <Text style={styles.statLabel}>XP Conquistado</Text>
                </View>
                <Text style={styles.statValue}>+{xpEarned} XP</Text>
              </View>
            </View>

            {isPending && (
              <View style={styles.statusContainer}>
                <ActivityIndicator size="small" color={theme.primary} />
                <Text style={styles.statusText}>Salvando seu progresso...</Text>
              </View>
            )}

            {isSuccess && (
              <>
                <AltButtonComponent
                  onPress={navigateToModules}
                  colors={theme.secondary}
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
                <Text style={[styles.statusText, { color: theme.errorText }]}>
                  Erro ao salvar.
                </Text>
                <AltButtonComponent
                  onPress={executeSave}
                  colors={theme.primary}
                  style={{ marginTop: 12 }}
                >
                  <Text style={[styles.btnText, { color: theme.font }]}>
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
              <Rocket color={theme.primary} size={20} />
              <Text style={styles.headerText}>
                Questão {currentQuestionIndex + 1}/
                {practiceData.questions.length}
              </Text>
            </View>
            <View style={styles.statItem}>
              <View style={styles.scoreBadge}>
                <Zap color={theme.primary} size={16} />
                <Text style={styles.scoreText}>{Math.round(score)}</Text>
              </View>
              <View style={styles.heartsContainer}>
                {Array.from({ length: 3 }).map((_, i) => (
                  <Heart
                    key={i}
                    size={20}
                    color={i < hearts ? theme.errorText : theme.border}
                    fill={i < hearts ? theme.errorText : "transparent"}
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
                    <CheckCircle2 color={theme.secondary} size={24} />
                  )}
                  {showIncorrect && (
                    <XCircle color={theme.errorText} size={24} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {showFeedback && (
          <View style={{ backgroundColor: "white", borderRadius: 30 }}>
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
                colors={theme.secondary}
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

const styles = StyleSheet.create({
  container: {},
  contentContainer: { backgroundColor: "white", padding: 20, borderRadius: 30 },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  backText: { color: "white", marginLeft: 4, fontSize: 16 },
  headerProgress: {
    backgroundColor: theme.background,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: theme.border,
  },
  headerInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  headerText: { color: theme.font, fontSize: 16 },
  scoreBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: theme.container,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  scoreText: { color: theme.primary, fontWeight: "bold" },
  heartsContainer: { flexDirection: "row", gap: 4 },
  questionCard: {
    borderRadius: 30,
    padding: 16,
    marginBottom: 24,
  },
  questionText: {
    color: theme.font,
    fontSize: 24,
    lineHeight: 24,
    textAlign: "center",
  },
  codeBox: {
    backgroundColor: theme.codeBackground,
    borderRadius: 10,
    padding: 12,
    marginTop: 12,
  },
  codeText: { color: theme.codeText, fontFamily: "monospace", fontSize: 14 },
  optionButton: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.border,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectedOption: {
    borderColor: theme.primary,
  },
  correctOption: {
    borderColor: theme.secondary,
    backgroundColor: "rgba(34,197,94,0.2)",
  },
  incorrectOption: {
    borderColor: theme.errorRed,
    backgroundColor: "rgba(239,68,68,0.2)",
  },
  optionText: { color: theme.font, fontSize: 16, flex: 1 },
  feedbackBox: {
    //marginTop: 24,
    borderRadius: 30,
    padding: 16,
    borderWidth: 2,
  },
  correctFeedback: {
    backgroundColor: "rgba(34,197,94,0.2)",
    borderColor: theme.secondary,
  },
  incorrectFeedback: {
    backgroundColor: "rgba(239,68,68,0.2)",
    borderColor: theme.errorRed,
  },
  feedbackTitle: {
    color: theme.font,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  feedbackText: { color: theme.font, fontSize: 14, lineHeight: 20 },
  btnText: { color: theme.font, fontWeight: "600", fontSize: 16 },
  completionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  completionCard: {
    backgroundColor: "white",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    width: "100%",
  },
  completionTrophyCircle: {
    backgroundColor: theme.secondary,
    borderRadius: 50,
    padding: 16,
    marginBottom: 16,
    elevation: 8,
  },
  completionTitle: {
    color: theme.font,
    fontSize: 28,
    fontWeight: "bold",
  },
  completionSubtitle: {
    color: theme.secondaryFont,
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
    //backgroundColor: "rgba(0,0,0,0.2)",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    gap: 12,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: theme.container,
    padding: 15,
    borderRadius: 15,
    borderColor: theme.border,
    borderWidth: 1,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statLabel: { color: theme.font, fontSize: 16 },
  statValue: { color: theme.primary, fontSize: 16, fontWeight: "bold" },
  reviewButton: {
    marginTop: 12,
    padding: 12,
  },
  reviewButtonText: {
    color: theme.primary,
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
    color: theme.primary,
    fontSize: 16,
    fontWeight: "600",
  },
});
