import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";



export interface Unit {
  id: string;
  title: string;
  icon: string;
  progress: number;
  stars: number;
  totalStars: number;
  status: "locked" | "available" | "in-progress" | "completed";
  color: string;
  description: string;
  language: string;
  languageId: string;
  difficultyLevel?: string;
}

export function useUnit(language?: string) {
  return useQuery({
    queryKey: ["unit", language],
    queryFn: async () => {
      const response = await api.get<Unit[]>("/unit", {
        params: { language },
      });
      return response.data;
    },
    staleTime: 1000 * 60, // 1 minute - progress changes with activity
  });
}
