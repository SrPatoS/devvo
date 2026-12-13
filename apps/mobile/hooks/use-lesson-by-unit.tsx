import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

import { PracticeItem } from "@/hooks/use-practice-by-lesson";

export interface Lesson {
  _id: string;
  title: string;
  practiceText: string;
  practiceXP: number;
  practiceExercises: number;
  practice: PracticeItem;
  unitId: string;
}

export function useLessonByUnit(unitId: string) {
  return useQuery({
    queryKey: [`lesson-by-unit-${unitId}`],
    queryFn: async (): Promise<Lesson> => {
      const response = await api.get<ApiResponseType<Lesson>>(
        `/lesson/by-unit/${unitId}`,
      );
      return unwrapApiResponse(response.data);
    },
    staleTime: 1000 * 60 * 5, // 5 minutes - lesson content rarely changes
  });
}
