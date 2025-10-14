import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";

export interface Lesson {
  _id: string;
  title: string;
  theoryText: string;
  tips: string[];
  codeExamples: { title: string; code: string; explanation: string }[];
  practiceText: string;
  practiceXP: number;
  practiceExercises: number;
}

export interface Unit {
  id: string;
  title: string;
  icon: string;
  progress: number;
  stars: number;
  totalStars: number;
  status: "locked" | "available" | "in-progress" | "completed";
  color: [string, string];
  lesson: Lesson[];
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
