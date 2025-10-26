import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";

export interface ContentBlock {
  type: "heading" | "paragraph" | "code" | "list";
  content: string | string[];
  level?: 1 | 2 | 3;
}

export interface CodeExample {
  title: string;
  code: string;
  explanation: ContentBlock[];
}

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

export interface ExternalResource {
  title: string;
  description: string;
  url: string;
  icon: string;
}

export interface Unit {
  id: string;
  title: string;
  icon: string;
  progress: number;
  stars: number;
  totalStars: number;
  status: "locked" | "available" | "in-progress" | "completed";
  color: string;
  lesson: Lesson;
}

export function useUnit() {
  return useQuery({
    queryKey: ["unit"],
    queryFn: async () => {
      const response = await api.get<Unit[]>("/unit");
      return response.data;
    },
  });
}
