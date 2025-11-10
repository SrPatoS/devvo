import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiResponseType } from "@/types/api-response.type";

import {
  CodeExample,
  ContentBlock,
  ExternalResource,
  PracticeItem,
} from "@/hooks/use-unit";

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
}

export function useLessonByUnit(unitId: string) {
  return useQuery({
    staleTime: 1000 * 60 * 10,
    queryKey: [`lesson-by-unit-${unitId}`],
    queryFn: async (): Promise<Lesson> => {
      const response = await api.get<ApiResponseType<Lesson>>(
        `/lesson/by-unit/${unitId}`,
      );
      return response.data.data;
    },
  });
}
