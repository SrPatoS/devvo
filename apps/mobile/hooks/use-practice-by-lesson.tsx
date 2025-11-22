import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiResponseType } from "@/types/api-response.type";

export interface PracticeItem {
  _id: string;
  title: string;
  questions: {
    question: string;
    code?: string | null;
    options: string[];
    correctAnswer: number;
    explanation: string;
    order: number;
  }[];
}

export function usePracticeByLesson(lessonId: string) {
  return useQuery({
    queryKey: [`practice-by-lesson-${lessonId}`],
    queryFn: async (): Promise<PracticeItem> => {
      const response = await api.get<ApiResponseType<PracticeItem>>(
        `/practice/by-lesson/${lessonId}`,
      );
      return response.data.data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes - practice questions rarely change
  });
}
