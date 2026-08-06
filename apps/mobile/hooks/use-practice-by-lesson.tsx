import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

export enum QuestionType {
  MULTIPLE_CHOICE = "MULTIPLE_CHOICE",
  FILL_IN_THE_BLANK = "FILL_IN_THE_BLANK",
  TRUE_FALSE = "TRUE_FALSE",
}

export interface Question {
  type?: QuestionType;
  question: string;
  code?: string | null;
  options?: string[];
  correctAnswer: number | string;
  explanation: string;
  order: number;
}

export interface PracticeItem {
  _id: string;
  title: string;
  questions: Question[];
}

export function usePracticeByLesson(lessonId: string) {
  return useQuery({
    queryKey: [`practice-by-lesson-${lessonId}`],
    queryFn: async (): Promise<PracticeItem> => {
      const response = await api.get<ApiResponseType<PracticeItem>>(
        `/practice/by-lesson/${lessonId}`,
      );
      return unwrapApiResponse(response.data);
    },
    staleTime: 1000 * 60 * 5, // 5 minutes - practice questions rarely change
  });
}
