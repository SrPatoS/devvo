import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiResponseType } from "@/types/api-response.type";

import { PracticeItem } from "@/hooks/use-practice-by-lesson";
import { CodeExample, ContentBlock, ExternalResource } from "@/hooks/use-unit";

export interface Lesson {
  _id: string;
  title: string;
  content: ContentBlock[];
  tips: string[];
  codeExamples: CodeExample[];
  practiceText: string;
  practiceXP: number;
  practiceExercises: number;
  practice: PracticeItem;
  externalResources: ExternalResource[];
  unitId: string;
}

export function useLessonByUnit(unitId: string) {
  return useQuery({
    queryKey: [`lesson-by-unit-${unitId}`],
    queryFn: async (): Promise<Lesson> => {
      const response = await api.get<ApiResponseType<Lesson>>(
        `/lesson/by-unit/${unitId}`,
      );
      return response.data.data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes - lesson content rarely changes
  });
}
