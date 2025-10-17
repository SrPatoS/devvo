import { useMutation } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiErrorResponse } from "@/types/api-response.type";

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
}

interface SavePracticeResponse {
  message: string;
}

export function useSavePractice() {
  return useMutation<
    SavePracticeResponse,
    ApiErrorResponse,
    PracticeResultPayload
  >({
    mutationFn: async (payload: PracticeResultPayload) => {
      const { data } = await api.post("/practice-result/complete", payload);
      return data;
    },
  });
}
