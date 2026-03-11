import api from "@/libs/axios";
import { Analytics } from "@/libs/analytics";
import { ApiErrorResponse } from "@/types/api-response.type";

import { useCustomMutation } from "@/hooks/use-custom-mutation";

export interface AnswerPayload {
  questionOrder: number;
  questionText: string;
  selectedAnswerIndex: number;
  selectedAnswerText: string;
  isCorrect: boolean;
}

export interface PracticeResultPayload {
  unitId: string;
  lessonId: string;
  practiceId: string;
  score: number;
  stars: number;
  xpEarned: number;
  answers: AnswerPayload[];
  date: Date;
}

interface SavePracticeResponse {
  message: string;
}

export function useSavePractice() {
  return useCustomMutation<
    SavePracticeResponse,
    ApiErrorResponse,
    PracticeResultPayload
  >({
    mutationFn: async (payload: PracticeResultPayload) => {
      const { data } = await api.post("/practice-result/complete", payload);
      return data;
    },
    queryKeysToInvalidate: [
      "unit",
      "dashboard-indicators",
      "user-activity-stats",
      "user-profile",
      "user-achievements",
      "leaderboard",
      "user-impulse",
    ],
    onSuccess: (_, payload: PracticeResultPayload) => {
      Analytics.logEvent("lesson_complete", {
        lesson_id: payload.lessonId,
        unit_id: payload.unitId,
        xp_earned: payload.xpEarned,
        score: payload.score,
      });
    },
  });
}
