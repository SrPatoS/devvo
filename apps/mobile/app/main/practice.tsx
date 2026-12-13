import { useTheme } from "expo-router";
import {
  Bot,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
  Trophy,
  X,
  XCircle,
  Zap,
} from "lucide-react-native";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  // Add Pressable
  View,
} from "react-native";
import { KEYWORDS } from "@/constants/keywords";
import { Skeleton } from "@/components/ui/skeleton.component";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useUserProfile } from "@/hooks/use-user-profile";
import api from "@/libs/axios";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { ColorHelper } from "@/helpers/color.helper";
import { useLocalSearchParams, useRouter } from "expo-router";

import { AltButtonComponent } from "@/components/ui/alt-button.component";
import { ProgressComponent } from "@/components/ui/progress.component";

import { useErrorReporting } from "@/hooks/use-error-reporting";
import { useAudio } from "@/hooks/use-audio";
// Add ColorHelper

import { Lesson } from "@/hooks/use-lesson-by-unit";
import {
  QuestionType,
  usePracticeByLesson,
} from "@/hooks/use-practice-by-lesson";
import {
  AnswerPayload,
  PracticeResultPayload,
  useSavePractice,
} from "@/hooks/use-save-practice";
import { Unit, useUnit } from "@/hooks/use-unit";
import { GamifiedXPBar } from "@/components/ui/gamified-xp-bar.component";

export default function PracticePage() {
  const router = useRouter();
  const searchParams = useLocalSearchParams();
  const lessonData = JSON.parse(searchParams.lessonData as string) as Lesson;
  const unitData = JSON.parse(searchParams.unitData as string) as Unit;
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = getStyles(colors, unitData.color, insets);
  const { playWin, playDefeat } = useAudio();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [textAnswer, setTextAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const { data: userProfile } = useUserProfile();
  const [hearts, setHearts] = useState<number | null>(null);

  useEffect(() => {
    if (userProfile?.hearts !== undefined && hearts === null) {
      setHearts(Math.max(userProfile.hearts, 2));
    }
  }, [userProfile, hearts]);

  const currentHearts = hearts ?? (userProfile?.hearts !== undefined ? Math.max(userProfile.hearts, 2) : 5);


  const [isCompleted, setIsCompleted] = useState(false);
  const [initialXpState, setInitialXpState] = useState<{ xp: number, nextLevelXp: number } | null>(null);

  useEffect(() => {
    if (isCompleted && userProfile && !initialXpState) {
      setInitialXpState({
        xp: userProfile.xp,
        nextLevelXp: userProfile.nextLevelXp || 100
      });
    }
  }, [isCompleted, userProfile, initialXpState]);
  const [recordedAnswers, setRecordedAnswers] = useState<AnswerPayload[]>([]);
  const [saveAttempted, setSaveAttempted] = useState(false);
  const [lastResult, setLastResult] = useState<{ isCorrect: boolean } | null>(
    null,
  );

  const { data: unitList } = useUnit(unitData.languageId || unitData.language);

  const nextUnit = useMemo(() => {
    if (!unitList) return null;
    const currentIndex = unitList.findIndex((u) => u.id === unitData.id);
    if (currentIndex !== -1 && currentIndex < unitList.length - 1) {
      return unitList[currentIndex + 1];
    }
    return null;
  }, [unitList, unitData.id]);


  const [suggestions, setSuggestions] = useState<string[]>([]);
  const languageKey = useMemo(() => {
    const raw = unitData.language || unitData.languageId || "javascript";
    return raw.toLowerCase().trim();
  }, [unitData.language, unitData.languageId]);

  const availableKeywords = useMemo(() => {
    return KEYWORDS[languageKey] || KEYWORDS["js"] || KEYWORDS["javascript"] || [];
  }, [languageKey]);

  useEffect(() => {
    const trimmed = textAnswer.trim().toLowerCase();
    if (trimmed.length > 0) {
      const filtered = availableKeywords.filter((kw) =>
        kw.toLowerCase().includes(trimmed),
      );
      // Limit to top 5 suggestions and avoid exact match
      const limited = filtered
        .filter((kw) => kw.toLowerCase() !== trimmed)
        .slice(0, 5);
      setSuggestions(limited);
    } else {
      setSuggestions([]);
    }
  }, [textAnswer, availableKeywords]);

  const handleSuggestionPress = (suggestion: string) => {
    setTextAnswer(suggestion);
  };

  const { data: practiceData } = usePracticeByLesson(lessonData._id);
  const {
    mutateAsync: save,
    isError,
  } = useSavePractice();

  const { reportError } = useErrorReporting();
  const queryClient = useQueryClient();

  const deductHeartMutation = useMutation({
    mutationFn: async () => {
      await api.patch("/user/deduct-heart");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
    }
  });

  const navigateToLesson = () => router.back();
  const navigateToModules = () => {
    router.navigate("/main/(tabs)/dashboard");
  };

  const navigateToNextLesson = (targetUnit: Unit) => {
    router.replace({
      pathname: "/main/lesson",
      params: { unitData: JSON.stringify(targetUnit) },
    });
  };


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

    try {
      await save(payload);
    } catch (error: any) {
      reportError({
        errorMessage: error?.message || "Erro desconhecido ao salvar prática",
        errorStack: error?.stack,
        route: "/main/practice",
      });
    }
  }, [
    score,
    recordedAnswers,
    lessonData,
    unitData,
    practiceData,
    save,
    reportError,
  ]);

  useEffect(() => {
    if (isCompleted && !saveAttempted) {
      executeSave();
      setSaveAttempted(true);
    }
  }, [isCompleted, saveAttempted, executeSave]);

  if (!practiceData) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
           <Skeleton width={40} height={40} borderRadius={20} />
           <View style={{ flex: 1, paddingHorizontal: 10 }}>
             <Skeleton width="100%" height={20} borderRadius={10} />
           </View>
           <Skeleton width={80} height={24} borderRadius={12} />
        </View>
        <View style={styles.contentContainer}>
          <View style={styles.questionSection}>
             <Skeleton width={60} height={60} borderRadius={30} />
             <View style={{ flex: 1 }}>
               <Skeleton width="100%" height={80} borderRadius={16} />
             </View>
          </View>
          <View style={{ gap: 12, marginTop: 40 }}>
            <Skeleton width="100%" height={60} borderRadius={16} />
            <Skeleton width="100%" height={60} borderRadius={16} />
            <Skeleton width="100%" height={60} borderRadius={16} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const question = practiceData.questions[currentQuestionIndex];
  const progress =
    ((currentQuestionIndex + 1) / practiceData.questions.length) * 100;
  const isCorrect =
    (showFeedback && lastResult?.isCorrect) ||
    selectedAnswer === question.correctAnswer;
  const pointsPerQuestion = 100 / practiceData.questions.length;

  const handleAnswerSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
  };

  const checkAnswer = () => {
    if (question.type === QuestionType.FILL_IN_THE_BLANK) {
      if (!textAnswer.trim()) return;

      const isCorrect =
        textAnswer.trim().toLowerCase() ===
        String(question.correctAnswer).trim().toLowerCase();

      return {
        isCorrect,
        answerText: textAnswer,
        answerIndex: -1,
      };
    } else {
      // Default to Multiple Choice
      if (selectedAnswer === null) return;
      const isCorrect = selectedAnswer === question.correctAnswer;
      return {
        isCorrect,
        answerText: question.options ? question.options[selectedAnswer] : "",
        answerIndex: selectedAnswer,
      };
    }
  };

  const handleCheckAnswer = () => {
    const result = checkAnswer();
    if (!result) return;

    setLastResult(result); // Store result
    setShowFeedback(true);

    const { isCorrect, answerText, answerIndex } = result;

    const answerData: AnswerPayload = {
      questionOrder: currentQuestionIndex,
      questionText: question.question,
      selectedAnswerIndex: answerIndex,
      selectedAnswerText: answerText,
      isCorrect: isCorrect,
    };
    setRecordedAnswers((prev) => [...prev, answerData]);

    if (isCorrect) {
      setScore((prev) => prev + pointsPerQuestion);
      playWin();
    } else {
      playDefeat();
      const newHearts = Math.max(0, currentHearts - 1);
      setHearts(newHearts);
      
      // Persist heart loss to server
      deductHeartMutation.mutate();

      if (newHearts <= 0) {
        setIsCompleted(true);
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < practiceData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setTextAnswer("");
      setLastResult(null);
      setShowFeedback(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setTextAnswer("");
    setShowFeedback(false);
    setScore(0);
    setHearts(Math.max(userProfile?.hearts || 0, 2));
    setIsCompleted(false);
    setRecordedAnswers([]);
    setSaveAttempted(false);
    setLastResult(null);
  };

  if (isCompleted) {
    const finalScore = Math.round(score);
    const totalStars =
      finalScore >= 80 ? 3 : finalScore >= 60 ? 2 : finalScore >= 40 ? 1 : 0;
    const xpEarned = Math.round((finalScore / 100) * lessonData.practiceXP);
    const isPassed = finalScore >= 70;

    return (
      <SafeAreaView style={styles.completionSafeArea}>
        <View style={styles.completionBackHeader}>
          <TouchableOpacity onPress={navigateToModules} style={styles.backButton}>
            <X color={colors.text} size={28} />
          </TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={styles.completionContainer}>
          <View style={styles.completionCard}>
            <View style={styles.completionTrophyCircle}>
              {isPassed ? (
                <Trophy size={64} color="white" />
              ) : (
                <Zap size={64} color="white" />
              )}
            </View>
            <Text style={styles.completionTitle}>
              {isPassed ? "Lição Concluída!" : "Quase lá!"}
            </Text>
            <Text style={styles.completionSubtitle}>
              {isPassed
                ? "Você arrasou, explorador!"
                : "Seu desempenho foi bom, mas você precisa de pelo menos 70% para avançar."}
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
              {initialXpState && (
                <GamifiedXPBar 
                  initialXp={initialXpState.xp}
                  earnedXp={xpEarned}
                  nextLevelXp={initialXpState.nextLevelXp}
                />
              )}
            </View>


            {/* Exibe Continuar se passou, senão Tentar Novamente */}
            <AltButtonComponent
              onPress={
                isPassed 
                  ? (nextUnit ? () => navigateToNextLesson(nextUnit) : navigateToModules) 
                  : handleRestart
              }
              colors={String(colors.primary)}
              style={{ width: "100%", marginTop: 12 }}
            >
              {isPassed ? (
                <ChevronRight size={20} color="white" />
              ) : (
                <Zap size={20} color="white" />
              )}
              <Text style={{ color: "white", fontWeight: "600" }}>
                {isPassed ? "Continuar Aprendendo" : "Tentar Novamente"}
              </Text>
            </AltButtonComponent>

            <TouchableOpacity
              onPress={navigateToLesson}
              style={styles.reviewButton}
            >
              <Text style={styles.reviewButtonText}>Revisar Lição</Text>
            </TouchableOpacity>

            {isError && (
              <View style={styles.statusContainer}>
                <Text
                  style={[styles.statusText, { color: colors.notification }]}
                >
                  Salvo localmente. Sincronização falhou.
                </Text>
                <AltButtonComponent
                  onPress={executeSave}
                  colors={String(colors.primary)}
                  style={{ marginTop: 12, minWidth: 200 }}
                >
                  <Text style={[styles.btnText, { color: "white" }]}>
                    Tentar Sincronizar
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
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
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
          <View style={[styles.heartsContainer, styles.headerStatusPill]}>
            {Array.from({ length: userProfile?.maxHearts || 5 }).map((_, i) => (
              <Heart
                key={i}
                size={18}
                color={i < currentHearts ? "#ff4d4d" : "rgba(255,255,255,0.3)"}
                fill={i < currentHearts ? "#ff4d4d" : "transparent"}
              />
            ))}
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.questionSection}>
            <View style={styles.mascotContainer}>
              <View
                style={[styles.mascotAvatar, { backgroundColor: unitData.color }]}
              >
                <Bot size={40} color="white" />
              </View>
            </View>
            <View style={styles.bubbleContainer}>
              <View style={styles.speechBubble}>
                <Text style={styles.questionText}>{question.question}</Text>
                <View style={styles.bubbleArrow} />
              </View>
            </View>
          </View>

          {question.code && (
            <View style={styles.codeBox}>
              <Text style={styles.codeText}>{question.code}</Text>
            </View>
          )}

          <View
            style={
              question.type === QuestionType.TRUE_FALSE
                ? styles.trueFalseContainer
                : styles.optionsContainer
            }
          >
            {question.type === QuestionType.FILL_IN_THE_BLANK ? (
              <View>
                {suggestions.length > 0 && !showFeedback && (
                  <View style={styles.suggestionsContainer}>
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      keyboardShouldPersistTaps="handled"
                    >
                      {suggestions.map((s, i) => (
                        <TouchableOpacity
                          key={i}
                          style={[
                            styles.suggestionPill,
                            { backgroundColor: unitData.color + "20" },
                          ]}
                          onPress={() => handleSuggestionPress(s)}
                        >
                          <Text
                            style={[
                              styles.suggestionText,
                              { color: unitData.color },
                            ]}
                          >
                            {s}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}
                <TextInput
                  style={[
                    styles.input,
                    showFeedback &&
                      (textAnswer.trim().toLowerCase() ===
                      String(question.correctAnswer).trim().toLowerCase()
                        ? styles.inputCorrect
                        : styles.inputIncorrect),
                  ]}
                  placeholder="Digite sua resposta aqui..."
                  placeholderTextColor={String(colors.text) + "80"}
                  value={textAnswer}
                  onChangeText={setTextAnswer}
                  editable={!showFeedback}
                  autoCorrect={false}
                  autoCapitalize="none"
                />
                {showFeedback &&
                  textAnswer.trim().toLowerCase() !==
                    String(question.correctAnswer).trim().toLowerCase() && (
                    <Text style={styles.correctAnswerText}>
                      Resposta correta: {String(question.correctAnswer)}
                    </Text>
                  )}
              </View>
            ) : (
              question.options?.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrectOption = index === question.correctAnswer;
                const baseColor = showFeedback
                  ? isCorrectOption
                    ? "#00c853" // Green
                    : isSelected && !isCorrect
                      ? "#ff4d4d" // Red
                      : colors.card // Default/Disabled look
                  : isSelected
                    ? colors.primary // Blue/Theme
                    : colors.card; // Default

                const shadowColor = showFeedback
                  ? isCorrectOption
                    ? "#009624" // Dark Green
                    : isSelected && !isCorrect
                      ? "#d50000" // Dark Red
                      : colors.border // Default Shadow
                  : isSelected
                    ? ColorHelper.darken(String(colors.primary), -0.2) // Dark Blue
                    : colors.border; // Default Shadow

                // Text color logic
                const textColor =
                  (showFeedback &&
                    (isCorrectOption || (isSelected && !isCorrect))) ||
                  isSelected
                    ? baseColor === colors.card
                      ? colors.text
                      : "white"
                    : colors.text;

                const isTrueFalse = question.type === QuestionType.TRUE_FALSE;

                return (
                  <Pressable
                    key={index}
                    disabled={showFeedback}
                    onPress={() => handleAnswerSelect(index)}
                    style={({ pressed }) => [
                      isTrueFalse
                        ? styles.trueFalseButtonContainer
                        : styles.optionButtonContainer,
                      {
                        backgroundColor: shadowColor,
                        transform: [{ translateY: pressed ? 4 : 0 }],
                      },
                    ]}
                  >
                    <View
                      style={[
                        isTrueFalse
                          ? styles.trueFalseButtonFace
                          : styles.optionButtonFace,
                        {
                          backgroundColor: baseColor,
                          borderColor:
                            showFeedback || isSelected
                              ? shadowColor
                              : colors.border,
                          borderWidth: baseColor === colors.card ? 2 : 0,
                          transform: [{ translateY: -4 }],
                          marginBottom: -4,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          isTrueFalse ? styles.trueFalseText : styles.optionText,
                          { color: textColor },
                        ]}
                      >
                        {option}
                      </Text>
                      {showFeedback && isCorrectOption && (
                        <CheckCircle2 color="white" size={24} />
                      )}
                      {showFeedback && isSelected && !isCorrect && (
                        <XCircle color="white" size={24} />
                      )}
                    </View>
                  </Pressable>
                );
              })
            )}
          </View>
        </ScrollView>

        {!showFeedback && (
          <View style={styles.footerContainer}>
            <AltButtonComponent
              onPress={handleCheckAnswer}
              colors={
                (question.type === QuestionType.FILL_IN_THE_BLANK &&
                  textAnswer) ||
                selectedAnswer !== null
                  ? String(colors.primary)
                  : String(colors.border)
              }
              disabled={
                question.type === QuestionType.FILL_IN_THE_BLANK
                  ? !textAnswer
                  : selectedAnswer === null
              }
              style={{
                opacity:
                  (question.type === QuestionType.FILL_IN_THE_BLANK &&
                    textAnswer) ||
                  selectedAnswer !== null
                    ? 1
                    : 0.5,
              }}
            >
              <Text
                style={{
                  color: "white",
                  fontFamily: "SpaceGroteskBold",
                  fontSize: 16,
                }}
              >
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
              colors={isCorrect ? "#009624" : "#d50000"}
              style={{ marginTop: 16 }}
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const getStyles = (
  colors: Record<string, any>,
  unitColor: string,
  insets: any,
) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: unitColor },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 10,
    },
    backButton: { padding: 4 },
    heartsContainer: { flexDirection: "row", gap: 4 },
    headerStatusPill: {
      backgroundColor: "rgba(0, 0, 0, 0.15)",
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: "rgba(255, 255, 255, 0.1)",
      alignItems: "center",
      justifyContent: "center",
    },
    contentContainer: {
      flexGrow: 1,
      backgroundColor: colors.background,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 20,
      paddingTop: 30,
    },
    questionSection: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginBottom: 20,
      gap: 12,
    },
    mascotContainer: {
      marginTop: 10,
    },
    mascotAvatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
      justifyContent: "center",
      alignItems: "center",
      elevation: 4,
    },
    bubbleContainer: {
      flex: 1,
    },
    speechBubble: {
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: colors.border,
      position: "relative",
    },
    bubbleArrow: {
      position: "absolute",
      top: 20,
      left: -12,
      width: 0,
      height: 0,
      borderTopWidth: 10,
      borderBottomWidth: 10,
      borderRightWidth: 12,
      borderTopColor: "transparent",
      borderBottomColor: "transparent",
      borderRightColor: colors.border,
    },
    questionText: {
      color: colors.text,
      fontSize: 18,
      fontFamily: "SpaceGroteskBold",
      lineHeight: 26,
    },
    codeBox: {
      backgroundColor: "#000",
      borderRadius: 12,
      padding: 16,
      marginVertical: 12,
      marginLeft: 72, // Align with bubble text
    },
    codeText: {
      color: "#49CC02",
      fontFamily: "JetBrainsMonoRegular",
      fontSize: 14,
    },
    optionsContainer: { gap: 12, marginTop: 20 },
    optionButtonContainer: {
      borderRadius: 16,
      marginBottom: 12, // Space between buttons
      minHeight: 60,
    },
    optionButtonFace: {
      flex: 1,
      borderRadius: 16,
      padding: 16,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      width: "100%",
    },
    optionText: { color: colors.text, fontSize: 16, flex: 1 },
    feedbackBox: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      padding: 20,
      paddingBottom: Math.max(insets.bottom, 24) + 40, // Increased from 50
      borderTopLeftRadius: 30, // More rounded for premium feel
      borderTopRightRadius: 30,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 20,
    },
    correctFeedback: { backgroundColor: "#00c853" },
    incorrectFeedback: { backgroundColor: "#ff4d4d" },
    feedbackTitle: {
      color: "white",
      fontSize: 22,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 8,
    },
    feedbackText: {
      color: "white",
      fontSize: 16,
      fontFamily: "InterRegular",
      lineHeight: 22,
      opacity: 0.95,
    },
    btnText: { color: colors.text, fontWeight: "600", fontSize: 16 },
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
      fontWeight: "bold",
      marginBottom: 8,
    },
    completionSubtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 16,
      marginBottom: 24,
      textAlign: "center",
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
    statLabel: { color: colors.text, fontSize: 16 },
    statValue: { color: colors.primary, fontSize: 16, fontWeight: "bold" },
    reviewButton: { marginTop: 12, padding: 12 },
    reviewButtonText: {
      color: colors.primary,
      fontSize: 16,
      fontWeight: "600",
    },
    completionBackHeader: {
      paddingHorizontal: 20,
      paddingTop: 10,
      flexDirection: "row",
      justifyContent: "flex-start",
      zIndex: 10,
    },
    statusContainer: {
      alignItems: "center",
      marginTop: 20,
      minHeight: 80,
      justifyContent: "center",
    },
    statusText: { color: colors.primary, fontSize: 16, fontWeight: "600" },
    footerContainer: {
      padding: 20,
      paddingBottom: Math.max(insets.bottom, 20) + 10,
      backgroundColor: colors.background,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    input: {
      backgroundColor: colors.card,
      borderWidth: 2,
      borderColor: colors.border,
      borderRadius: 16,
      padding: 16,
      fontSize: 18,
      color: colors.text,
      minHeight: 60,
    },
    inputCorrect: {
      borderColor: "#00c853",
      backgroundColor: "#e8f5e9",
      color: "#000",
    },
    inputIncorrect: {
      borderColor: "#ff4d4d",
      backgroundColor: "#ffebee",
      color: "#000",
    },
    suggestionsContainer: {
      marginBottom: 12,
      minHeight: 40,
    },
    suggestionPill: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 12,
      marginRight: 8,
      borderWidth: 1,
      borderColor: "transparent",
    },
    suggestionText: {
      fontFamily: "JetBrainsMonoBold",
      fontSize: 14,
    },
    correctAnswerText: {
      marginTop: 12,
      fontSize: 16,
      color: "#ff4d4d",
      fontFamily: "SpaceGroteskBold",
      fontWeight: "bold",
    },
    trueFalseContainer: {
      flexDirection: "row",
      gap: 12,
      marginTop: 20,
    },
    trueFalseButtonContainer: {
      flex: 1,
      borderRadius: 16,
      marginBottom: 12,
      height: 120, // Taller for better tap target
    },
    trueFalseButtonFace: {
      flex: 1,
      borderRadius: 16,
      padding: 16,
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
    },
    trueFalseText: {
      color: colors.text,
      fontSize: 20,
      fontWeight: "bold",
      textAlign: "center",
    },
  });
